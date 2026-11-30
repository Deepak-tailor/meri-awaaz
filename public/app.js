// Meri Awaaz: voice-first civic complaint prototype. Browser-only, no keys.
const $ = (s) => document.querySelector(s);
const WARDS = [
  {
    id: 34,
    name: "Malviya Nagar",
    alias: ["malviya nagar", "malviya", "malaviya nagar", "मालवीय नगर"],
    city: "Jaipur",
    leaders: [
      ["Ward Councillor", "Sunita Verma (demo)", "Party A"],
      ["MLA", "Rakesh Meena (demo)", "Party B"],
      ["MP", "Anil Joshi (demo)", "Party C"],
    ],
    att: "88%",
    aff: "No pending cases (demo)",
  },
  {
    id: 35,
    name: "Malviya Nagar Extension",
    alias: ["malviya nagar extension", "malviya extension", "extension"],
    city: "Jaipur",
    leaders: [
      ["Ward Councillor", "Mohan Lal (demo)", "Party B"],
      ["MLA", "Rakesh Meena (demo)", "Party B"],
      ["MP", "Anil Joshi (demo)", "Party C"],
    ],
    att: "74%",
    aff: "1 case declared (demo)",
  },
  {
    id: 12,
    name: "Vaishali Nagar",
    alias: ["vaishali nagar", "vaishali", "वैशाली नगर"],
    city: "Jaipur",
    leaders: [
      ["Ward Councillor", "Kavita Sharma (demo)", "Party A"],
      ["MLA", "Deepa Singh (demo)", "Party A"],
      ["MP", "Anil Joshi (demo)", "Party C"],
    ],
    att: "91%",
    aff: "No pending cases (demo)",
  },
  {
    id: 21,
    name: "Mansarovar",
    alias: ["mansarovar", "mansarover", "मानसरोवर"],
    city: "Jaipur",
    leaders: [
      ["Ward Councillor", "Ramesh Gurjar (demo)", "Party C"],
      ["MLA", "Deepa Singh (demo)", "Party A"],
      ["MP", "Anil Joshi (demo)", "Party C"],
    ],
    att: "69%",
    aff: "No pending cases (demo)",
  },
  {
    id: 8,
    name: "Sanganer",
    alias: ["sanganer", "sanganeer", "सांगानेर"],
    city: "Jaipur",
    leaders: [
      ["Ward Councillor", "Pooja Yadav (demo)", "Party B"],
      ["MLA", "Rakesh Meena (demo)", "Party B"],
      ["MP", "Anil Joshi (demo)", "Party C"],
    ],
    att: "80%",
    aff: "No pending cases (demo)",
  },
];
const CATS = {
  water: {
    words: ["paani", "pani", "water", "nal", "pyaas", "पानी", "टंकी"],
    hi: "paani ki samasya",
    en: "water supply",
    to: "ward parshad",
  },
  road: {
    words: ["sadak", "road", "gaddha", "gadha", "pothole", "सड़क", "गड्ढा"],
    hi: "sadak ki samasya",
    en: "road damage",
    to: "nagar nigam (road)",
  },
  garbage: {
    words: ["kachra", "garbage", "kooda", "gandagi", "safai", "कचरा", "गंदगी"],
    hi: "kachre ki samasya",
    en: "garbage",
    to: "safai vibhag",
  },
  light: {
    words: ["batti", "light", "streetlight", "bijli", "andhera", "बत्ती", "लाइट"],
    hi: "streetlight ki samasya",
    en: "streetlight",
    to: "ward parshad",
  },
  ration: {
    words: ["ration", "rashan", "राशन", "dukan"],
    hi: "ration ki samasya",
    en: "ration shop",
    to: "khadya vibhag",
  },
  school: {
    words: ["school", "skool", "teacher", "स्कूल"],
    hi: "school ki samasya",
    en: "school issue",
    to: "MLA office",
  },
  clinic: {
    words: ["clinic", "dawai", "hospital", "doctor", "aspatal", "अस्पताल"],
    hi: "swasthya ki samasya",
    en: "health clinic",
    to: "MLA office",
  },
};
const STATUS = ["Reported", "Seen", "In progress", "Fixed"];
const YES = ["haan", "han", "ha ", "ji", "sahi", "theek", "yes", "ok", "हाँ", "हां", "सही"],
  NO = ["nahi", "nahin", "galat", "no", "नहीं", "badlo"];
