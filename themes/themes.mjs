/* ============================================================
   themes.mjs — every site is one entry in this array.
   Adding an artist = adding an object here, then `node build.mjs`.

   tracks: [title, artist, year]  → year optional (playlist mode)
   tracks: { title, film, year, singers, duration, side, yt }
                                → curated "tape" station
   ============================================================ */

export const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const themes = [
  /* ================================================================ 1 */
  {
    slug: "udit-narayan",
    // A hand-picked tape, not the 455-track public playlist it used to stream.
    // ytPlaylist: "PLHNOeF1Yw3i0Swt9LUXe5azHLMDn7V-ng",
    kind: "artist",
    tape: true,
    shuffle: false,
    name: "Udit Narayan",
    sign: "S A N A M",
    kicker: "udit narayan · pehla nasha forever",
    tagline: "First love, second-hand bicycle, one voice that never aged.",
    gateTitle: "Dil deewana ho gaya",
    gateCopy:
      "Sunset on the terrace, a red rose pressed inside a textbook, and the voice every 90s hero lip-synced to.",
    ogDesc: "Udit Narayan radio — the 90s romance king, from Pehla Nasha to Kuch Kuch Hota Hai.",
    glyph: "♥",
    fonts: {
      display: "Rozha One",
      body: "Mulish",
      href: "https://fonts.googleapis.com/css2?family=Mulish:wght@400;600&family=Rozha+One&display=swap"
    },
    tokens: {
      "--bg": "#1c0710",
      "--bg-gradient":
        "radial-gradient(85% 65% at 50% 108%, rgba(255,109,77,0.30), transparent 62%), radial-gradient(70% 50% at 50% 0%, rgba(255,93,115,0.10), transparent 60%)",
      "--surface": "rgba(40,13,24,0.8)",
      "--ink": "#fdeee6",
      "--ink-dim": "#bb8f97",
      "--accent": "#ff5d73",
      "--accent-2": "#ffb35c",
      "--on-accent": "#2a070f",
      "--line": "rgba(255,93,115,0.24)",
      "--sign-ink": "#ff5d73",
      "--sign-tracking": "0.08em",
      "--sign-shadow": "0 0 36px rgba(255,93,115,0.45)",
      "--card-radius": "12px",
      "--grain-opacity": "0.06"
    },
    scene: `
      <div class="sun" aria-hidden="true"></div>
      <svg class="bike" viewBox="0 0 260 150" aria-hidden="true">
        <g fill="none" stroke="#ff8d6b" stroke-width="4" stroke-linecap="round" opacity=".8">
          <circle cx="52" cy="108" r="34"/>
          <circle cx="208" cy="108" r="34"/>
          <path d="M52 108l44-56 54 0 26 56"/>
          <path d="M96 52l32 56h-76"/>
          <path d="M128 52l28 56"/>
          <path d="M156 52l-8-16h20"/>
          <path d="M186 108l-30-52"/>
          <path d="M196 84l16 4"/>
        </g>
        <g fill="#ff8d6b" opacity=".8">
          <circle cx="52" cy="108" r="5"/><circle cx="208" cy="108" r="5"/>
        </g>
      </svg>
      <div class="petals" aria-hidden="true">
        <b style="--x:10vw;--d:0s"></b><b style="--x:27vw;--d:3.2s"></b>
        <b style="--x:49vw;--d:1.6s"></b><b style="--x:68vw;--d:4.8s"></b>
        <b style="--x:86vw;--d:2.4s"></b>
      </div>`,
    css: `
      .sun{position:absolute;left:50%;bottom:-24vh;transform:translateX(-50%);
        width:min(560px,90vw);aspect-ratio:1;border-radius:50%;
        background:radial-gradient(circle,#ffb35ccc 0%,#ff5d7333 55%,transparent 72%);
        filter:blur(6px)}
      .bike{position:absolute;right:4vw;bottom:4vh;width:min(300px,40vw);opacity:.5;
        filter:drop-shadow(0 0 26px rgba(255,141,107,.25))}
      .petals b{position:absolute;top:-6vh;left:var(--x);width:11px;height:11px;
        border-radius:60% 0 60% 0;background:#ff5d7399;
        animation:petal 13s linear infinite;animation-delay:var(--d)}
      @keyframes petal{to{transform:translate(-26px,116vh) rotate(320deg);opacity:0}}
      @media(max-width:640px){.bike{opacity:.22}}`,
    /* The tape — 20 songs, 10 per side, every id verified embeddable.
       `duration` is seconds, filled from the YouTube Data API. */
    tracks: [
      { title: "Papa Kehte Hain", film: "Qayamat Se Qayamat Tak", year: 1988, singers: "Udit Narayan", duration: 367, side: "A", yt: "FEvBiayarlc" },
      { title: "Ae Mere Humsafar", film: "Qayamat Se Qayamat Tak", year: 1988, singers: "Udit Narayan, Alka Yagnik", duration: 314, side: "A", yt: "sWqjZpBtcxc" },
      { title: "Pehla Nasha", film: "Jo Jeeta Wohi Sikandar", year: 1992, singers: "Udit Narayan, Sadhana Sargam", duration: 308, side: "A", yt: "Ki41AKu0iHc" },
      { title: "Jaadu Teri Nazar", film: "Darr", year: 1993, singers: "Udit Narayan", duration: 303, side: "A", yt: "FD3vgLOEdgk" },
      { title: "Tu Cheez Badi Hai Mast", film: "Mohra", year: 1994, singers: "Udit Narayan, Kavita Krishnamurthy", duration: 373, side: "A", yt: "bH_8yww6BAI" },
      { title: "Tip Tip Barsa Paani", film: "Mohra", year: 1994, singers: "Udit Narayan, Alka Yagnik", duration: 365, side: "A", yt: "BtlnpBb4O8E" },
      { title: "Raja Ko Rani Se Pyar Ho Gaya", film: "Akele Hum Akele Tum", year: 1995, singers: "Udit Narayan, Alka Yagnik", duration: 284, side: "A", yt: "t5JSLRB9ZAU" },
      { title: "Mehndi Laga Ke Rakhna", film: "Dilwale Dulhania Le Jayenge", year: 1995, singers: "Udit Narayan, Lata Mangeshkar", duration: 281, side: "A", yt: "-bNwqXvMuB8" },
      { title: "Ruk Ja O Dil Deewane", film: "Dilwale Dulhania Le Jayenge", year: 1995, singers: "Udit Narayan", duration: 237, side: "A", yt: "jBpRItrod-Q" },
      { title: "Pardesi Pardesi", film: "Raja Hindustani", year: 1996, singers: "Udit Narayan, Alka Yagnik", duration: 705, side: "A", yt: "QKfGl39ZJWI" },

      { title: "Kuch Kuch Hota Hai", film: "Kuch Kuch Hota Hai", year: 1998, singers: "Udit Narayan, Alka Yagnik", duration: 309, side: "B", yt: "bKZTnnFU9HA" },
      { title: "Chand Chhupa Badal Mein", film: "Hum Dil De Chuke Sanam", year: 1999, singers: "Udit Narayan, Alka Yagnik", duration: 356, side: "B", yt: "9a6UaCBEV6o" },
      { title: "Kaho Naa Pyaar Hai", film: "Kaho Naa Pyaar Hai", year: 2000, singers: "Udit Narayan, Alka Yagnik", duration: 361, side: "B", yt: "-LESbtPT8uw" },
      { title: "Main Nikla Gaddi Leke", film: "Gadar", year: 2001, singers: "Udit Narayan", duration: 287, side: "B", yt: "IJNR_UVLDhs" },
      { title: "Udja Kale Kawan", film: "Gadar", year: 2001, singers: "Udit Narayan, Alka Yagnik", duration: 313, side: "B", yt: "dOd7mmzCzpI" },
      { title: "Yeh Ladka Hai Allah", film: "Kabhi Khushi Kabhie Gham", year: 2001, singers: "Udit Narayan, Alka Yagnik", duration: 313, side: "B", yt: "BE8_rNJOQ-0" },
      { title: "Bole Chudiyan", film: "Kabhi Khushi Kabhie Gham", year: 2001, singers: "Udit Narayan, Alka Yagnik, Sonu Nigam, Amit Kumar", duration: 404, side: "B", yt: "IBvg3WeqP1U" },
      { title: "Idhar Chala Main Udhar Chala", film: "Koi Mil Gaya", year: 2003, singers: "Udit Narayan, Alka Yagnik", duration: 341, side: "B", yt: "iQPg7ht5aHU" },
      { title: "Laal Dupatta", film: "Mujhse Shaadi Karogi", year: 2004, singers: "Udit Narayan, Alka Yagnik", duration: 299, side: "B", yt: "1jjDs69WWUQ" },
      { title: "Main Yahaan Hoon", film: "Veer-Zaara", year: 2004, singers: "Udit Narayan", duration: 297, side: "B", yt: "m6Y8xEfyXTs" }
    ]
  },

  /* ================================================================ 2 */
  {
    slug: "sonu-nigam",
    // A hand-picked tape, not the 289-track public playlist it used to stream.
    // ytPlaylist: "PLoN8qntcwH4itUYa8LT1H8YKGLhLYdtWd",
    kind: "artist",
    tape: true,
    shuffle: false,
    name: "Sonu Nigam",
    sign: "S I T A R A",
    kicker: "sonu nigam · border se kal ho naa ho tak",
    tagline: "The voice you played on the rooftop while the whole colony slept.",
    gateTitle: "Aankhein band karo",
    gateCopy:
      "Terrace cot, one thin blanket, a walkman balanced on your chest — and a voice that made even homesickness sound beautiful.",
    ogDesc: "Sonu Nigam radio — Sandese Aate Hain to Kal Ho Naa Ho, under one night sky.",
    glyph: "☾",
    fonts: {
      display: "Philosopher",
      body: "Manrope",
      href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600&family=Philosopher:wght@700&display=swap"
    },
    tokens: {
      "--bg": "#0a0e23",
      "--bg-gradient":
        "radial-gradient(75% 55% at 78% 6%, rgba(159,177,255,0.16), transparent 60%), radial-gradient(70% 55% at 15% 100%, rgba(255,207,135,0.10), transparent 65%)",
      "--surface": "rgba(14,19,42,0.8)",
      "--ink": "#e9edff",
      "--ink-dim": "#8b93bd",
      "--accent": "#ffcf87",
      "--accent-2": "#9fb1ff",
      "--on-accent": "#1c1504",
      "--line": "rgba(159,177,255,0.22)",
      "--sign-ink": "#cdd6ff",
      "--sign-tracking": "0.14em",
      "--sign-shadow": "0 0 30px rgba(159,177,255,0.5)",
      "--card-radius": "14px",
      "--grain-opacity": "0.05"
    },
    scene: `
      <svg class="moon" viewBox="0 0 160 160" aria-hidden="true">
        <mask id="bite"><rect width="160" height="160" fill="#fff"/>
          <circle cx="112" cy="58" r="52" fill="#000"/></mask>
        <circle cx="80" cy="80" r="56" fill="#cdd6ff" mask="url(#bite)" opacity=".9"/>
      </svg>
      <div class="stars" aria-hidden="true">
        <i style="--x:6vw;--y:12vh;--d:0s"></i><i style="--x:17vw;--y:28vh;--d:.9s"></i>
        <i style="--x:31vw;--y:9vh;--d:1.7s"></i><i style="--x:44vw;--y:22vh;--d:.4s"></i>
        <i style="--x:57vw;--y:7vh;--d:2.3s"></i><i style="--x:69vw;--y:31vh;--d:1.2s"></i>
        <i style="--x:83vw;--y:14vh;--d:.6s"></i><i style="--x:93vw;--y:26vh;--d:2s"></i>
        <i style="--x:12vw;--y:44vh;--d:2.8s"></i><i style="--x:51vw;--y:41vh;--d:1.5s"></i>
        <i style="--x:88vw;--y:48vh;--d:.2s"></i>
      </div>
      <svg class="shoot" viewBox="0 0 220 60" aria-hidden="true">
        <path d="M218 4L60 46" stroke="#e9edff" stroke-width="2" stroke-linecap="round"
              opacity=".7" stroke-dasharray="150 170"/>
        <circle cx="218" cy="4" r="3.4" fill="#ffcf87"/>
      </svg>
      <svg class="skyline" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V64h34V40h26v24h30V52h40V28h14V16h12v12h12v24h34v20h44V44h36V24h16v-8h12v8h14v20h30v28h48V58h40V36h28V20h12v16h16v22h34v14h46V48h30V30h18v-6h12v6h14v18h28v24h52V56h38V38h26v18h34v16h40z"
              fill="#05071a"/>
      </svg>`,
    css: `
      .moon{position:absolute;right:9vw;top:7vh;width:min(130px,20vw);opacity:.9;
        filter:drop-shadow(0 0 34px rgba(205,214,255,.45))}
      .stars i{position:absolute;left:var(--x);top:var(--y);width:3px;height:3px;
        border-radius:50%;background:#e9edff;
        box-shadow:0 0 8px 2px rgba(233,237,255,.5);
        animation:twinkle 3.4s ease-in-out infinite;animation-delay:var(--d)}
      @keyframes twinkle{0%,100%{opacity:.9}50%{opacity:.15}}
      .shoot{position:absolute;left:-240px;top:16vh;width:220px;
        animation:shooting 9s ease-in infinite}
      @keyframes shooting{
        0%,74%{transform:none;opacity:0}
        76%{opacity:1}
        88%{transform:translate(46vw,13vh);opacity:0}
        100%{transform:translate(46vw,13vh);opacity:0}}
      .skyline{position:absolute;left:0;right:0;bottom:0;width:100%;height:16vh;opacity:.9}`,
    /* The tape — 20 songs, 10 per side, every id verified embeddable.
       `duration` is seconds, filled from the YouTube Data API. */
    tracks: [
      { title: "Sandese Aate Hain", film: "Border", year: 1997, singers: "Sonu Nigam, Roop Kumar Rathod", duration: 622, side: "A", yt: "NZBjH70KKJY" },
      { title: "Yeh Dil Deewana", film: "Pardes", year: 1997, singers: "Sonu Nigam, Hema Sardesai, Shankar Mahadevan", duration: 449, side: "A", yt: "KUjswKk5vuM" },
      { title: "Satrangi Re", film: "Dil Se", year: 1998, singers: "Sonu Nigam, Kavita Krishnamurthy", duration: 448, side: "A", yt: "OClXVLsI4jM" },
      { title: "Ishq Bina", film: "Taal", year: 1999, singers: "Sonu Nigam, Anuradha Sriram, Sujatha", duration: 397, side: "A", yt: "zSCevtX7ud0" },
      { title: "Suraj Hua Maddham", film: "Kabhi Khushi Kabhie Gham", year: 2001, singers: "Sonu Nigam, Alka Yagnik", duration: 478, side: "A", yt: "L0zKs8i7Nc8" },
      { title: "You Are My Soniya", film: "Kabhi Khushi Kabhie Gham", year: 2001, singers: "Sonu Nigam, Alka Yagnik", duration: 344, side: "A", yt: "2qBWL5Fplu0" },
      { title: "Tanhayee", film: "Dil Chahta Hai", year: 2001, singers: "Sonu Nigam", duration: 351, side: "A", yt: "ZkwaiIGoyT4" },
      { title: "Saathiya", film: "Saathiya", year: 2002, singers: "Sonu Nigam", duration: 328, side: "A", yt: "eMA6GHTQ4WA" },
      { title: "Kal Ho Naa Ho", film: "Kal Ho Naa Ho", year: 2003, singers: "Sonu Nigam", duration: 288, side: "A", yt: "g0eO74UmRBs" },
      { title: "Main Hoon Na", film: "Main Hoon Na", year: 2004, singers: "Sonu Nigam, Shreya Ghoshal", duration: 357, side: "A", yt: "0L0QinW_A70" },

      { title: "Do Pal", film: "Veer-Zaara", year: 2004, singers: "Sonu Nigam, Lata Mangeshkar", duration: 254, side: "B", yt: "HPsxxBhv9kc" },
      { title: "Chup Chup Ke", film: "Bunty Aur Babli", year: 2005, singers: "Sonu Nigam, Mahalaxmi Iyer", duration: 385, side: "B", yt: "0MIr2VrA62Y" },
      { title: "Mere Haath Mein", film: "Fanaa", year: 2006, singers: "Sonu Nigam, Sunidhi Chauhan", duration: 283, side: "B", yt: "qtz5mpvgAM0" },
      { title: "Kabhi Alvida Naa Kehna", film: "Kabhi Alvida Naa Kehna", year: 2006, singers: "Sonu Nigam, Alka Yagnik", duration: 478, side: "B", yt: "nmTp_esz_Q8" },
      { title: "Sau Dard", film: "Jaan-E-Mann", year: 2006, singers: "Sonu Nigam, Suzanne D'Mello", duration: 295, side: "B", yt: "xo8JU-Vc1C0" },
      { title: "In Lamhon Ke Daaman Mein", film: "Jodhaa Akbar", year: 2008, singers: "Sonu Nigam, Madhushree", duration: 397, side: "B", yt: "ve4IQMlTMuY" },
      { title: "Zoobi Doobi", film: "3 Idiots", year: 2009, singers: "Sonu Nigam, Shreya Ghoshal", duration: 256, side: "B", yt: "V056WNg3ECo" },
      { title: "Tere Bin", film: "Dil Toh Baccha Hai Ji", year: 2011, singers: "Sonu Nigam", duration: 222, side: "B", yt: "N6ElyY_za48" },
      { title: "Abhi Mujh Mein Kahin", film: "Agneepath", year: 2012, singers: "Sonu Nigam", duration: 366, side: "B", yt: "usSA3mPzOJY" },
      { title: "Sapna Jahan", film: "Brothers", year: 2015, singers: "Sonu Nigam, Neeti Mohan", duration: 347, side: "B", yt: "lHJp_3g2MAI" }
    ]
  },

  /* ================================================================ 3 */
  {
    slug: "arijit-singh",
    // A hand-picked tape, not the 521-track public playlist it used to stream.
    // ytPlaylist: "PLizEqzsgQvPp8kTHGV9o6bjkz6t0TJtjm",
    kind: "artist",
    tape: true,
    shuffle: false,
    name: "Arijit Singh",
    sign: "R A A B T A",
    kicker: "arijit singh · late night · earphones in",
    tagline: "One unread chat, city rain, and a voice that reads it out loud.",
    gateTitle: "Do not disturb",
    gateCopy:
      "Phone face-down, earphones in, rain on the glass — the soundtrack of every feeling you never typed out.",
    ogDesc: "Arijit Singh radio — Tum Hi Ho to Kesariya, for late nights and unread chats.",
    glyph: "☂",
    fonts: {
      display: "Syne",
      body: "Outfit",
      href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;500&family=Syne:wght@700&display=swap"
    },
    tokens: {
      "--bg": "#06070d",
      "--bg-gradient":
        "radial-gradient(70% 50% at 50% 0%, rgba(143,123,255,0.14), transparent 60%), radial-gradient(60% 45% at 85% 90%, rgba(69,224,200,0.08), transparent 65%)",
      "--surface": "rgba(13,15,26,0.82)",
      "--ink": "#eaecf5",
      "--ink-dim": "#767c9c",
      "--accent": "#8f7bff",
      "--accent-2": "#45e0c8",
      "--on-accent": "#12081f",
      "--line": "rgba(143,123,255,0.24)",
      "--sign-ink": "#8f7bff",
      "--sign-tracking": "0.1em",
      "--sign-shadow": "0 0 30px rgba(143,123,255,0.6)",
      "--card-radius": "16px",
      "--art-radius": "10px",
      "--card-blur": "blur(6px)",
      "--grain-opacity": "0.05"
    },
    scene: `
      <div class="glass" aria-hidden="true"></div>
      <div class="rain" aria-hidden="true">
        <i style="--x:9vw;--d:0s;--s:2.6s"></i><i style="--x:21vw;--d:1.1s;--s:3.1s"></i>
        <i style="--x:34vw;--d:.5s;--s:2.4s"></i><i style="--x:47vw;--d:1.7s;--s:2.9s"></i>
        <i style="--x:61vw;--d:.9s;--s:3.3s"></i><i style="--x:74vw;--d:.2s;--s:2.5s"></i>
        <i style="--x:88vw;--d:1.4s;--s:3s"></i>
      </div>
      <div class="bokeh" aria-hidden="true">
        <b style="--x:14vw;--y:64vh;--c:#45e0c8"></b><b style="--x:29vw;--y:74vh;--c:#8f7bff"></b>
        <b style="--x:52vw;--y:68vh;--c:#ff7bac"></b><b style="--x:67vw;--y:78vh;--c:#45e0c8"></b>
        <b style="--x:84vw;--y:62vh;--c:#8f7bff"></b>
      </div>`,
    css: `
      .glass{position:absolute;inset:0;
        background:repeating-linear-gradient(90deg,rgba(255,255,255,.012) 0 2px,transparent 2px 9px),
                   radial-gradient(120% 80% at 50% 110%, rgba(143,123,255,.07), transparent 60%)}
      .rain i{position:absolute;top:-12vh;left:calc(var(--x) + 2vw);width:1px;height:11vh;
        background:linear-gradient(180deg,transparent,rgba(143,123,255,.55));
        animation:drip var(--s) cubic-bezier(.4,.1,.6,.9) infinite;animation-delay:var(--d)}
      @keyframes drip{
        0%{transform:translateY(0);opacity:0}
        12%{opacity:1}
        82%{transform:translateY(96vh);opacity:1}
        100%{transform:translateY(104vh);opacity:0}}
      .bokeh b{position:absolute;left:var(--x);top:var(--y);width:26px;height:26px;
        border-radius:50%;background:var(--c);opacity:.14;filter:blur(7px)}
      .bokeh b:nth-child(even){width:16px;height:16px}`,
    /* The tape — 20 songs, 10 per side, every id verified embeddable.
       `duration` is seconds, filled from the YouTube Data API. */
    tracks: [
      { title: "Phir Mohabbat", film: "Murder 2", year: 2011, singers: "Arijit Singh, Mithoon", duration: 349, side: "A", yt: "m1rcse8INWk" },
      { title: "Duaa", film: "Shanghai", year: 2012, singers: "Arijit Singh, Nandini Srikar", duration: 261, side: "A", yt: "M_V8FLrll9w" },
      { title: "Raabta", film: "Agent Vinod", year: 2012, singers: "Arijit Singh, Hamsika Iyer", duration: 233, side: "A", yt: "zlt38OOqwDc" },
      { title: "Tum Hi Ho", film: "Aashiqui 2", year: 2013, singers: "Arijit Singh", duration: 300, side: "A", yt: "81qmmlsIE3k" },
      { title: "Chahun Main Ya Naa", film: "Aashiqui 2", year: 2013, singers: "Arijit Singh, Palak Muchhal", duration: 241, side: "A", yt: "VdyBtGaspss" },
      { title: "Ilahi", film: "Yeh Jawaani Hai Deewani", year: 2013, singers: "Arijit Singh", duration: 204, side: "A", yt: "fdubeMFwuGs" },
      { title: "Suno Na Sangemarmar", film: "Youngistaan", year: 2014, singers: "Arijit Singh, Jackky Bhagnani, Neha Sharma", duration: 215, side: "A", yt: "83pr5QLz6Bc" },
      { title: "Muskurane", film: "City Lights", year: 2014, singers: "Arijit Singh, Jeet Gannguli", duration: 341, side: "A", yt: "2ltGXfmI6mk" },
      { title: "Samjhawan", film: "Humpty Sharma Ki Dulhania", year: 2014, singers: "Arijit Singh, Shreya Ghoshal", duration: 266, side: "A", yt: "H2f7MZaw3Yo" },
      { title: "Manwa Laage", film: "Happy New Year", year: 2014, singers: "Arijit Singh, Shreya Ghoshal", duration: 269, side: "A", yt: "d8IT-16kA8M" },

      { title: "Sooraj Dooba Hain", film: "Roy", year: 2015, singers: "Arijit Singh, Aditi Singh Sharma", duration: 248, side: "B", yt: "nJZcbidTutE" },
      { title: "Gerua", film: "Dilwale", year: 2015, singers: "Arijit Singh, Antara Mitra", duration: 289, side: "B", yt: "NMegJueUzUk" },
      { title: "Ae Dil Hai Mushkil", film: "Ae Dil Hai Mushkil", year: 2016, singers: "Arijit Singh", duration: 301, side: "B", yt: "6FURuLYrR_Q" },
      { title: "Channa Mereya", film: "Ae Dil Hai Mushkil", year: 2016, singers: "Arijit Singh", duration: 292, side: "B", yt: "jglVv0JfZUc" },
      { title: "Enna Sona", film: "OK Jaanu", year: 2017, singers: "Arijit Singh, Shreya Ghoshal", duration: 221, side: "B", yt: "mrdRHsIkK_c" },
      { title: "Zaalima", film: "Raees", year: 2017, singers: "Arijit Singh, Harshdeep Kaur", duration: 307, side: "B", yt: "hhdSyBHuI88" },
      { title: "Hawayein", film: "Jab Harry Met Sejal", year: 2017, singers: "Arijit Singh", duration: 292, side: "B", yt: "cYOB941gyXI" },
      { title: "Tera Yaar Hoon Main", film: "Sonu Ke Titu Ki Sweety", year: 2018, singers: "Arijit Singh, Rochak Kohli", duration: 268, side: "B", yt: "EatzcaVJRMs" },
      { title: "Khairiyat", film: "Chhichhore", year: 2019, singers: "Arijit Singh", duration: 207, side: "B", yt: "DMRRC0rwO_I" },
      { title: "Kesariya", film: "Brahmastra", year: 2022, singers: "Arijit Singh", duration: 173, side: "B", yt: "BddP6PYo2gs" }
    ]
  },

  /* ================================================================ 4 */
  {
    slug: "kumar-sanu",
    // A hand-picked tape, not the 2,415-track public playlist it used to stream.
    // ytPlaylist: "PLinVjP-aRmluiFicvkJtzUsm18L556cpK",
    kind: "artist",
    tape: true,
    shuffle: false,
    name: "Kumar Sanu",
    sign: "A A S H I Q U I",
    kicker: "kumar sanu · the melody king",
    tagline: "Side A of a tape bought in 1990, still holding its pitch.",
    gateTitle: "Rewind karo",
    gateCopy:
      "A pencil to wind the tape, a lamp with an orange shade, and the most nasal, most beloved voice the 90s ever produced.",
    ogDesc: "Kumar Sanu radio — Aashiqui, Baazigar, Pardes — cassette-era melody king.",
    glyph: "♪",
    fonts: {
      display: "Limelight",
      body: "Jost",
      href: "https://fonts.googleapis.com/css2?family=Jost:wght@300;500&family=Limelight&display=swap"
    },
    tokens: {
      "--bg": "#17100a",
      "--bg-gradient":
        "radial-gradient(75% 55% at 50% 110%, rgba(227,176,75,0.20), transparent 62%), radial-gradient(60% 45% at 12% 0%, rgba(201,111,74,0.12), transparent 60%)",
      "--surface": "rgba(34,24,14,0.82)",
      "--ink": "#f5ead8",
      "--ink-dim": "#a8917a",
      "--accent": "#e3b04b",
      "--accent-2": "#c96f4a",
      "--on-accent": "#201204",
      "--line": "rgba(227,176,75,0.24)",
      "--sign-ink": "#e3b04b",
      "--sign-tracking": "0.12em",
      "--sign-shadow": "0 0 34px rgba(227,176,75,0.4)",
      "--card-radius": "4px",
      "--card-border": "1px solid rgba(227,176,75,0.26)",
      "--grain-opacity": "0.07"
    },
    scene: `
      <svg class="vinyl" viewBox="0 0 360 360" aria-hidden="true">
        <g class="spin">
          <circle cx="180" cy="180" r="168" fill="#0d0906" stroke="#e3b04b44" stroke-width="2"/>
          <g fill="none" stroke="#e3b04b" opacity=".16">
            <circle cx="180" cy="180" r="152"/><circle cx="180" cy="180" r="140"/>
            <circle cx="180" cy="180" r="128"/><circle cx="180" cy="180" r="116"/>
            <circle cx="180" cy="180" r="104"/>
          </g>
          <circle cx="180" cy="180" r="52" fill="#c96f4a" stroke="#e3b04b66" stroke-width="2"/>
          <circle cx="180" cy="180" r="6" fill="#17100a" stroke="#e3b04b88"/>
          <path d="M180 132a48 48 0 0 1 44 66" stroke="#f5ead8" stroke-width="3" fill="none" opacity=".35"/>
        </g>
      </svg>
      <div class="glow" aria-hidden="true"></div>
      <div class="motes" aria-hidden="true">
        <b style="--x:12vw;--d:0s"></b><b style="--x:31vw;--d:4.2s"></b>
        <b style="--x:58vw;--d:2.1s"></b><b style="--x:79vw;--d:6s"></b>
        <b style="--x:91vw;--d:3.4s"></b>
      </div>`,
    css: `
      .vinyl{position:absolute;left:50%;bottom:-34vh;transform:translateX(-50%);
        width:min(620px,96vw);opacity:.85;filter:drop-shadow(0 0 40px rgba(227,176,75,.18))}
      .spin{transform-box:fill-box;transform-origin:center;animation:spin 14s linear infinite}
      @keyframes spin{to{transform:rotate(360deg)}}
      .glow{position:absolute;left:8vw;top:10vh;width:120px;height:120px;border-radius:50%;
        background:radial-gradient(circle,#e3b04b55,transparent 70%);filter:blur(14px)}
      .motes b{position:absolute;bottom:-4vh;left:var(--x);width:5px;height:5px;border-radius:50%;
        background:#e3b04b66;animation:mote 12s linear infinite;animation-delay:var(--d)}
      @keyframes mote{to{transform:translate(-14px,-114vh);opacity:0}}
      @media(max-width:640px){.vinyl{bottom:-40vh}}`,
    /* The tape — 20 songs, 10 per side, every id verified embeddable.
       `duration` is seconds, filled from the YouTube Data API. */
    tracks: [
      { title: "Ab Tere Bin Ji Lenge Hum", film: "Aashiqui", year: 1990, singers: "Kumar Sanu", duration: 346, side: "A", yt: "rXHY4Cv9cA8" },
      { title: "Dheere Dheere Se Meri Zindagi", film: "Aashiqui", year: 1990, singers: "Kumar Sanu, Anuradha Paudwal", duration: 296, side: "A", yt: "KeyfUuXPOcY" },
      { title: "Bas Ek Sanam Chahiye", film: "Aashiqui", year: 1990, singers: "Kumar Sanu", duration: 332, side: "A", yt: "yXbSZFNBvvE" },
      { title: "Saanson Ki Zaroorat Hai Jaise", film: "Aashiqui", year: 1990, singers: "Kumar Sanu", duration: 357, side: "A", yt: "YCuhzjK11iA" },
      { title: "Mera Dil Bhi Kitna Pagal Hai", film: "Saajan", year: 1991, singers: "Kumar Sanu, Alka Yagnik", duration: 333, side: "A", yt: "FsNc7I33w60" },
      { title: "Dil Hai Ke Manta Nahin", film: "Dil Hai Ke Manta Nahin", year: 1991, singers: "Kumar Sanu, Anuradha Paudwal", duration: 357, side: "A", yt: "C9efe0rjDlE" },
      { title: "Sochenge Tumhe Pyar", film: "Deewana", year: 1992, singers: "Kumar Sanu", duration: 390, side: "A", yt: "lFdSi01tpYM" },
      { title: "Aisi Deewangi", film: "Deewana", year: 1992, singers: "Kumar Sanu, Vinod Rathod", duration: 446, side: "A", yt: "_YjSmLlmqLM" },
      { title: "Baazigar O Baazigar", film: "Baazigar", year: 1993, singers: "Kumar Sanu, Alka Yagnik", duration: 459, side: "A", yt: "PUO7_Gi6ipg" },
      { title: "Yeh Kaali Kaali Aankhein", film: "Baazigar", year: 1993, singers: "Kumar Sanu", duration: 449, side: "A", yt: "KC-DuX51NY0" },

      { title: "Chura Ke Dil Mera", film: "Main Khiladi Tu Anari", year: 1994, singers: "Kumar Sanu, Alka Yagnik", duration: 441, side: "B", yt: "WfUujUWEXjc" },
      { title: "Ek Ladki Ko Dekha", film: "1942: A Love Story", year: 1994, singers: "Kumar Sanu", duration: 283, side: "B", yt: "htMvfOfixuM" },
      { title: "Kuch Na Kaho", film: "1942: A Love Story", year: 1994, singers: "Kumar Sanu", duration: 373, side: "B", yt: "Kidtrrn4aUM" },
      { title: "Tujhe Dekha To", film: "Dilwale Dulhania Le Jayenge", year: 1995, singers: "Kumar Sanu, Lata Mangeshkar", duration: 314, side: "B", yt: "cNV5hLSa9H8" },
      { title: "Humko Sirf Tumse Pyar Hai", film: "Barsaat", year: 1995, singers: "Kumar Sanu, Alka Yagnik", duration: 408, side: "B", yt: "XORxoZS8FtA" },
      { title: "Do Dil Mil Rahe Hain", film: "Pardes", year: 1997, singers: "Kumar Sanu", duration: 292, side: "B", yt: "5SvIuD6wJRI" },
      { title: "Meri Mehbooba", film: "Pardes", year: 1997, singers: "Kumar Sanu, Alka Yagnik", duration: 339, side: "B", yt: "k2CuG5E4OAo" },
      { title: "Ek Din Aap Yun Humko Mil Jayenge", film: "Yes Boss", year: 1997, singers: "Kumar Sanu, Alka Yagnik", duration: 214, side: "B", yt: "90Q5bMN6u2w" },
      { title: "Chaand Sitare", film: "Kaho Naa Pyaar Hai", year: 2000, singers: "Kumar Sanu", duration: 322, side: "B", yt: "a6SCEu_fEKM" },
      { title: "Tum Dil Ki Dhadkan Mein", film: "Dhadkan", year: 2000, singers: "Kumar Sanu, Alka Yagnik", duration: 349, side: "B", yt: "5P69J6v__g4" }
    ]
  },

  /* ================================================================ 5 */
  {
    slug: "himesh-reshammiya",
    // A hand-picked tape, not the 173-track public playlist it used to stream.
    // ytPlaylist: "PLEOiStG7CxDKEx0W4AMsDlEDk2qrlns0I",
    kind: "artist",
    tape: true,
    shuffle: false,
    name: "Himesh Reshammiya",
    sign: "S U R R O O R",
    kicker: "himesh reshammiya · cap · high note",
    tagline: "One cap, one nasal high note, a thousand ringtone hits.",
    gateTitle: "Jhalak dikhla ja",
    gateCopy:
      "Stage lights, a leather jacket, and the highest-pitched heartbreak 2006 ever produced.",
    ogDesc: "Himesh Reshammiya radio — Aashiq Banaya to Teri Meri, pure 2000s surroor.",
    glyph: "♫",
    fonts: {
      display: "Russo One",
      body: "Hind",
      href: "https://fonts.googleapis.com/css2?family=Hind:wght@400;600&family=Russo+One&display=swap"
    },
    tokens: {
      "--bg": "#120608",
      "--bg-gradient":
        "radial-gradient(75% 55% at 50% 0%, rgba(255,45,85,0.16), transparent 60%), radial-gradient(60% 45% at 50% 110%, rgba(201,209,224,0.08), transparent 65%)",
      "--surface": "rgba(38,10,16,0.82)",
      "--ink": "#fdece8",
      "--ink-dim": "#b08a90",
      "--accent": "#ff2d55",
      "--accent-2": "#c9d1e0",
      "--on-accent": "#240409",
      "--line": "rgba(255,45,85,0.24)",
      "--sign-ink": "#ff2d55",
      "--sign-tracking": "0.08em",
      "--sign-shadow": "0 0 32px rgba(255,45,85,0.5)",
      "--card-radius": "12px",
      "--grain-opacity": "0.06"
    },
    scene: `
      <div class="beam b1" aria-hidden="true"></div>
      <div class="beam b2" aria-hidden="true"></div>
      <div class="sparks" aria-hidden="true">
        <b style="--x:14vw;--d:0s"></b><b style="--x:32vw;--d:2.2s"></b>
        <b style="--x:58vw;--d:1.1s"></b><b style="--x:79vw;--d:3.4s"></b>
        <b style="--x:91vw;--d:1.8s"></b>
      </div>`,
    css: `
      .beam{position:absolute;top:-10vh;width:18vw;height:60vh;opacity:.18;filter:blur(12px)}
      .beam.b1{left:18vw;transform:rotate(14deg);background:linear-gradient(180deg,rgba(255,45,85,.9),transparent 70%)}
      .beam.b2{right:18vw;transform:rotate(-14deg);background:linear-gradient(180deg,rgba(201,209,224,.7),transparent 70%)}
      .sparks b{position:absolute;bottom:-4vh;left:var(--x);width:6px;height:6px;border-radius:50%;background:#ff2d5588;animation:spark 11s linear infinite;animation-delay:var(--d)}
      @keyframes spark{to{transform:translate(-18px,-114vh);opacity:0}}`,
    /* The tape — 18 songs, 9 per side, every id embeddable and Himesh-named.
       `duration` is seconds, filled from the YouTube Data API. */
    tracks: [
      { title: "Aashiq Banaya Aapne", film: null, year: 2005, singers: "Himesh Reshammiya, Shreya Ghoshal", duration: 228, side: "A", yt: "al1Rlto5o6E" },
      { title: "Jhalak Dikhla Ja", film: "Aksar", year: 2006, singers: "Himesh Reshammiya", duration: 274, side: "A", yt: "vnlk8V-q0oU" },
      { title: "Afsana", film: "Dil Diya Hai", year: 2006, singers: "Himesh Reshammiya", duration: 296, side: "A", yt: "psaBpso9BG4" },
      { title: "Naam Hai Tera", film: "Aap Kaa Surroor", year: 2006, singers: "Himesh Reshammiya", duration: 273, side: "A", yt: "DULrvDVqyXI" },
      { title: "Soniye", film: "Aksar", year: 2006, singers: "Himesh Reshammiya", duration: 327, side: "A", yt: "mK-XfCnttkE" },
      { title: "Tera Surroor", film: "Aap Kaa Surroor", year: 2006, singers: "Himesh Reshammiya", duration: 235, side: "A", yt: "Oqe_2fs5RIQ" },
      { title: "Tum Saanson Mein", film: null, year: 2007, singers: "Himesh Reshammiya, Tulsi Kumar", duration: 364, side: "A", yt: "x9RSKCfUnhg" },
      { title: "Main Jahan Rahoon", film: "Namastey London", year: 2007, singers: "Himesh Reshammiya", duration: 382, side: "A", yt: "ZQlH0D_GPiE" },
      { title: "Balma", film: "Khiladi 786", year: 2012, singers: "Himesh Reshammiya, Shreya Ghoshal", duration: 228, side: "A", yt: "_YezK32FUFo" },

      { title: "Long Drive", film: "Khiladi 786", year: 2012, singers: "Himesh Reshammiya", duration: 181, side: "B", yt: "TCOlBJOo5Zw" },
      { title: "Chalao Na Naino Se", film: "Bol Bachchan", year: 2012, singers: "Himesh Reshammiya, Shreya Ghoshal", duration: 181, side: "B", yt: "z-2ObrQ2Ct0" },
      { title: "Tu Hi Tu", film: "Kick", year: 2014, singers: "Himesh Reshammiya", duration: 329, side: "B", yt: "KGCX6vG-MJE" },
      { title: "Jumme Ki Raat", film: "Kick", year: 2014, singers: "Himesh Reshammiya, Palak Muchhal", duration: 121, side: "B", yt: "_Cx77rgKxGQ" },
      { title: "Ice Cream Khaungi", film: "The Xpose", year: 2014, singers: "Himesh Reshammiya, Palak Muchhal", duration: 204, side: "B", yt: "bsBQFYQCH-o" },
      { title: "Hangover", film: "Kick", year: 2014, singers: "Himesh Reshammiya, Shreya Ghoshal", duration: 306, side: "B", yt: "1gqBb4Y7LJA" },
      { title: "Dard Dilo Ke", film: "The Xpose", year: 2014, singers: "Himesh Reshammiya, Yo Yo Honey Singh", duration: 149, side: "B", yt: "CExS4CBufng" },
      { title: "O Sajnaa", film: null, year: 2005, singers: "Himesh Reshammiya, Sawai Bhatt", duration: 258, side: "B", yt: "kJ-rvX2DcMU" },
      { title: "Tu Hai Meri Zindagi", film: null, year: 2005, singers: "Himesh Reshammiya, Rajashri Bag", duration: 273, side: "B", yt: "Ei6SonN0NkE" }
    ]
  },

  /* ================================================================ 6 */
  {
    slug: "bhajan",
    // A hand-picked devotional tape, not the 126-track bhajan playlist it used
    // to stream. ytPlaylist: "PLNfE7hS9WuZUOBZgQIL-X8R-Jy1kXIjWY",
    kind: "genre",
    maxSeconds: 3600,
    tape: true,
    shuffle: false,
    maxSeconds: 3600,
    name: "Bhajan",
    sign: "B H A J A N",
    kicker: "chalisa · aarti · dhun",
    tagline: "Evening aarti, the Chalisa, and whatever plays after.",
    gateTitle: "Deepak jala dijiye",
    gateCopy:
      "A lamp lit at dusk, an agarbatti burning down, and the same cassette of bhajans the house has played every evening for thirty years.",
    ogDesc: "Bhajan radio — Hanuman Chalisa, Shiv Tandav, aartis and stotrams, one after another.",
    glyph: "✿",
    fonts: {
      display: "Marcellus",
      body: "Karla",
      href: "https://fonts.googleapis.com/css2?family=Karla:wght@400;600&family=Marcellus&display=swap"
    },
    tokens: {
      "--bg": "#100d07",
      "--bg-gradient":
        "radial-gradient(70% 55% at 50% 105%, rgba(233,180,76,0.22), transparent 62%), radial-gradient(80% 60% at 50% 0%, rgba(134,160,111,0.10), transparent 60%)",
      "--surface": "rgba(28,23,13,0.78)",
      "--ink": "#f7efdf",
      "--ink-dim": "#b09d84",
      "--accent": "#e9b44c",
      "--accent-2": "#86a06f",
      "--on-accent": "#191204",
      "--line": "rgba(233,180,76,0.22)",
      "--sign-ink": "#e9b44c",
      "--sign-tracking": "0.14em",
      "--sign-shadow": "0 0 38px rgba(233,180,76,0.35)",
      "--card-radius": "3px",
      "--card-border": "1px solid rgba(233,180,76,0.26)",
      "--grain-opacity": "0.05",
      "--vignette":
        "radial-gradient(115% 95% at 50% 55%, transparent 50%, rgba(0,0,0,0.55) 100%)"
    },
    scene: `
      <svg class="mandala" viewBox="0 0 400 400" aria-hidden="true">
        <g fill="none" stroke="#e9b44c" stroke-width="1">
          <circle cx="200" cy="200" r="150" opacity=".18"/>
          <circle cx="200" cy="200" r="120" opacity=".13"/>
          <circle cx="200" cy="200" r="92" opacity=".1"/>
        </g>
        <g fill="none" stroke="#e9b44c" opacity=".14">
          <path d="M200 50c34 42 34 108 0 150-34-42-34-108 0-150z"/>
          <path d="M200 350c34-42 34-108 0-150-34 42-34 108 0 150z"/>
          <path d="M50 200c42-34 108-34 150 0-42 34-108 34-150 0z"/>
          <path d="M350 200c-42-34-108-34-150 0 42 34 108 34 150 0z"/>
        </g>
      </svg>
      <svg class="diya" viewBox="0 0 200 120" aria-hidden="true">
        <path d="M40 62h120c0 26-27 42-60 42S40 88 40 62z" fill="#5a3d18" stroke="#e9b44c66"/>
        <path d="M34 60h132c0 5-6 8-12 8H46c-6 0-12-3-12-8z" fill="#7a5426"/>
        <g class="flicker">
          <path d="M100 14c14 16 20 26 20 34a20 20 0 0 1-40 0c0-8 6-18 20-34z"
                fill="url(#fl)"/>
        </g>
        <defs>
          <radialGradient id="fl" cx="50%" cy="75%" r="65%">
            <stop offset="0%" stop-color="#fff6d0"/>
            <stop offset="55%" stop-color="#ffb43c"/>
            <stop offset="100%" stop-color="#ff8a00" stop-opacity="0"/>
          </radialGradient>
        </defs>
      </svg>
      <div class="petals" aria-hidden="true">
        <b style="--x:16vw;--d:0s"></b><b style="--x:41vw;--d:4.5s"></b>
        <b style="--x:68vw;--d:2.2s"></b><b style="--x:88vw;--d:6.4s"></b>
      </div>`,
    css: `
      .mandala{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
        width:min(760px,105vw);opacity:.75;animation:turn 120s linear infinite}
      @keyframes turn{to{transform:translate(-50%,-50%) rotate(360deg)}}
      .diya{position:absolute;left:6vw;bottom:5vh;width:min(220px,26vw);opacity:.95;
        filter:drop-shadow(0 -6px 46px rgba(255,180,60,.45))}
      .petals b{position:absolute;top:-6vh;left:var(--x);width:11px;height:7px;
        border-radius:60% 40%;background:#e9b44c55;
        animation:fall2 16s linear infinite;animation-delay:var(--d)}
      @keyframes fall2{to{transform:translate(24px,118vh) rotate(200deg);opacity:0}}
      @media(max-width:640px){.mandala{opacity:.4}}`,
    tracks: [
      { title: "Om Jai Jagdish Hare", film: "Vishnu Aarti", year: 1998, singers: "Anuradha Paudwal", duration: 332, side: "A", yt: "3ucCEjXS9n8" },
      { title: "Jai Ambe Gauri", film: "Aartiyan", year: 1996, singers: "Aartiyan", duration: 300, side: "A", yt: "jsYWCRJq3CY" },
      { title: "Shiv Tandav Stotram", film: null, year: 1988, singers: "Shankar Mahadevan", duration: 554, side: "A", yt: "S980-z1qx3g" },

      { title: "Aarti Kunj Bihari Ki", film: "Krishna Aarti", year: 1992, singers: "Babita Sharma", duration: 247, side: "B", yt: "Eek4v1dsqQk" }
    ]
  },

  /* ================================================================ 7 */
  {
    slug: "chhath-puja",
    // A hand-picked Chhath Puja geet tape, not the 56-track public mix it used
    // to stream. ytPlaylist: "PLyXHXSHxLqKy7hxvVopat1bvXLiyZS4Ga",
    kind: "place",
    tape: true,
    shuffle: false,
    name: "Chhath",
    sign: "C H H A T H",
    kicker: "soop · thekua · arghya to the sun",
    tagline: "Waist-deep in the river, offering the last light to the sun.",
    gateTitle: "Suraj ko arghya",
    gateCopy:
      "Standing at the ghat as the sun goes down, a bamboo soop of thekua held steady, water still warm from the day.",
    ogDesc: "Chhath Puja radio — geet for the setting and rising sun, straight from the ghat.",
    glyph: "☀",
    fonts: {
      display: "Yatra One",
      body: "Hind",
      href: "https://fonts.googleapis.com/css2?family=Hind:wght@400;600&family=Yatra+One&display=swap"
    },
    tokens: {
      "--bg": "#150c05",
      "--bg-gradient":
        "radial-gradient(80% 50% at 50% 98%, rgba(255,140,26,0.32), transparent 62%), radial-gradient(60% 40% at 20% 0%, rgba(88,196,176,0.08), transparent 60%)",
      "--surface": "rgba(37,22,10,0.8)",
      "--ink": "#fdf1dd",
      "--ink-dim": "#b39472",
      "--accent": "#ff8c1a",
      "--accent-2": "#58c4b0",
      "--on-accent": "#1f1002",
      "--line": "rgba(255,140,26,0.24)",
      "--sign-ink": "#ff8c1a",
      "--sign-tracking": "0.08em",
      "--sign-shadow": "0 0 32px rgba(255,140,26,0.45)",
      "--card-radius": "8px",
      "--grain-opacity": "0.06"
    },
    scene: `
      <div class="ghat-sun" aria-hidden="true"></div>
      <div class="horizon" aria-hidden="true"></div>
      <div class="water-shimmer" aria-hidden="true"></div>
      <div class="diyas" aria-hidden="true">
        <b style="--x:18vw;--d:0s"></b><b style="--x:36vw;--d:2.8s"></b>
        <b style="--x:54vw;--d:1.4s"></b><b style="--x:72vw;--d:4.2s"></b>
        <b style="--x:86vw;--d:5.6s"></b>
      </div>`,
    css: `
      .ghat-sun{position:absolute;left:50%;bottom:14vh;transform:translateX(-50%);
        width:min(420px,72vw);aspect-ratio:1;border-radius:50%;
        background:radial-gradient(circle at 50% 38%,#ffcf7a 0%,#ff8c1a 42%,#e65a1a 68%,transparent 72%);
        filter:blur(1px);opacity:.9}
      .horizon{position:absolute;left:0;right:0;bottom:14vh;height:2px;background:linear-gradient(90deg,transparent,#ff8c1a88,transparent)}
      .water-shimmer{position:absolute;left:0;right:0;bottom:0;height:14vh;
        background:repeating-linear-gradient(90deg,rgba(88,196,176,.07) 0 2px,transparent 2px 18px),
                   linear-gradient(180deg,rgba(255,140,26,.12),transparent 70%);
        mask-image:linear-gradient(180deg,transparent,black 32%)}
      .diyas b{position:absolute;bottom:3vh;left:var(--x);width:7px;height:7px;border-radius:50%;
        background:#ffcf7a;box-shadow:0 0 14px 4px rgba(255,207,122,.6);
        animation:drift 18s linear infinite;animation-delay:var(--d)}
      @keyframes drift{to{transform:translate(22px,-6vh);opacity:0}}`,
    tracks: [
      { title: "Pahile Pahil", film: null, year: 2020, singers: "Sharda Sinha", duration: 273, side: "A", yt: "nZwcCabd-1E" },
      { title: "Supawo Naa Mile Maahi", film: null, year: 2020, singers: "Sharda Sinha", duration: 326, side: "A", yt: "7LbKUhXJpIs" }
    ]
  },

  /* ================================================================ 8 */
  {
    slug: "punjabi",
    // A hand-picked Punjabi bhangra/sufi tape, not the ~259-track public mix it
    // used to stream. ytPlaylist: "PLtzd6aavJNLgGx3tivZKYKHZQpfdi3Lw4",
    kind: "genre",
    tape: true,
    shuffle: false,
    name: "Punjabi",
    sign: "P U N J A B",
    kicker: "bhangra · sufi · full volume",
    tagline: "Sarson fields, a dhol that won't quit, swag inherited not bought.",
    gateTitle: "Balle balle",
    gateCopy:
      "Mustard fields blurring past the bus window and a cassette uncle swore was better than anything from Bombay.",
    ogDesc: "Punjabi radio — Daler to AP Dhillon, bhangra and sufi with the bass up.",
    glyph: "✺",
    fonts: {
      display: "Baloo Bhai 2",
      body: "Rubik",
      href: "https://fonts.googleapis.com/css2?family=Baloo+Bhai+2:wght@700&family=Rubik:wght@400;600&display=swap"
    },
    tokens: {
      "--bg": "#141003",
      "--bg-gradient":
        "radial-gradient(70% 50% at 15% 100%, rgba(255,201,60,0.16), transparent 60%), radial-gradient(60% 40% at 85% 10%, rgba(124,179,66,0.14), transparent 60%)",
      "--surface": "rgba(34,28,10,0.8)",
      "--ink": "#fdf7df",
      "--ink-dim": "#ab9f74",
      "--accent": "#ffc93c",
      "--accent-2": "#7cb342",
      "--on-accent": "#201802",
      "--line": "rgba(255,201,60,0.24)",
      "--sign-ink": "#ffc93c",
      "--sign-tracking": "0.08em",
      "--sign-shadow": "0 0 30px rgba(255,201,60,0.4)",
      "--card-radius": "14px",
      "--grain-opacity": "0.06"
    },
    scene: `
      <svg class="field" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80Q200 20 400 80T800 80V120H0z" fill="#7cb34233"/>
        <path d="M0 96Q200 44 400 96T800 96V120H0z" fill="#ffc93c22"/>
      </svg>
      <svg class="dhol" viewBox="0 0 200 110" aria-hidden="true">
        <ellipse cx="46" cy="55" rx="22" ry="42" fill="#ffc93c22" stroke="#ffc93c66" stroke-width="2"/>
        <ellipse cx="154" cy="55" rx="22" ry="42" fill="#ffc93c22" stroke="#ffc93c66" stroke-width="2"/>
        <rect x="46" y="14" width="108" height="82" fill="#7cb34218" stroke="#ffc93c44"/>
        <g stroke="#ffc93c33"><path d="M52 22l96 66"/><path d="M52 88l96-66"/></g>
      </svg>
      <div class="pollen" aria-hidden="true">
        <b style="--x:12vw;--d:0s"></b><b style="--x:31vw;--d:2s"></b>
        <b style="--x:58vw;--d:1s"></b><b style="--x:79vw;--d:3s"></b>
        <b style="--x:91vw;--d:1.6s"></b>
      </div>`,
    css: `
      .field{position:absolute;left:0;right:0;bottom:0;width:100%;height:18vh}
      .dhol{position:absolute;left:50%;bottom:2vh;transform:translateX(-50%);width:min(300px,48vw);opacity:.3}
      .pollen b{position:absolute;bottom:-4vh;left:var(--x);width:5px;height:5px;border-radius:50%;background:#ffc93c66;animation:pollen 12s linear infinite;animation-delay:var(--d)}
      @keyframes pollen{to{transform:translate(-14px,-114vh);opacity:0}}`,
    tracks: [
      { title: "High Rated Gabru", film: null, year: 2017, singers: "Guru Randhawa", duration: 217, side: "A", yt: "hjWf8A0YNSE" },
      { title: "Sakhiyaan", film: null, year: null, singers: "Maninder Buttar", duration: 199, side: "A", yt: "S-ezhTXPVGU" },
      { title: "Pani Di Gal", film: null, year: null, singers: "Maninder Buttar, Asees Kaur", duration: 319, side: "A", yt: "v6eMKfr8qEY" },
      { title: "Laare", film: null, year: null, singers: "Maninder Buttar, Sargun Mehta, B Praak", duration: 297, side: "A", yt: "mPhboJR0Llc" },
      { title: "Bachalo", film: null, year: null, singers: "Akhil", duration: 240, side: "A", yt: "SdO4L0IVsGs" },
      { title: "Udd Gaya", film: null, year: null, singers: "B Praak, Jaani, Gurnam Bhullar", duration: 250, side: "A", yt: "vg3tvzD5ymY" },
      { title: "Jutti", film: null, year: null, singers: "Ammy Virk, Mannat Noor", duration: 189, side: "A", yt: "8L1ON7MCpdw" },
      { title: "Jatti Jeone Morh Wargi", film: null, year: null, singers: "Sidhu Moose Wala, Sonam Bajwa", duration: 204, side: "A", yt: "SSbh67Q8TXs" },
      { title: "Mere Beliya Ve", film: null, year: null, singers: "Gurnam Bhullar, Tania", duration: 226, side: "A", yt: "kKAfQWsiHME" },
      { title: "Dollar", film: null, year: null, singers: "Sidhu Moose Wala", duration: 162, side: "A", yt: "GMUXWqiws9Q" },
      { title: "Brown Munde", film: null, year: 2020, singers: "AP Dhillon", duration: 268, side: "B", yt: "VNs_cCtdbPc" },
      { title: "Laembadgini", film: null, year: 2016, singers: "Diljit Dosanjh", duration: 339, side: "B", yt: "15Sjjl_24x0" },
      { title: "Tutt Chali Yaari", film: null, year: null, singers: "Maninder Buttar", duration: 234, side: "B", yt: "9mIMV9JbJ80" },
      { title: "Gulabi Paani", film: null, year: null, singers: "Ammy Virk, Mannat Noor", duration: 158, side: "B", yt: "GEhYTShhydY" },
      { title: "Ohle Ohle", film: null, year: null, singers: "Maninder Buttar", duration: 183, side: "B", yt: "AuGmj94AhH4" },
      { title: "Mera Yaar", film: null, year: null, singers: "Gurnam Bhullar, Tania", duration: 240, side: "B", yt: "hGArMXtnsyU" },
      { title: "Mera Rang", film: null, year: null, singers: "Maninder Buttar, Nargis Fakhri", duration: 249, side: "B", yt: "IN5-ElYy9T4" },
      { title: "Kaali Kaali Kurti", film: null, year: null, singers: "Maninder Buttar", duration: 149, side: "B", yt: "IBErIpDJzZY" },
      { title: "Ranihaar", film: null, year: null, singers: "Nimrat Khaira", duration: 263, side: "B", yt: "VGfloIcEMgo" },
      { title: "Wang Da Naap", film: null, year: null, singers: "Ammy Virk, Sonam Bajwa", duration: 175, side: "B", yt: "TEnM9ejfFqw" }
    ]
  },

  /* ================================================================ 9 */
  {
    slug: "bhojpuri",
    // A hand-picked Bhojpuri cassette, not the ~144-track public mix it used
    // to stream. ytPlaylist: "PLGqUOt0CNckJib_vLMdgWzmIRd2X7dG5Z",
    kind: "genre",
    tape: true,
    shuffle: false,
    name: "Bhojpuri",
    sign: "B H O J P U R I",
    kicker: "pawan singh · khesari lal · nirahua",
    tagline: "Sequin disco, loud speakers, and songs your landlord also knows.",
    gateTitle: "Speaker baaja",
    gateCopy:
      "A wedding lawn at midnight, sequin curtain flashing pink, and the DJ playing the one song everybody demanded.",
    ogDesc: "Bhojpuri radio — Pawan Singh, Khesari Lal, Nirahua — loud and proud.",
    glyph: "★",
    fonts: {
      display: "Anton",
      body: "Hind",
      href: "https://fonts.googleapis.com/css2?family=Anton&family=Hind:wght@400;600&display=swap"
    },
    tokens: {
      "--bg": "#170309",
      "--bg-gradient":
        "radial-gradient(70% 50% at 50% 0%, rgba(255,61,110,0.16), transparent 60%), radial-gradient(60% 45% at 85% 100%, rgba(255,206,60,0.10), transparent 65%)",
      "--surface": "rgba(43,7,20,0.82)",
      "--ink": "#ffeef2",
      "--ink-dim": "#bb8296",
      "--accent": "#ff3d6e",
      "--accent-2": "#ffce3c",
      "--on-accent": "#26030c",
      "--line": "rgba(255,61,110,0.26)",
      "--sign-ink": "#ff3d6e",
      "--sign-tracking": "0.08em",
      "--sign-shadow": "0 0 30px rgba(255,61,110,0.45)",
      "--card-radius": "10px",
      "--grain-opacity": "0.06"
    },
    scene: `
      <div class="sequins" aria-hidden="true"></div>
      <div class="rays" aria-hidden="true"></div>
      <div class="glitter" aria-hidden="true">
        <b style="--x:10vw;--d:0s"></b><b style="--x:29vw;--d:1.6s"></b>
        <b style="--x:51vw;--d:.8s"></b><b style="--x:68vw;--d:2.4s"></b>
        <b style="--x:88vw;--d:1.2s"></b>
      </div>`,
    css: `
      .sequins{position:absolute;inset:0;opacity:.22;
        background:radial-gradient(circle 1.5px at 22px 22px, #ff3d6e88 1px, transparent 1.2px) 0 0/44px 44px}
      .rays{position:absolute;left:50%;top:-10vh;width:70vw;height:60vh;transform:translateX(-50%);
        background:conic-gradient(from 0deg at 50% 0%, transparent 0 18deg, rgba(255,61,110,.08) 18deg 36deg, transparent 36deg 54deg, rgba(255,206,60,.06) 54deg 72deg, transparent 72deg 90deg, rgba(255,61,110,.06) 90deg 108deg, transparent 108deg 126deg, rgba(255,206,60,.05) 126deg 144deg, transparent 144deg 360deg);
        animation:ray 28s linear infinite}
      @keyframes ray{to{transform:translateX(-50%) rotate(360deg)}}
      .glitter b{position:absolute;bottom:-4vh;left:var(--x);width:7px;height:7px;border-radius:50%;background:#ff3d6e66;animation:glitter 10s linear infinite;animation-delay:var(--d)}
      @keyframes glitter{to{transform:translate(-12px,-114vh);opacity:0}}`,
    tracks: [
      { title: "Chhalakata Hamro Jawoniya", film: null, year: 2017, singers: "Pawan Singh", duration: 209, side: "A", yt: "c4JD7rEtIj8" },
      { title: "Kala Odhani", film: null, year: 2024, singers: "Pawan Singh, Shilpi Raj", duration: 206, side: "A", yt: "mOu_zBiFi5U" },
      { title: "Aaho Raja", film: null, year: null, singers: "Pawan Singh, Darshana Banik", duration: 180, side: "A", yt: "Kx4c66-GjgE" },
      { title: "Kaisan Piyawa Ke Charitar Ba 2.0", film: null, year: null, singers: "Pawan Singh", duration: 246, side: "A", yt: "xkCUyMf_VAw" },
      { title: "Lahangwa Las Las Karta", film: null, year: null, singers: "Pawan Singh", duration: 226, side: "A", yt: "xY9_55sFFKc" },
      { title: "Tikuliya Ae Raja", film: null, year: null, singers: "Pawan Singh, Shivani Singh", duration: 209, side: "A", yt: "IAKgCTk4CUw" },
      { title: "Piyar Farak Wali", film: null, year: null, singers: "Pawan Singh, Anupma Yadav", duration: 193, side: "A", yt: "4OegwK4kcVA" },
      { title: "Chulhi Me Jhok Di", film: null, year: null, singers: "Shilpi Raj", duration: 211, side: "A", yt: "uUzSniB8tLk" },
      { title: "Lehenga Lucknowwa", film: null, year: null, singers: "Khesari Lal Yadav, Antra Singh Priyanka", duration: 228, side: "A", yt: "5HYOaKQZMKs" },
      { title: "Payal", film: null, year: null, singers: "Khesari Lal Yadav, Shilpi Raj", duration: 198, side: "A", yt: "cd6_A6MEL1o" },
      { title: "Lal Ghaghra", film: null, year: 2024, singers: "Pawan Singh, Shilpi Raj", duration: 246, side: "B", yt: "qZId59qml_4" },
      { title: "Rajaji Ke Dilwa", film: null, year: 2024, singers: "Pawan Singh, Shivani Singh", duration: 185, side: "B", yt: "mmpibVMv0AA" },
      { title: "Palang Sagwan Ke", film: null, year: 2021, singers: "Khesari Lal Yadav", duration: 225, side: "B", yt: "BdMTcZwCokI" },
      { title: "Nathuniya", film: null, year: 2023, singers: "Khesari Lal Yadav, Priyanka Singh", duration: 228, side: "B", yt: "iYRqAc10Ii8" },
      { title: "Maja Milela Na Pura", film: null, year: null, singers: "Neelkamal Singh", duration: 217, side: "B", yt: "oxhdCm1ZGX8" },
      { title: "Pagli Dekhave Agarbatti", film: null, year: null, singers: "Neelkamal Singh", duration: 225, side: "B", yt: "W3y-tkuLhvY" },
      { title: "Nadi Biche Naiya Dole", film: null, year: null, singers: "Shilpi Raj, Rani", duration: 237, side: "B", yt: "BRQ-n5OYUuM" },
      { title: "Saiyan Ji Dilwa Mangele Gamcha Bichai Ke", film: null, year: null, singers: "Neelkamal Singh, Shilpi Raj", duration: 271, side: "B", yt: "5IjA5rfllC0" },
      { title: "Kamar Dabadi", film: null, year: null, singers: "Pawan Singh, Shilpi Raj", duration: 198, side: "B", yt: "GAM6m2JGIrc" },
      { title: "Lagelu Jahar", film: null, year: null, singers: "Khesari Lal Yadav, Shilpi Raj", duration: 233, side: "B", yt: "tZyG7QXDHCg" }
    ]
  }
];
