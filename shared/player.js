/* ============================================================
   player.js — shared playlist controller for every theme.
   Requires (set by each site before this file loads):
     window.PLAYLIST    Array<{title, artist, year?, yt?, q?}>
     window.SITE        {name, tagline, playlistUrl?, shuffle?, searchFallback?}
   Audio is played through the official YouTube IFrame API
   (hidden iframe) — nothing is self-hosted or downloaded.
   ============================================================ */

(function () {
  "use strict";

  /* Station state is swappable: the switcher changes stations in place
     rather than navigating, because a page load would tear down the iframe
     and stop the audio. adoptStation() is the only thing that writes it. */
  var PLAYLIST = [];
  var SITE = {};
  var LIST_MODE = false;
  var OVERRIDES = {};
  var order = [];
  var cursor = 0;
  var MAX_SECONDS = 900;
  var lastShown = null;
  var skips = 0;

  // curated "tape" UI (only built for stations with SITE.tape)
  var tapeEl = null;
  var tapeList = null;
  var sheetEl = null;
  var sheetList = null;
  var upnextEl = null;
  var upnextTitle = null;
  var upnextMeta = null;
  var sheetOpen = false;

  // resume state (tape stations): where the listener left off
  var resumeAt = 0;
  var resumeTrackYt = null;
  var resumeRestored = false;
  var lastResumeSave = 0;

  // ---------- dom ----------------------------------------------------
  var $ = function (sel) {
    return document.querySelector(sel);
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var el = {
    stage: $(".stage"),
    gate: $("#gate"),
    gateBtn: $("#gate-btn"),
    art: $("#art"),
    title: $("#track-title"),
    meta: $("#track-meta"),
    kicker: $("#track-kicker"),
    live: $("#live"),
    ticker: $("#ticker-text"),
    play: $("#btn-play"),
    playIcon: $("#icon-play"),
    prev: $("#btn-prev"),
    next: $("#btn-next"),
    status: $("#status"),
    count: $("#count"),
    card: $(".card"),
    ambience: $("#ambience"),
    bar: $("#bar"),
    fill: $("#progress-fill"),
    knob: $("#progress-knob"),
    tCur: $("#time-cur"),
    tDur: $("#time-dur")
  };

  var reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var player = null;
  var ready = false;
  var playing = false;
  var pendingPlay = false;
  var skipTimer = null;
  var misses = 0; // consecutive tracks with no playable source
  var pendingShuffle = false;

  // progress / seek state
  var drag = null; // {frac} while the user is scrubbing
  // track-change choreography state
  var lastRenderedKey = null;
  var swapTimer = null;

  function adoptStation(site, tracks) {
    SITE = site || {};
    PLAYLIST = (tracks || []).slice();

    /* playlist mode (SITE.ytPlaylist): stream a real YouTube playlist. Needs
       no API key at runtime and follows the playlist as it changes; metadata
       comes from getVideoData(). Otherwise play the curated array of
       hand-resolved ids. Curated entries still override the display in
       playlist mode, keyed by video id. */
    LIST_MODE = !!SITE.ytPlaylist;
    MAX_SECONDS = SITE.maxSeconds || 900;

    OVERRIDES = {};
    PLAYLIST.forEach(function (t) {
      if (t.yt) OVERRIDES[t.yt] = t;
    });

    order = PLAYLIST.map(function (_, i) {
      return i;
    });
    if (SITE.shuffle !== false) {
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = order[i];
        order[i] = order[j];
        order[j] = t;
      }
    }

    cursor = 0;
    lastShown = null;
    misses = 0;
    skips = 0;

    document.body.classList.toggle("has-tape", !!SITE.tape);
    resumeAt = 0;
    resumeTrackYt = null;
    resumeRestored = false;
    lastResumeSave = 0;

    if (SITE.tape) {
      ensureTapeDom();
      buildTape();
      restoreResume();
      setupGateResume();
    } else {
      closeSheet(true);
      clearGateResume();
    }
  }

  /* YouTube titles are written by uploaders, not designers:
       "Ole Ole Full Song | Yeh Dillagi | Saif Ali Khan, Kajol | Abhijeet"
     The song name is almost always the first pipe-separated segment; what
     follows is film, cast and singers, which makes a decent subtitle. */
  var TITLE_NOISE =
    /\b(full\s+)?(video\s+)?song\b|\bfull\s+video\b|\blyrical\b|\bwith\s+lyrics\b|\blyrics\b|\bofficial\s+(music\s+)?video\b|\bofficial\s+audio\b|\baudio\b|\bhd\b|\b4k\b|\bremastered\b|\bhq\b/gi;

  /* Uploader hashtag junk: "#Video", "#Shorts", "#Bhojpuri" are noise, but
     "#Pawan Singh" carries the singer's name — so drop junk tags whole and
     keep the rest as plain words. */
  var JUNK_TAG = /^#(video|shorts?|song|new|trending|viral|bhojpuri|punjabi|hindi|dance|live|fullvideo|lyrical|status|reels|music)\b/i;

  function tidy(s) {
    return (s || "")
      .split(/\s+/)
      .filter(function (w) { return !JUNK_TAG.test(w); })
      .join(" ")
      .replace(/#/g, " ")
      .replace(/\([^)]*\)|\[[^\]]*\]/g, " ") // "(Official Video)", "[HD]"
      .replace(TITLE_NOISE, " ")
      .replace(/\s*[-–—:]\s*$/, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  var DEVANAGARI = /[\u0900-\u097F]/;

  function isShouty(s) {
    return /^[^a-z]*$/.test(s) && /[A-Z]{2}/.test(s); // ALL CAPS
  }

  /* Pick the song title from the surviving segments. Uploaders use several
     layouts and the first segment is often the singer, not the song:
       "#Video | कलम चवास | KHESARI LAL YADAV"      → song is Devanagari
       "#Pawan Singh | राजा जी | Raja Ji"            → singer first, song native
       "SHARDA SINHA | शारदा सिन्हा | Kelwa Ke Paat"  → singer twice, song third
       "Neelkamal Singh | Pagli Dekhave Agarbatti"   → singer, longer song
     So: prefer the first Devanagari segment (unless it just echoes an
     ALL-CAPS singer), then the first Latin segment that isn't ALL CAPS
     or a short artist-style name ahead of a longer title. */
  function pickTitle(parts) {
    if (!parts.length) return null;
    for (var i = 0; i < parts.length; i++) {
      if (DEVANAGARI.test(parts[i])) {
        if (!(i > 0 && isShouty(parts[i - 1]))) return parts[i];
        break;
      }
    }
    for (var j = 0; j < parts.length; j++) {
      var p = parts[j];
      if (DEVANAGARI.test(p) || isShouty(p)) continue;
      var next = parts[j + 1];
      if (
        next &&
        p.split(/\s+/).length === 2 &&
        next.split(/\s+/).length > 2 &&
        !isShouty(next)
      )
        continue;
      return p;
    }
    return parts[0];
  }

  function fromVideoData() {
    var d = (player && player.getVideoData && player.getVideoData()) || {};
    if (!d.video_id) return null;

    var override = OVERRIDES[d.video_id];
    if (override) {
      return {
        title: override.title,
        artist: override.artist,
        year: override.year,
        yt: d.video_id
      };
    }

    // Uploaders separate with pipes ("Song | Film | Singers") or with spaced
    // hyphens ("The Police - Every Breath You Take"). Handle both.
    // A lone lowercase "l" between spaces is a stand-in for a pipe on a lot
    // of Indian uploads ("Vishnu mantra l Garbh sanskar music l 108 times").
    var parts = String(d.title || "")
      .split(/\s*[|·•]\s*|\s+[-–—]\s+|\s+l\s+/)
      .map(tidy)
      .filter(Boolean);

    // Drop segments that just repeat the channel ("...- Nupur Audio") and
    // any duplicates.
    var flat = function (x) {
      return String(x).toLowerCase().replace(/[^a-z0-9]/g, "");
    };
    // "ThePoliceVEVO" and "Eagles - Topic" both name the artist, and Western
    // uploads put it first: "The Police - Every Breath You Take". Dropping the
    // segment that matches the channel leaves the actual song title.
    var author = flat((d.author || "").replace(/vevo$|\s*-\s*topic$/i, ""));
    var seen = {};
    parts = parts.filter(function (s) {
      var k = flat(s);
      if (!k || seen[k]) return false;
      seen[k] = 1;
      return !(author && k.length > 3 && (k === author || author.indexOf(k) === 0));
    });

    /* The pipe convention on these uploads is not fixed — see pickTitle.
       The channel-drop above removes artist-first Western uploads when the
       channel names the artist; pickTitle handles the rest. */
    var title = (pickTitle(parts) || d.title || "—").slice(0, 64);

    var rest = parts.filter(function (s) {
      return s !== title;
    });

    // Channel names are a last resort for the subtitle, so tidy the branding
    // off them: "ThePoliceVEVO" reads as a YouTube artefact, "The Police" does not.
    var channel = String(d.author || "")
      .replace(/\s*-\s*topic$/i, "")
      .replace(/vevo$/i, "")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .trim();

    return {
      title: title,
      artist: rest.slice(0, 2).join("  ·  ") || channel,
      year: null,
      yt: d.video_id
    };
  }

  function current() {
    if (LIST_MODE) {
      // getVideoData() is briefly empty between videos — keep the outgoing
      // card up rather than flashing a placeholder.
      var d = fromVideoData();
      if (d) lastShown = d;
      return lastShown || { title: "…", artist: "", yt: null };
    }
    return PLAYLIST[order[cursor]];
  }

  function searchUrl(track) {
    var q = track.q || track.title + " " + track.artist;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  }

  function fmtTime(s) {
    s = Math.max(0, Math.floor(Number(s) || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function fmtRuntime(list) {
    var total = (list || []).reduce(function (sum, t) {
      return sum + (Number(t.duration) || 0);
    }, 0);
    if (!total) return "";
    var mins = Math.round(total / 60);
    if (mins < 60) return mins + "m";
    return Math.floor(mins / 60) + "h " + String(mins % 60).padStart(2, "0") + "m";
  }

  /* Curated metadata is the source of truth. Fall back to the old artist/year
     shape for stations that still stream a public playlist. */
  function trackCredit(track) {
    if (track.film || track.singers) {
      return [track.film, track.year, track.singers].filter(Boolean).join(" · ");
    }
    return [track.artist, track.year].filter(Boolean).join("  ·  ");
  }

  function sideIndexOf(track) {
    if (!track || !track.side) return cursor + 1;
    var n = 0;
    for (var i = 0; i < PLAYLIST.length; i++) {
      if (PLAYLIST[i].side === track.side) {
        n++;
        if (PLAYLIST[i] === track) return n;
      }
    }
    return n || cursor + 1;
  }

  // ---------- resume (tape stations only) ------------------------------
  /* One entry per station: the song and the second the listener left it at.
     Kept in localStorage so a refresh continues the tape instead of opening
     on track one every time. */
  function resumeKey() {
    return (
      "radio-resume:" +
      String(SITE.name || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    );
  }

  function readResume() {
    try {
      return JSON.parse(localStorage.getItem(resumeKey()) || "null");
    } catch (err) {
      return null;
    }
  }

  function restoreResume() {
    var saved = readResume();
    if (!saved || !saved.yt) return;
    var pos = -1;
    for (var i = 0; i < order.length; i++) {
      var t = PLAYLIST[order[i]];
      if (t && t.yt === saved.yt) {
        pos = i;
        break;
      }
    }
    if (pos < 0) return;

    var t = Math.max(0, Number(saved.t) || 0);
    /* Track one at 0:00 is just the default — no prompt needed. Any other
       track (or a real position) is a genuine resume. */
    if (pos === 0 && t < 5) return;

    cursor = pos;
    resumeTrackYt = saved.yt;
    resumeAt = t;
    resumeRestored = true;
  }

  function saveResume(force) {
    if (!SITE.tape || !ready || LIST_MODE) return;
    var track = current();
    if (!track || !track.yt || !player || !player.getCurrentTime) return;

    var now = Date.now();
    if (!force && now - lastResumeSave < 4000) return;
    lastResumeSave = now;

    var t = Math.max(0, Math.floor(Number(player.getCurrentTime()) || 0));
    var d = Number(player.getDuration && player.getDuration());
    /* A finished song should come back from the top, not from its last
       second (which would just fall straight through to the next track). */
    if (d > 0 && isFinite(d) && t > d - 5) t = 0;

    try {
      localStorage.setItem(
        resumeKey(),
        JSON.stringify({ yt: track.yt, t: t, at: now })
      );
    } catch (err) {
      /* private mode / quota — resume is a nicety, never a blocker */
    }
  }

  function clearResume() {
    try {
      localStorage.removeItem(resumeKey());
    } catch (err) {
      /* no-op */
    }
  }

  function startOver() {
    cursor = 0;
    resumeAt = 0;
    resumeTrackYt = null;
    resumeRestored = false;
    clearResume();
    clearGateResume();
    if (SITE.tape) buildTape();
    renderTrack();
  }

  function clearGateResume() {
    var old = el.gate && el.gate.querySelector(".gate-resume");
    if (old) old.remove();
  }

  function setupGateResume() {
    clearGateResume();
    if (!SITE.tape || !resumeRestored || !el.gate || el.gate.hidden) return;

    var track = current();
    var p = document.createElement("p");
    p.className = "gate-resume";
    p.innerHTML =
      "pick up where you left off — <b>" +
      esc(track.title) +
      "</b> at " +
      fmtTime(resumeAt) +
      " · <button type=\"button\" class=\"gate-alt\" id=\"gate-restart\">" +
      "start from the top</button>";
    el.gate.querySelector(".gate-inner").appendChild(p);

    var restart = p.querySelector("#gate-restart");
    if (restart) {
      restart.addEventListener("click", function () {
        startOver();
        beginPlayback();
      });
    }
  }

  // ---------- rendering ----------------------------------------------
  function renderTrack() {
    var track = current();

    var meta = trackCredit(track);

    el.title.textContent = track.title;
    el.meta.textContent = meta;

    if (el.kicker) {
      el.kicker.textContent = track.side
        ? "SIDE " + track.side + " · " + String(sideIndexOf(track)).padStart(2, "0")
        : "";
    }

    if (el.swTitle) el.swTitle.textContent = track.title;
    if (el.swMeta) el.swMeta.textContent = meta;

    if (el.count) {
      if (SITE.tape) {
        var runtime = fmtRuntime(PLAYLIST);
        el.count.textContent =
          cursor + 1 + " / " + PLAYLIST.length + (runtime ? " · " + runtime : "");
      } else if (LIST_MODE) {
        var n = player && player.getPlaylist && player.getPlaylist();
        var i = player && player.getPlaylistIndex && player.getPlaylistIndex();
        el.count.textContent = n && n.length ? i + 1 + " / " + n.length : "";
      } else {
        el.count.textContent = cursor + 1 + " / " + order.length;
      }
    }

    if (el.ticker) {
      var line = "now playing — " + track.title + " — " + track.artist + "   ★   ";
      el.ticker.textContent = line;

      // Restart the marquee on every track change, otherwise the new title
      // inherits the outgoing one's position and appears already half
      // scrolled off. Duration scales with the text so a long title travels
      // at the same speed as a short one.
      if (!reducedMotion) {
        el.ticker.style.animation = "none";
        void el.ticker.offsetWidth; // force reflow so the restart takes
        el.ticker.style.animation =
          "ticker-scroll " + (6 + line.length * 0.28).toFixed(1) + "s linear infinite";
      }
    }

    // Album art: official YouTube thumbnail when we have a video id.
    // maxresdefault is a clean 16:9 frame; hqdefault is 4:3 with black bars
    // baked in, which show up as letterboxing inside the square crop. Older
    // uploads have no maxres, so fall back on error.
    if (track.yt) {
      var img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.src = "https://i.ytimg.com/vi/" + track.yt + "/maxresdefault.jpg";
      img.onerror = function () {
        img.onerror = null;
        img.classList.add("art--letterboxed");
        img.src = "https://i.ytimg.com/vi/" + track.yt + "/hqdefault.jpg";
      };
      el.art.textContent = "";
      el.art.appendChild(img);
    } else {
      el.art.innerHTML =
        '<div class="art-fallback">' + (SITE.glyph || "♫") + "</div>";
    }

    // Ambient glow behind the card mirrors the artwork.
    if (el.ambience) {
      el.ambience.style.backgroundImage = track.yt
        ? 'url("https://i.ytimg.com/vi/' + track.yt + '/hqdefault.jpg")'
        : "";
    }

    // Choreograph the change only when the song actually changed — playlist
    // mode re-renders on every CUED/BUFFERING state event.
    var key = track.title + "|" + track.yt;
    if (key !== lastRenderedKey && el.card) {
      lastRenderedKey = key;
      el.card.classList.remove("swap");
      void el.card.offsetWidth; // restart the animation
      el.card.classList.add("swap");
      clearTimeout(swapTimer);
      swapTimer = setTimeout(function () {
        el.card.classList.remove("swap");
      }, 900);
    }

    updateMediaSession(track);
    markTape();
    updateUpnext();

    if (el.live) {
      el.live.textContent =
        "Now playing " + track.title + (track.artist ? " by " + track.artist : "");
    }

    document.title = track.title + " · " + (SITE.name || "radio");
  }

  function setStatus(html) {
    if (el.status) el.status.innerHTML = html || "";
  }

  var ICON_PLAY = "M8 5v14l11-7z";
  var ICON_PAUSE = "M6 5h4v14H6zm8 0h4v14h-4z";

  function renderPlayState() {
    if (el.playIcon) el.playIcon.setAttribute("d", playing ? ICON_PAUSE : ICON_PLAY);
    if (el.swIcon) el.swIcon.setAttribute("d", playing ? ICON_PAUSE : ICON_PLAY);
    if (el.play) el.play.setAttribute("aria-label", playing ? "Pause" : "Play");
    document.body.classList.toggle("paused", !playing);
    document.body.classList.toggle("playing", playing);
    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.playbackState = playing ? "playing" : "paused";
      } catch (err) { /* not supported */ }
    }
  }

  /* Lock screen / hardware keys / OS media UI: real metadata plus artwork,
     and play-pause-skip actions routed through the same code as the buttons. */
  function updateMediaSession(track) {
    if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.singers || track.artist || "",
        album: track.film || SITE.name || "",
        artwork: track.yt
          ? [{
              src: "https://i.ytimg.com/vi/" + track.yt + "/hqdefault.jpg",
              sizes: "480x360",
              type: "image/jpeg"
            }]
          : []
      });
    } catch (err) { /* no-op */ }
  }

  // ---------- playback ------------------------------------------------
  function loadCurrent() {
    clearTimeout(skipTimer);
    renderTrack();
    setStatus("");

    // In playlist mode the player owns the queue; nothing to load by hand.
    if (LIST_MODE) return;

    if (!ready) {
      pendingPlay = true;
      return;
    }

    var track = current();

    if (track.yt) {
      /* Start mid-song only for the one restored from storage. Any explicit
         choice clears resumeAt before getting here. */
      if (resumeTrackYt === track.yt && resumeAt > 0) {
        player.loadVideoById({ videoId: track.yt, startSeconds: resumeAt });
      } else {
        player.loadVideoById(track.yt);
      }
      resumeAt = 0;
      resumeTrackYt = null;
      return;
    }

    if (SITE.searchFallback !== false) {
      // No hard-coded video id yet — ask the embed to resolve it by search.
      try {
        player.loadPlaylist({
          listType: "search",
          list: track.q || track.title + " " + track.artist
        });
        return;
      } catch (err) {
        /* fall through to the manual link below */
      }
    }

    noSource(track, "no video id yet");
  }

  /* Called whenever a track has nothing playable behind it. We auto-advance
     so one dead video doesn't stall the station — but after a few misses in
     a row (typically: no `yt` ids filled in yet) we stop, because silently
     racing through the whole playlist is worse than saying so. */
  function noSource(track, reason) {
    playing = false;
    renderPlayState();
    clearTimeout(skipTimer);
    misses++;

    var link =
      ' — <a target="_blank" rel="noopener" href="' +
      searchUrl(track) +
      '">open on YouTube</a>';

    if (misses >= 4) {
      setStatus(
        "no playable video ids in this playlist — see README, then run fill-ids" + link
      );
      return;
    }

    setStatus(reason + link);
    skipTimer = setTimeout(next, reason === "unavailable here" ? 2500 : 6000);
  }

  function next() {
    if (LIST_MODE) {
      if (ready) player.nextVideo();
      return;
    }
    saveResume(true);
    resumeAt = 0;
    resumeTrackYt = null;
    cursor = (cursor + 1) % order.length;
    loadCurrent();
  }

  function prev() {
    if (LIST_MODE) {
      if (ready) player.previousVideo();
      return;
    }
    saveResume(true);
    resumeAt = 0;
    resumeTrackYt = null;
    cursor = (cursor - 1 + order.length) % order.length;
    loadCurrent();
  }

  // ---------- the tape (curated stations only) -------------------------
  /* Built lazily, so switching stations in place can turn the tape on for a
     station that was not the entry page. */

  function ensureTapeDom() {
    if (tapeEl) return;

    var center = $(".center");
    var card = $(".card");
    if (!center || !card) return;

    /* Pages built for a non-tape station have no kicker element; switching
       in place to a tape station has to add it. */
    if (!el.kicker) {
      var trackBox = $(".track");
      if (trackBox) {
        var k = document.createElement("p");
        k.className = "track-kicker";
        k.id = "track-kicker";
        trackBox.insertBefore(k, trackBox.firstChild);
        el.kicker = k;
      }
    }

    tapeEl = document.createElement("aside");
    tapeEl.className = "tape";
    tapeEl.id = "tape";
    tapeEl.setAttribute("aria-label", "The tape");
    tapeEl.innerHTML =
      '<div class="tape-head"><h2>The tape</h2><p id="tape-meta"></p></div>' +
      '<div class="tape-list" id="tape-list"></div>';
    center.appendChild(tapeEl);
    tapeList = tapeEl.querySelector("#tape-list");

    upnextEl = document.createElement("button");
    upnextEl.type = "button";
    upnextEl.className = "upnext";
    upnextEl.id = "tape-open";
    upnextEl.setAttribute("aria-haspopup", "dialog");
    upnextEl.setAttribute("aria-controls", "tape-sheet");
    upnextEl.innerHTML =
      '<span class="upnext-copy"><span class="upnext-label">Up next</span>' +
      '<b id="upnext-title">—</b><span id="upnext-meta"></span></span>' +
      '<span class="upnext-arrow" aria-hidden="true">≡</span>';
    var status = $("#status");
    if (status) card.insertBefore(upnextEl, status);
    else card.appendChild(upnextEl);

    sheetEl = document.createElement("div");
    sheetEl.className = "tape-sheet";
    sheetEl.id = "tape-sheet";
    sheetEl.hidden = true;
    sheetEl.innerHTML =
      '<div class="tape-sheet-scrim" data-tape-close></div>' +
      '<div class="tape-sheet-panel" role="dialog" aria-modal="true" ' +
      'aria-labelledby="tape-sheet-title">' +
      '<div class="tape-sheet-grab" aria-hidden="true"></div>' +
      '<header class="tape-sheet-head"><h2 id="tape-sheet-title">The tape</h2>' +
      '<button type="button" class="tape-sheet-close" data-tape-close ' +
      'aria-label="Close the tape">close</button></header>' +
      '<div class="tape-sheet-list" id="tape-sheet-list"></div></div>';
    document.body.appendChild(sheetEl);
    sheetList = sheetEl.querySelector("#tape-sheet-list");
    upnextTitle = upnextEl.querySelector("#upnext-title");
    upnextMeta = upnextEl.querySelector("#upnext-meta");

    upnextEl.addEventListener("click", openSheet);
    tapeEl.addEventListener("click", function (e) {
      var row = e.target.closest && e.target.closest(".tape-row");
      if (row) playAt(Number(row.getAttribute("data-pos")));
    });
    sheetEl.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-tape-close]")) {
        closeSheet();
        return;
      }
      var row = e.target.closest && e.target.closest(".tape-row");
      if (row) {
        playAt(Number(row.getAttribute("data-pos")));
        closeSheet();
      }
    });
    sheetEl.addEventListener("keydown", trapSheetFocus);
  }

  function rowHtml(track, pos, number) {
    var line = [track.film, track.year].filter(Boolean).join(" · ");
    return (
      '<button type="button" class="tape-row" data-pos="' + pos + '">' +
      '<span class="tape-num">' + String(number).padStart(2, "0") + "</span>" +
      '<span class="tape-text"><b>' + esc(track.title) + "</b>" +
      (line ? "<span>" + esc(line) + "</span>" : "") +
      "</span>" +
      '<span class="tape-dur">' +
      (track.duration ? fmtTime(track.duration) : "") +
      "</span>" +
      '<span class="tape-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
      "</button>"
    );
  }

  function buildTape() {
    if (!SITE.tape || !tapeList || !sheetList) return;

    var html = "";
    var lastSide = null;
    var number = 0;

    order.forEach(function (idx, pos) {
      var track = PLAYLIST[idx];
      if (track.side && track.side !== lastSide) {
        lastSide = track.side;
        number = 0;
        var sideTracks = PLAYLIST.filter(function (t) {
          return t.side === track.side;
        });
        var rt = fmtRuntime(sideTracks);
        html +=
          '<p class="tape-side"><span>Side ' + esc(track.side) + "</span>" +
          "<em>" + (sideTracks.length === 1 ? "song" : "songs") + (rt ? " · " + rt : "") +
          "</em></p>";
      }
      number = track.side ? number + 1 : pos + 1;
      html += rowHtml(track, pos, number);
    });

    tapeList.innerHTML = html;
    sheetList.innerHTML = html;

    var meta = tapeEl.querySelector("#tape-meta");
    if (meta) {
      var total = fmtRuntime(PLAYLIST);
      meta.textContent =
        PLAYLIST.length + (PLAYLIST.length === 1 ? " song" : " songs") + (total ? " · " + total : "");
    }
    markTape();
  }

  function markTape() {
    if (!SITE.tape) return;
    [tapeList, sheetList].forEach(function (list) {
      if (!list) return;
      Array.prototype.forEach.call(list.querySelectorAll(".tape-row"), function (row) {
        if (Number(row.getAttribute("data-pos")) === cursor) {
          row.setAttribute("aria-current", "true");
        } else {
          row.removeAttribute("aria-current");
        }
      });
    });
  }

  function updateUpnext() {
    if (!SITE.tape || !upnextEl) return;
    var n = PLAYLIST[order[(cursor + 1) % order.length]];
    if (!n) return;
    upnextTitle.textContent = n.title;
    upnextMeta.textContent = [n.film, n.year]
      .filter(Boolean)
      .join(" · ") + (n.duration ? " · " + fmtTime(n.duration) : "");
    upnextEl.hidden = false;
  }

  function playAt(pos) {
    if (!PLAYLIST.length || !isFinite(pos)) return;
    if (pos === cursor) {
      if (ready && !playing) player.playVideo();
      return;
    }
    saveResume(true);
    resumeAt = 0;
    resumeTrackYt = null;
    cursor = ((pos % order.length) + order.length) % order.length;
    misses = 0;
    if (!ready) {
      pendingPlay = true;
      renderTrack();
      return;
    }
    loadCurrent();
    player.playVideo();
  }

  function openSheet() {
    if (!SITE.tape || !sheetEl) return;
    sheetEl.hidden = false;
    sheetOpen = true;
    document.body.classList.add("sheet-open");
    markTape();
    var currentRow =
      sheetList && sheetList.querySelector('.tape-row[aria-current="true"]');
    if (currentRow) {
      setTimeout(function () {
        try {
          currentRow.scrollIntoView({ block: "center" });
        } catch (err) {
          /* older browsers: leave it at the top */
        }
      }, 30);
    }
    var close = sheetEl.querySelector(".tape-sheet-close");
    if (close) close.focus();
  }

  function closeSheet(silent) {
    if (!sheetEl || sheetEl.hidden) return;
    sheetEl.hidden = true;
    sheetOpen = false;
    document.body.classList.remove("sheet-open");
    if (!silent && upnextEl && document.body.contains(upnextEl)) upnextEl.focus();
  }

  function trapSheetFocus(e) {
    if (e.key !== "Tab") return;
    var f = sheetEl.querySelectorAll(
      'button, [href], [tabindex]:not([tabindex="-1"])'
    );
    if (!f.length) return;
    var first = f[0];
    var last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function toggle() {
    if (!ready) return;
    if (playing) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }

  // ---------- youtube iframe api ---------------------------------------
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player("yt-host", {
      height: "1",
      width: "1",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady: onReady,
        onStateChange: onStateChange,
        onError: onError
      }
    });
  };

  /* Some public playlists load fine through the Data API but come back empty
     in the embedded player — the garbh sanskar list did exactly that, leaving
     the station silent with no error. Fall back to the curated ids when that
     happens rather than showing a dead page. */
  function startPlaylist() {
    player.loadPlaylist({ listType: "playlist", list: SITE.ytPlaylist });
    player.setLoop(true);
    pendingShuffle = SITE.shuffle !== false;

    var wanted = SITE.ytPlaylist;
    setTimeout(function () {
      if (!LIST_MODE || SITE.ytPlaylist !== wanted) return;
      var pl = player.getPlaylist && player.getPlaylist();
      if (pl && pl.length) return;

      var playable = PLAYLIST.filter(function (t) {
        return t.yt;
      }).length;
      console.warn("[player] playlist " + wanted + " loaded empty");
      if (!playable) return;

      LIST_MODE = false;
      lastShown = null;
      loadCurrent();
      player.playVideo();
    }, 7000);
  }

  function onReady() {
    ready = true;
    /* No volume UI — the OS/hardware keys own it now. Keep any level a
       visitor set back when the slider existed, else the old default. */
    var stored = Number(localStorage.getItem("radio-volume"));
    player.setVolume(isFinite(stored) && stored > 0 ? stored : 65);
    if (LIST_MODE) {
      startPlaylist();
      return;
    }

    if (pendingPlay) {
      pendingPlay = false;
      loadCurrent();
      player.playVideo();
    }
  }

  /* Public playlists are padded with hour-long "Video Jukebox" compilations
     and lofi/bass-boosted remixes. Both break the one-song-at-a-time premise,
     so skip them the moment we can see what loaded. */
  var JUNK = /jukebox|non ?stop|nonstop|mashup|medley|all songs|full album|lofi|lo-fi|slowed|reverb|bass boosted|remix|mix\b|#shorts|\bshorts?\b/i;


  function isJunk() {
    var d = (player.getVideoData && player.getVideoData()) || {};
    if (d.title && JUNK.test(d.title)) return true;
    var secs = player.getDuration && player.getDuration();
    // Ceiling is per station: an hour-long stotram is the point on bhajan,
    // a compilation anywhere else.
    return !!secs && secs > MAX_SECONDS;
  }

  function onStateChange(e) {
    if (LIST_MODE) {
      if (
        (e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING) &&
        skips < 8 &&
        isJunk()
      ) {
        skips++;
        player.nextVideo();
        return;
      }
      if (e.data === YT.PlayerState.PLAYING) {
        skips = 0;
        if (pendingShuffle) {
          pendingShuffle = false;
          player.setShuffle(true);
          /* setShuffle reorders what comes next but leaves the current video
             alone, so every visit still opened on the same track. Jump to a
             random entry as well, so a station feels different each time. */
          var list = player.getPlaylist && player.getPlaylist();
          if (list && list.length > 1) {
            player.playVideoAt(Math.floor(Math.random() * list.length));
          }
        }
      }
      // CUED/BUFFERING/PLAYING all mean the current video changed
      renderTrack();
      playing = e.data === YT.PlayerState.PLAYING;
      renderPlayState();
      return;
    }

    if (e.data === YT.PlayerState.ENDED) {
      next();
      return;
    }
    if (e.data === YT.PlayerState.PAUSED) saveResume(true);
    playing = e.data === YT.PlayerState.PLAYING;
    renderPlayState();
    if (playing) {
      clearTimeout(skipTimer);
      setStatus("");
      misses = 0;
    }
  }

  function onError() {
    if (LIST_MODE) {
      // YouTube advances past its own dead entries; just move on.
      if (ready) player.nextVideo();
      return;
    }
    // 2 / 5 / 100 / 101 / 150 — unplayable or embed-blocked.
    noSource(current(), "unavailable here");
  }

  function bootYouTubeApi() {
    if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady();
      return;
    }
    var s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  }

  // ---------- events ----------------------------------------------------
  function beginPlayback() {
    el.gate.hidden = true;
    pendingPlay = true;
    bootYouTubeApi();
    if (ready) {
      loadCurrent();
      player.playVideo();
    }
  }

  el.gateBtn.addEventListener("click", beginPlayback);

  el.play.addEventListener("click", toggle);
  // A manual skip clears the miss counter — the user asked for this track.
  el.next.addEventListener("click", function () {
    misses = 0;
    next();
  });
  el.prev.addEventListener("click", function () {
    misses = 0;
    prev();
  });

  // Save on the ways out that never reach a pause event.
  window.addEventListener("pagehide", function () {
    saveResume(true);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") saveResume(true);
  });

  // ---------- progress / seek --------------------------------------------
  var hasBar = el.bar && el.fill && el.knob && el.tCur && el.tDur;

  function setBar(frac, dur, cur) {
    var pct = (frac * 100).toFixed(2) + "%";
    el.fill.style.width = pct;
    el.knob.style.left = pct;
    el.tCur.textContent = fmtTime(cur);
    el.tDur.textContent = fmtTime(dur);
  }

  if (hasBar) {
    /* Poll rather than chase state events: getDuration() only becomes
       finite once a video is actually loaded, and playlist mode changes
       videos without telling us. Cheap enough at 400ms. */
    setInterval(function () {
      if (!ready || !player || !player.getDuration) return;
      var d = Number(player.getDuration());
      if (!(d > 0 && isFinite(d))) {
        if (!drag) {
          el.fill.style.width = "0%";
          el.knob.style.left = "0%";
          el.tDur.textContent = "\u2013:\u2013\u2013";
        }
        return;
      }
      if (drag) {
        setBar(drag.frac, d, drag.frac * d);
        return;
      }
      var c = Math.min(Math.max(Number(player.getCurrentTime()) || 0, 0), d);
      setBar(c / d, d, c);
      if (playing) saveResume(false);
    }, 400);

    function fracFromEvent(e) {
      var r = el.bar.getBoundingClientRect();
      return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    }

    el.bar.addEventListener("pointerdown", function (e) {
      if (!ready || !player || !player.getDuration) return;
      e.preventDefault();
      try { el.bar.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
      drag = { frac: fracFromEvent(e) };
      el.bar.classList.add("dragging");
    });

    el.bar.addEventListener("pointermove", function (e) {
      if (drag) drag = { frac: fracFromEvent(e) };
    });

    ["pointerup", "pointercancel"].forEach(function (ev) {
      el.bar.addEventListener(ev, function (e) {
        if (!drag) return;
        var frac = fracFromEvent(e);
        drag = null;
        el.bar.classList.remove("dragging");
        var d = ready && player.getDuration ? Number(player.getDuration()) : 0;
        if (d > 0 && isFinite(d) && player.seekTo) {
          player.seekTo(frac * d, true);
          setBar(frac, d, frac * d);
        }
      });
    });
  }

  // ---------- media session actions ---------------------------------------
  if ("mediaSession" in navigator) {
    [
      ["play", function () { if (ready) player.playVideo(); }],
      ["pause", function () { if (ready) player.pauseVideo(); }],
      ["previoustrack", function () { misses = 0; prev(); }],
      ["nexttrack", function () { misses = 0; next(); }]
    ].forEach(function (a) {
      try { navigator.mediaSession.setActionHandler(a[0], a[1]); } catch (err) { /* unsupported */ }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (sheetOpen) return;
    var t = e.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable]")) {
      return;
    }
    if (e.code === "Space") {
      /* A focused button or link owns its own activation; hijacking Space
         here would fire it twice. */
      if (t && t.closest && t.closest("button, a")) return;
      e.preventDefault();
      if (!el.gate.hidden) {
        el.gateBtn.click();
      } else {
        toggle();
      }
    } else if (e.code === "ArrowRight") {
      next();
    } else if (e.code === "ArrowLeft") {
      prev();
    }
  });

  // ---------- station switcher --------------------------------------------
  /* Switching swaps the theme stylesheet, the scene markup and the station
     state in place. The iframe is never recreated, so the outgoing station
     keeps playing while the overlay is open — navigating to the hub instead
     would tear the audio down mid-song. */

  var STATIONS = window.STATIONS || [];
  var here = (location.pathname.match(/sites\/([^/]+)/) || [])[1] || "";
  var sw = null;

  function buildSwitcher() {
    if (!STATIONS.length) return;

    sw = document.createElement("div");
    sw.className = "switcher";
    sw.hidden = true;

    var html =
      '<div class="switcher-inner"><h2>All stations</h2>' +
      '<p class="switcher-note">the current station keeps playing while you browse</p>';

    // Recommended first, then the full catalogue — same order as the hub.
    var featured = STATIONS.filter(function (st) {
      return st.featured;
    }).sort(function (a, b) {
      return a.featured - b.featured;
    });

    [["featured", "Recommended"], ["artist", "Singers"], ["place", "Places"], ["genre", "Genres"]].forEach(function (g) {
      var list =
        g[0] === "featured"
          ? featured
          : STATIONS.filter(function (st) {
              return st.kind === g[0];
            });
      if (!list.length) return;

      html += '<p class="switcher-note">' + g[1] + '</p><div class="switcher-grid">';
      list.forEach(function (st) {
        html +=
          '<button class="st" data-slug="' + st.slug + '"' +
          ' style="--a:' + st.accent + ';--b:' + st.bg + '"' +
          ' aria-current="' + (st.slug === here) + '">' +
          "<i>" + st.glyph + "</i><b>" + st.name + "</b>" +
          "<span>" + st.kicker + "</span></button>";
      });
      html += "</div>";
    });

    /* "all stations" is now an overlay, which left no way back to the hub.
       Offer it explicitly, and say what it costs — the hub is a real page
       load, so it stops the music. */
    html +=
      '<button class="switcher-close">close</button>' +
      '<a class="switcher-home" href="../../index.html"><span>homepage &#8599;</span>' +
      '<em>stops playback</em></a></div>';

    /* The transport sits behind the overlay, so browsing meant losing the
       ability to skip or pause. Mirror it along the bottom. */
    html +=
      '<div class="now-bar">' +
      '<span class="now-dot"></span>' +
      '<div class="now-text"><b id="sw-title">—</b><span id="sw-meta"></span></div>' +
      '<button class="tbtn" id="sw-play" aria-label="Play">' +
      '<svg viewBox="0 0 24 24"><path id="sw-icon" d="' + ICON_PLAY + '"/></svg></button>' +
      '<button class="tbtn" id="sw-next" aria-label="Next">' +
      '<svg viewBox="0 0 24 24"><path d="M16 6h2v12h-2zM6 18l9-6-9-6z"/></svg></button>' +
      "</div>";

    sw.innerHTML = html;
    document.body.appendChild(sw);

    el.swTitle = sw.querySelector("#sw-title");
    el.swMeta = sw.querySelector("#sw-meta");
    el.swIcon = sw.querySelector("#sw-icon");

    sw.querySelector("#sw-play").addEventListener("click", function (e) {
      e.stopPropagation();
      toggle();
    });
    sw.querySelector("#sw-next").addEventListener("click", function (e) {
      e.stopPropagation();
      misses = 0;
      next();
    });

    sw.addEventListener("click", function (e) {
      if (e.target === sw || e.target.className === "switcher-close") {
        sw.hidden = true;
        return;
      }
      var btn = e.target.closest && e.target.closest(".st");
      if (btn) switchStation(btn.getAttribute("data-slug"));
    });
  }

  function switchStation(slug) {
    var st = STATIONS.filter(function (x) {
      return x.slug === slug;
    })[0];
    if (!st || !sw) return;

    // Remember where the outgoing station was before swapping state.
    saveResume(true);
    if (sheetOpen) closeSheet(true);

    if (slug !== here) {
      here = slug;

      var css = document.getElementById("theme-css");
      if (css) css.href = "../" + slug + "/theme.css";

      // the display face differs per station and may not be loaded yet
      var fonts = document.getElementById("theme-fonts");
      if (fonts) fonts.href = st.fontsHref;

      var scene = document.querySelector(".scene");
      if (scene) scene.innerHTML = st.scene;

      var sign = document.querySelector(".sign");
      if (sign) sign.innerHTML = st.signHtml + "<small>" + st.kicker + "</small>";

      var tag = document.querySelector(".footer > span:last-child");
      if (tag) tag.textContent = st.tagline;

      var themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.setAttribute("content", st.bg);

      var icon = document.querySelector('link[rel="icon"]');
      if (icon) icon.href = "../" + slug + "/favicon.svg";

      // keep the URL shareable without reloading
      try {
        history.pushState({ slug: slug }, "", "../" + slug + "/");
      } catch (err) {
        /* file:// forbids pushState — harmless */
      }

      Array.prototype.forEach.call(sw.querySelectorAll(".st"), function (b) {
        b.setAttribute("aria-current", String(b.getAttribute("data-slug") === slug));
      });
    }

    sw.hidden = true;
    adoptStation(st.site, st.tracks);

    if (!ready) {
      pendingPlay = true;
      renderTrack();
      return;
    }

    if (LIST_MODE) {
      // loadPlaylist is ignored while a playlist is mid-playback, so stop
      // first. Shuffle is applied once the new list reports PLAYING —
      // setting it before the load lands has no effect either.
      player.stopVideo();
      startPlaylist();
    } else {
      loadCurrent();
      player.playVideo();
    }
    renderTrack();
  }

  window.addEventListener("popstate", function (e) {
    if (e.state && e.state.slug) switchStation(e.state.slug);
  });

  // ---------- init -------------------------------------------------------
  adoptStation(window.SITE, window.PLAYLIST);
  buildSwitcher();

  // "all stations" opens the overlay rather than navigating away
  var allLink = document.querySelector(".masthead-links a");
  if (allLink && STATIONS.length) {
    allLink.addEventListener("click", function (e) {
      e.preventDefault();
      if (sheetOpen) closeSheet(true);
      sw.hidden = false;
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (sheetOpen) {
      closeSheet();
      return;
    }
    if (sw && !sw.hidden) sw.hidden = true;
  });

  renderTrack();
  renderPlayState();
})();