const ABUSE = ["chor", "harami", "kutta", "bhrasht neta", "idiot", "चोर", "हरामी"];
const lsGet = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
const SEED = [
  {
    id: 1,
    ward: 34,
    cat: "water",
    text: "Gali number 4 mein paani nahi aa raha, 10 din se.",
    same: 142,
    status: 3,
    days: 12,
  },
  {
    id: 2,
    ward: 34,
    cat: "road",
    text: "Mukhya sadak par bada gaddha hai.",
    same: 57,
    status: 2,
    days: 21,
  },
  {
    id: 3,
    ward: 34,
    cat: "garbage",
    text: "Kachra gaadi hafte se nahi aayi.",
    same: 88,
    status: 3,
    days: 6,
  },
  {
    id: 4,
    ward: 34,
    cat: "light",
    text: "Park ke paas streetlight band hai.",
    same: 31,
    status: 1,
    days: 9,
  },
  {
    id: 5,
    ward: 34,
    cat: "water",
    text: "Tanki ka paani gandha aa raha hai.",
    same: 64,
    status: 0,
    days: 3,
  },
  {
    id: 6,
    ward: 34,
    cat: "ration",
    text: "Ration ki dukan subah khulti hi nahi.",
    same: 40,
    status: 3,
    days: 15,
  },
  {
    id: 7,
    ward: 12,
    cat: "road",
    text: "Vaishali mein sadak toot gayi hai.",
    same: 22,
    status: 3,
    days: 10,
  },
  {
    id: 8,
    ward: 21,
    cat: "school",
    text: "School mein teacher nahi hai.",
    same: 35,
    status: 1,
    days: 30,
  },
];
const S = {
  step: "ward",
  cand: null,
  ward: null,
  draft: null,
  lang: lsGet("lang", "hi"),
  fails: 0,
  own: lsGet("own", []),
  log: [],
  lastSpoke: "hi",
};
const all = () => [...SEED, ...S.own];
const tr = (hi, en) => (S.lang === "en" ? en : hi);

// ---------- text helpers ----------
const norm = (t) =>
  t
    .toLowerCase()
    .replace(/[^\p{L}\p{N} ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
function lev(a, b) {
  const m = [...Array(a.length + 1)].map((_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      m[i][j] = Math.min(
        m[i - 1][j] + 1,
        m[i][j - 1] + 1,
        m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
  return m[a.length][b.length];
}
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
function matchWards(text) {
  const t = norm(text),
    words = t.split(" ");
  return WARDS.map((w) => {
    let best = 0;
    for (const al of w.alias) {
      if (t.includes(al)) best = Math.max(best, 0.95 + al.length / 1000);
      const n = al.split(" ").length;
      for (let i = 0; i + n <= words.length; i++)
        best = Math.max(best, sim(words.slice(i, i + n).join(" "), al) * 0.9);
    }
    return { w, score: best };
  }).sort((a, b) => b.score - a.score);
}
const isYes = (t) => {
  t = " " + norm(t) + " ";
  return YES.some((y) => t.includes(" " + y.trim() + " ") || t.includes(y.trim())) && !isNo(t);
};
const isNo = (t) => NO.some((n) => norm(t).includes(n));
function detectCat(t) {
  t = norm(t);
  let best = null,
    n = 0;
  for (const [k, c] of Object.entries(CATS)) {
    const h = c.words.filter((w) => t.includes(w)).length;
    if (h > n) {
      n = h;
      best = k;
    }
  }
  return best;
}
const speakLang = (t) =>
  /[\u0900-\u097F]/.test(t) ? "hi" : /\b(the|is|not|water|road|since)\b/i.test(t) ? "en" : "hi";

// ---------- voice ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null,
  silence = null;
function say(text, show = true) {
  if (show) S.log.push({ t: text });
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = S.lang === "en" ? "en-IN" : "hi-IN";
    u.rate = 0.9;
    speechSynthesis.speak(u);
  } catch {}
  return text;
}
function setHint(t) {
  $("#hint").textContent = t || "";
}
function listen() {
  if (!SR) {
    setHint(
      tr(
        "Is browser mein awaaz nahi chalti. Neeche likhein.",
        "Voice not supported here. Please type below.",
      ),
    );
    return;
  }
  try {
    speechSynthesis.cancel();
    rec && rec.abort();
  } catch {}
  rec = new SR();
  rec.lang = S.lang === "en" ? "en-IN" : "hi-IN";
  rec.interimResults = true;
  rec.maxAlternatives = 3;
  let done = false;
  $("#mic").classList.add("on");
  setHint(tr("Boliye...", "Listening..."));
  silence = setTimeout(() => {
    if (!done) {
      done = true;
      rec.abort();
      fail("silence");
    }
  }, 6000);
  rec.onresult = (e) => {
    const r = e.results[e.results.length - 1];
    setHint(r[0].transcript);
    if (r.isFinal) {
      done = true;
      clearTimeout(silence);
      const conf = r[0].confidence;
      if (conf > 0 && conf < 0.6) fail("lowconf", r[0].transcript);
      else {
        S.fails = 0;
        handle(r[0].transcript);
      }
    }
  };
  rec.onerror = (e) => {
    clearTimeout(silence);
    $("#mic").classList.remove("on");
    if (done) return;
    done = true;
    if (e.error === "not-allowed" || e.error === "service-not-allowed")
      setHint(tr("Mic ki ijazat nahi mili. Neeche likhein.", "Mic blocked. Please type below."));
    else fail("error");
  };
  rec.onend = () => {
    clearTimeout(silence);
    $("#mic").classList.remove("on");
  };
  try {
    rec.start();
  } catch {
    fail("error");
  }
}
function fail(kind, text) {
  S.fails++;
  $("#mic").classList.remove("on");
  if (text && S.step === "ward") {
    handle(text, true);
    return;
  }
  const msg = say(tr("Shor zyada hai, kripya dobara boliye.", "Too noisy, please say it again."));
  setHint(tr("Kisi shaant jagah par jaayein.", "Move to a quieter place."));
  if (S.fails >= 2) {
    setHint(
      tr("Ab buttons se chunein ya neeche likhein.", "Please use the buttons or type below."),
    );
    S.tapOnly = true;
  }
  render();
}

// ---------- flow ----------
function handle(raw, lowConf) {
  const text = raw.trim();
  if (!text) return;
  const t = norm(text);
  S.lastSpoke = speakLang(text);
  if (S.lastSpoke === "en" && S.lang !== "en") {
    S.lang = "en";
  }
  // global commands (short phrases only, so long complaints are never hijacked)
  if (t.split(" ").length <= 4) {
    const c = commandOf(t);
    if (c) return c();
  }
  if (false && /feed|samasya suchi/.test(t)) return go("feed");
  if (/report card|रिपोर्ट कार्ड/.test(t)) return go("card");
  if (/dobara|again|repeat/.test(t)) return replay();
  if (/wapas|back|ghar|home/.test(t)) return go(S.ward ? "report" : "ward");
  if (/\bvote\b.*\b(kise|kisko|whom|who)|kisko vote|kise vote|who should i vote/.test(t))
    return notify(
      tr(
        "Main kisi ko vote dene ko nahi kehta. Aap record dekhkar khud tay karein.",
        "I do not tell anyone whom to vote for. Please look at the record and decide yourself.",
      ),
    );
  const step = S.step;
  if (step === "ward") return pickWard(text, lowConf);
  if (step === "wardConfirm") {
    if (isYes(text)) {
      S.ward = S.cand;
      go("report");
    } else if (isNo(text)) {
      S.cand = null;
      go("ward");
    } else notify(tr("Kripya haan ya nahi boliye.", "Please say yes or no."));
    return;
  }
  if (step === "report") return takeReport(text);
  if (step === "confirm") {
    if (isYes(text)) return post();
    if (isNo(text)) return go("report");
    return notify(tr("Kripya haan ya nahi boliye.", "Please say yes or no."));
  }
  if (step === "fixq") {
    if (isYes(text)) return confirmFixed(true);
    if (isNo(text)) return confirmFixed(false);
  }
}
function commandOf(t) {
  if (/feed|samasya suchi/.test(t)) return () => go("feed");
  if (/report card|रिपोर्ट कार्ड/.test(t)) return () => go("card");
  if (/dobara|again|repeat/.test(t)) return replay;
  if (/wapas|back|ghar|home/.test(t)) return () => go(S.ward ? "report" : "ward");
  return null;
}
function pickWard(text) {
  const m = matchWards(text);
  if (m[0].score >= 0.8 && m[0].score - m[1].score > 0.05) {
    S.cand = m[0].w;
    S.step = "wardConfirm";
    S.opts = null;
    say(
      tr(
        `Aap Ward ${S.cand.id}, ${S.cand.name} mein hain. Kya yeh sahi hai?`,
        `You are in Ward ${S.cand.id}, ${S.cand.name}. Is this right?`,
      ),
    );
  } else if (m[0].score >= 0.5) {
    S.opts = [m[0].w, m[1].w];
    say(
      tr(
        `Kya aapne yeh kaha? ${m[0].w.name} ya ${m[1].w.name}?`,
        `Did you mean ${m[0].w.name} or ${m[1].w.name}?`,
      ),
    );
  } else {
    S.opts = WARDS.slice(0, 4);
    say(
      tr(
        "Samajh nahi aaya. Kripya apna ilaka chunein.",
        "I could not catch that. Please choose your area.",
      ),
    );
  }
  render();
}
function takeReport(text, forced) {
  if (ABUSE.some((a) => norm(text).includes(a)))
    return notify(
      tr(
        "Kripya samasya batayein, kisi vyakti par aarop nahi.",
        "Please describe the problem, not accuse a person.",
      ),
    );
  const cat = forced || detectCat(text);
  if (!cat) {
    S.draft = { text, cat: null };
    S.step = "report";
    S.catPick = true;
    say(
      tr(
        "Yeh kis tarah ki samasya hai? Neeche chunein.",
        "What type of problem is this? Please choose below.",
      ),
    );
    return render();
  }
  S.draft = { text, cat };
  S.catPick = false;
  S.step = "confirm";
  say(
    tr(
      `Yeh ${CATS[cat].hi} hai. Main ise ${CATS[cat].to} ko bhej raha hoon. Aapne kaha: ${text}. Kya main post kar doon?`,
      `This is a ${CATS[cat].en} problem. I am sending it to ${CATS[cat].to}. You said: ${text}. Shall I post it?`,
    ),
  );
  render();
}
function post() {
  const c = {
    id: Date.now(),
    ward: S.ward.id,
    cat: S.draft.cat,
    text: S.draft.text,
    same: 1,
    status: 0,
    days: 0,
    own: true,
  };
  if (!navigator.onLine) {
    lsSet("draft", c);
    say(
      tr(
        "Network nahi hai, aapki shikayat save ho gayi hai. Network aate hi post hogi.",
        "No network. Your complaint is saved and will post when you are online.",
      ),
    );
    return;
  }
  S.own.push(c);
  lsSet("own", S.own);
  S.step = "feed";
  say(
    tr(
      "Aapki shikayat post ho gayi. Padosiyon ko dikh rahi hai.",
      "Your complaint is posted. Neighbours can now see it.",
    ),
  );
  render();
}
window.addEventListener("online", () => {
  const d = lsGet("draft", null);
  if (d) {
    S.own.push(d);
    lsSet("own", S.own);
    localStorage.removeItem("draft");
    render();
  }
});
function simulate(id) {
  const c = S.own.find((x) => x.id === id);
  if (!c) return;
  c.status = Math.min(3, c.status + 1);
  c.days += 4;
  lsSet("own", S.own);
  if (c.status === 3) {
    S.step = "fixq";
    S.fixId = id;
    say(
      tr(
        "Neta ke office ne kaha: kaam ho gaya. Kya kaam ho gaya?",
        "The office says the work is done. Was it really fixed?",
      ),
    );
  } else
    say(
      tr(
        `Aapki shikayat ab ${STATUS[c.status]} hai.`,
        `Your complaint is now ${STATUS[c.status]}.`,
      ),
    );
  render();
}
function confirmFixed(ok) {
  const c = S.own.find((x) => x.id === S.fixId);
  if (c) {
    c.confirmed = ok;
    if (!ok) c.status = 2;
    lsSet("own", S.own);
  }
  say(
    ok
      ? tr(
          "Dhanyavaad. Report card mein theek hua ginega.",
          "Thank you. It counts as fixed in the report card.",
        )
      : tr("Theek hai, hum ise dobara khol rahe hain.", "Understood, we are reopening it."),
  );
  go(ok ? "card" : "feed");
}
function stats(wid) {
  const l = all().filter(
    (c) => c.ward === wid && !(c.own && c.status === 3 && c.confirmed === undefined),
  );
  const f = l.filter((c) => c.status === 3 && c.confirmed !== false);
  const avg = f.length ? Math.round(f.reduce((a, c) => a + c.days, 0) / f.length) : 0;
  return { n: l.length, f: f.length, avg };
}
function cardSpeech() {
  const s = stats(S.ward.id);
  return tr(
    `Is ward mein ${s.n} samasyayein aayin, ${s.f} theek huin, average ${s.avg} din.`,
    `This ward had ${s.n} problems reported, ${s.f} fixed, average ${s.avg} days.`,
  );
}
function notify(msg) {
  say(msg);
  setHint(msg);
  render();
}
function replay() {
  const last = S.log[S.log.length - 1];
  if (last) say(last.t, false);
}
function go(step) {
  S.step = step;
  S.fails = 0;
  S.tapOnly = false;
  S.opts = null;
  S.catPick = false;
  if (step === "ward")
    say(
      tr(
        "Namaste! Main Meri Awaaz hoon. Bataiye, aap kahan rehte hain?",
        "Namaste! I am Meri Awaaz. Where do you live?",
      ),
    );
  if (step === "report")
    say(
      tr(
        "Apni samasya boliye. Jaise: hamari gali mein paani nahi aa raha.",
        "Tell me your problem, for example: there is no water in our street.",
      ),
    );
  if (step === "card" && S.ward) say(cardSpeech());
  if (step === "feed")
    say(tr("Yeh aapke ilake ki samasyayein hain.", "These are the problems in your area."));
  render();
}

// ---------- rendering ----------
function bubble() {
  const l = S.log[S.log.length - 1];
  return l
    ? `<div class="say">${l.t}<small><button onclick="replay()">🔊 ${tr("Dobara sunein", "Replay")}</button></small></div>`
    : "";
}
function feedCard(c) {
  const cat = CATS[c.cat];
  return `<div class="say"><span class="chip">${cat ? cat.en : "other"}</span><span class="chip ${c.status === 3 ? "f" : "s"}">${STATUS[c.status]}</span>
 <p>${c.text}</p><button onclick="same(${c.id})">🙋 ${tr("Mere saath bhi", "Same here")} (${c.same})</button>
 <button onclick="say(${JSON.stringify(c.text).replace(/"/g, "&quot;")},false)">▶ ${tr("Sunein", "Play")}</button>
 ${c.own && c.status < 3 ? `<button class="n" onclick="simulate(${c.id})">${tr("Neta ka jawab (demo)", "Simulate leader reply")}</button>` : ""}</div>`;
}
function same(id) {
  const c = all().find((x) => x.id === id);
  if (c) {
    c.same++;
    if (c.own) lsSet("own", S.own);
    render();
  }
}
function render() {
  const A = $("#app");
  let h = bubble(),
    st = S.step;
  if (S.opts)
    h += S.opts
      .map((w) => `<button class="p" onclick="chooseWard(${w.id})">${w.name}</button>`)
      .join("");
  if (S.catPick)
    h += Object.entries(CATS)
      .map(([k, c]) => `<button onclick="chooseCat('${k}')">${c.en}</button>`)
      .join("");
  if (st === "wardConfirm" || st === "confirm" || st === "fixq")
    h += `<button class="p" onclick="yn(true)">${tr("Haan", "Yes")}</button><button class="n" onclick="yn(false)">${tr("Nahi", "No")}</button>`;
  if (st === "report" && S.ward)
    h += `<div class="say"><small>${S.ward.city} · Ward ${S.ward.id} ${S.ward.name}</small>${S.ward.leaders.map((l) => `<div><span class="chip">${l[0]}</span>${l[1]} · ${l[2]}</div>`).join("")}</div>`;
  if (st === "report" || st === "feed" || st === "card" || st === "fixq")
    h += `<p><button onclick="go('feed')">${tr("Samasya suchi", "Feed")}</button><button onclick="go('report')">${tr("Nayi shikayat", "New report")}</button><button onclick="go('card')">${tr("Report card", "Report card")}</button></p>`;
  if (st === "feed" || st === "fixq")
    h += all()
      .filter((c) => !S.ward || c.ward === S.ward.id)
      .sort((a, b) => (b.own ? 1 : 0) - (a.own ? 1 : 0))
      .map(feedCard)
      .join("");
  if (st === "card" && S.ward) {
    const s = stats(S.ward.id),
      pct = s.n ? Math.round((100 * s.f) / s.n) : 0;
    h += `<div class="say"><b>Ward ${S.ward.id} ${S.ward.name}</b><p>${tr("Report hui", "Reported")}: ${s.n}</p><div class="bar"><i style="width:100%"></i></div>
  <p>${tr("Theek hui", "Fixed")}: ${s.f} (${pct}%)</p><div class="bar"><i style="width:${pct}%"></i></div><p>${tr("Average din", "Average days")}: ${s.avg}</p>
  ${S.ward.leaders.map((l) => `<div><span class="chip">${l[0]}</span>${l[1]}</div>`).join("")}<p>${tr("Upasthiti", "Attendance")}: ${S.ward.att} · ${tr("Halafnama", "Affidavit")}: ${S.ward.aff}</p>
  <small>${tr("Yeh app kisi ko vote dene ko nahi kehta.", "This app never tells you whom to vote for.")}</small></div>`;
  }
  A.innerHTML = h;
  window.scrollTo(0, 0);
}
function chooseWard(id) {
  S.cand = WARDS.find((w) => w.id === id);
  S.opts = null;
  S.step = "wardConfirm";
  say(
    tr(
      `Aap Ward ${S.cand.id}, ${S.cand.name} mein hain. Kya yeh sahi hai?`,
      `You are in Ward ${S.cand.id}, ${S.cand.name}. Is this right?`,
    ),
  );
  render();
}
function chooseCat(k) {
  S.draft.cat = k;
  S.catPick = false;
  takeReport(S.draft.text, k);
}
function yn(v) {
  handle(v ? "haan" : "nahi");
}
$("#mic").onclick = listen;
$("#typeForm").onsubmit = (e) => {
  e.preventDefault();
  const v = $("#typeBox").value;
  $("#typeBox").value = "";
  handle(v);
};
$("#lang").onclick = () => {
  S.lang = S.lang === "en" ? "hi" : "en";
  lsSet("lang", S.lang);
  render();
};
go("ward");
