// Parcours façon jeu : unités, leçons, bilans, série, XP, quêtes et grades.
state.path ??= {};
state.game ??= {};
const P = Object.assign(state.path, {
  done: {},
  gold: {},
  met: {},
  sec: 0,
  ...state.path,
});
const G = Object.assign(state.game, {
  xp: 0,
  koban: 0,
  freezes: 1,
  streak: 0,
  best: 0,
  last: "",
  goal: 20,
  sound: true,
  color: "rouge",
  colors: ["rouge"],
  days: {},
  day: {},
  ...state.game,
});
state.glog ??= {};
for (const [w, [s, kana, fr]] of Object.entries(pathExamples))
  sentences[s] ??= [kana, fr];

/* ---------- Jours, série, XP ---------- */
const shiftDay = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("sv-SE");
};
const dayGap = (a, b) =>
  Math.round((new Date(a + "T12:00") - new Date(b + "T12:00")) / 86400000);
if (!G.seeded) {
  // Reprend la série des jours déjà travaillés avant l’arrivée du parcours.
  let n = 0,
    from = state.days[today()] ? 0 : -1;
  while (state.days[shiftDay(from - n)]) n++;
  if (n) {
    G.streak = G.best = n;
    G.last = shiftDay(from);
  }
  G.seeded = true;
}
function rollover() {
  const t = today();
  if (G.day.date !== t)
    G.day = { date: t, xp: 0, lessons: 0, perfect: 0, combo: 0, words: 0, paid: [] };
  if (!G.last || !G.streak) return;
  const missed = dayGap(t, G.last) - 1;
  if (missed <= 0) return;
  if (missed <= G.freezes) {
    G.freezes -= missed;
    G.last = shiftDay(-1);
    toast("Ta série est sauvée : " + missed + " protection" + (missed > 1 ? "s utilisées" : " utilisée"));
  } else G.streak = 0;
}
const ranks = [
  [0, "新人", "しんじん", "Nouvelle recrue"],
  [150, "主任", "しゅにん", "Responsable d’équipe"],
  [400, "係長", "かかりちょう", "Chef de section"],
  [800, "課長", "かちょう", "Chef de service"],
  [1500, "部長", "ぶちょう", "Directeur de département"],
  [2800, "常務", "じょうむ", "Directeur exécutif"],
  [4500, "専務", "せんむ", "Directeur exécutif senior"],
  [7000, "社長", "しゃちょう", "Président"],
];
const rankOf = (xp) => ranks.findLastIndex((r) => xp >= r[0]);
function addXP(n) {
  rollover();
  if (n <= 0) return {};
  const before = rankOf(G.xp),
    had = G.day.xp;
  G.xp += n;
  G.day.xp += n;
  G.days[today()] = G.day.xp;
  let streak = false;
  if (G.last !== today()) {
    G.streak++;
    G.best = Math.max(G.best, G.streak);
    G.last = today();
    streak = true;
  }
  return {
    streak,
    goal: had < G.goal && G.day.xp >= G.goal,
    rank: rankOf(G.xp) > before,
  };
}
// XP des exercices libres (vocabulaire, kanjis, keigo).
function practiceXP(ok) {
  const r = addXP(ok ? 1 : 0),
    q = payQuests();
  if (r.rank) toast("Promotion : " + ranks[rankOf(G.xp)][1]);
  else if (r.goal) toast("Objectif du jour atteint !");
  else if (q.length) toast("Quête terminée : +" + q.length * 10 + " koban");
  hud();
}
const questPool = [
  ["lessons", 2, "Termine 2 séances"],
  ["perfect", 1, "Réussis une séance sans erreur"],
  ["combo", 8, "Enchaîne 8 bonnes réponses"],
  ["words", 8, "Travaille 8 mots"],
  ["xp", 40, "Gagne 40 XP"],
];
const quests = () => {
  const s = dayGap(today(), "2026-01-01");
  return [0, 1, 3].map((d) => questPool[(((s + d) % 5) + 5) % 5]);
};
function payQuests() {
  const won = quests().filter(
    ([k, n]) => G.day[k] >= n && !G.day.paid.includes(k),
  );
  for (const [k] of won) {
    G.day.paid.push(k);
    G.koban += 10;
  }
  return won;
}

/* ---------- Dessins ---------- */
const paints = {
  rouge: ["#d9482f", "#b2341f"],
  or: ["#e2a828", "#b98212"],
  vert: ["#2b8777", "#1a6458"],
  bleu: ["#4a6fb5", "#34528c"],
};
function daruma(full, mood = "", size = 96) {
  const [a, b] = paints[G.color] || paints.rouge;
  const brow = mood === "sad" ? "M31 41q8-7 15-3M69 41q-8-7-15-3" : "M29 40q8-9 18-3M71 40q-8-9-18-3";
  const mouth = mood === "sad" ? "M43 69q7-6 14 0" : mood === "happy" ? "M41 65q9 10 18 0" : "M43 67h14";
  return `<svg class="daruma ${mood}" style="width:${size}px;height:${size}px" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="30" ry="4" fill="#0f2f2b" opacity=".13"/><path fill="${a}" d="M50 5C78 5 93 27 93 53S76 94 50 94 7 79 7 53 22 5 50 5Z"/><path fill="${b}" d="M12 71q38 18 76 0-10 23-38 23T12 71Z"/><path d="M35 82q4 7 8 0m14 0q-4 7-8 0" stroke="#f6d27a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path fill="#fff4e4" d="M50 27c23-8 33 6 32 24S69 79 50 79 19 69 18 51 27 19 50 27Z"/><circle cx="37" cy="53" r="9.5" fill="#fff" stroke="#163b38" stroke-width="2.4"/><circle cx="63" cy="53" r="9.5" fill="#fff" stroke="#163b38" stroke-width="2.4"/><circle cx="37" cy="53" r="5" fill="#163b38"/>${full ? '<circle class="eye" cx="63" cy="53" r="5" fill="#163b38"/>' : ""}<path d="${brow}" stroke="#163b38" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="${mouth}" stroke="#8c2f1f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}
const pic = {
  flame: (on) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${on ? "#ec7151" : "#c3cfca"}" d="M12 1c1 5 7 7 7 14a7 7 0 0 1-14 0c0-3 1-5 3-7 0 2 1 3 2 3 1-3 0-6 2-10Z"/><path fill="${on ? "#ffd483" : "#e4eae7"}" d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5Z"/></svg>`,
  koban: `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="7.5" ry="10.5" fill="#f0b93a" stroke="#b98212" stroke-width="1.6"/><path d="M8.5 8h7M8.5 12h7M8.5 16h7" stroke="#b98212" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
  chest: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#a8611f" d="M3 11h18v9H3z"/><path fill="#c98236" d="M5 4h14l2 7H3z"/><path fill="#f0b93a" d="M10 9h4v5h-4z"/></svg>`,
  cup: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3h10v2h4v3a4 4 0 0 1-4.4 4A5 5 0 0 1 13 15v3h4v3H7v-3h4v-3a5 5 0 0 1-3.6-3A4 4 0 0 1 3 8V5h4V3Zm0 4H5v1a2 2 0 0 0 2 2V7Zm10 0v3a2 2 0 0 0 2-2V7h-2Z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
};
function hud() {
  rollover();
  const live = G.last === today();
  $("hud").innerHTML =
    `<button onclick="streakSheet()" aria-label="Série de ${G.streak} jours">${pic.flame(live)}${G.streak}</button><button onclick="shop()" aria-label="${G.koban} koban">${pic.koban}${G.koban}</button>`;
}
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = msg;
  document.body.append(el);
  setTimeout(() => el.remove(), 3200);
}
function sheet(html) {
  const d = $("sheet");
  d.innerHTML = `<div class="sheetIn"><button class="x" onclick="$('sheet').close()" aria-label="Fermer">${pic.close}</button>${html}</div>`;
  if (!d.open) d.showModal();
}
function tone(notes, type = "triangle") {
  if (!G.sound) return;
  try {
    if (!ctx || ctx.state === "closed")
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(),
        g = ctx.createGain(),
        t = ctx.currentTime + i * 0.085;
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.22);
    });
  } catch {}
}

/* ---------- Programme ---------- */
// Un élément du parcours est « w12 » (mot du lexique) ou « g3 » (formule de keigo).
const wordAt = new Map(data.map((o) => [o.a[0], "w" + o.i]));
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const items = new Map();
function item(id) {
  if (items.has(id)) return items.get(id);
  const n = +id.slice(1);
  let it;
  if (id[0] === "g") {
    const [, jpText, use, ex, note] = grammar[n];
    it = { id, jp: jpText, kana: "", fr: use, ex, note, topic: "g" };
  } else {
    const { a, t } = data[n];
    it = { id, jp: a[0], kana: a[1], fr: capital(a[2]), note: a[5] || "", trap: a[4], topic: t };
    it.ex = a[3] || pathExamples[a[0]]?.[0] || findExample(a[0], a[1]);
    if (normalize(it.jp) === normalize(it.kana)) it.kana = "";
  }
  items.set(id, it);
  return it;
}
const isKanji = (c) => !!c && /[\u4e00-\u9fff々]/.test(c);
// Cherche une phrase courte où le mot apparaît seul, avec la bonne lecture et une traduction humaine.
function findExample(w, kana) {
  let best = "",
    score = 1e9;
  for (const s in sentences) {
    const p = s.indexOf(w);
    if (p < 0 || s.length > 28) continue;
    const [read, , src] = sentences[s];
    if (src === 0 || isKanji(s[p - 1]) || isKanji(s[p + w.length])) continue;
    if (!normalize(read).includes(normalize(kana))) continue;
    const v = (src === undefined ? 0 : 15) + Math.abs(s.length - 13);
    if (v < score) [best, score] = [s, v];
  }
  return best;
}
function chunk(ids, title) {
  const out = [];
  for (let i = 0; i < ids.length; i += 12) out.push(ids.slice(i, i + 12));
  if (out.length > 1 && out.at(-1).length < 4) out.at(-2).push(...out.pop());
  return out.map((u, i) => ({ title: out.length > 1 ? title + " · " + (i + 1) : title, ids: u }));
}
const planned = new Set(curriculum.flatMap((s) => s.units.flatMap((u) => u[1].split(" "))));
const sections = [
  ...curriculum.map((s) => ({
    ...s,
    units: s.units.map(([title, words]) => ({
      title,
      ids: words.split(" ").map((w) => wordAt.get(w)).filter(Boolean),
    })),
  })),
  {
    title: "Keigo approfondi",
    seal: "敬",
    units: chunk(grammar.slice(0, 76).map((_, i) => "g" + i), "Formules et nuances"),
  },
  ...specialties.map(([title, seal, ts]) => ({
    title,
    seal,
    units: ts.flatMap((t) =>
      chunk(
        data.filter((o) => o.t === t && !planned.has(o.a[0])).map((o) => "w" + o.i),
        topics[t],
      ),
    ),
  })),
  keigoActions,
];
sections.forEach((s, i) =>
  s.units.forEach((u, j) => {
    u.key = i + "." + j;
    if (s.title === "Small talk intelligent") {
      const [start, group] = talkGroups.findLast(([start]) => start <= j * 3);
      u.title = group + " · " + (1 + j - start / 3);
    }
    const size = s === keigoActions ? 5 : 4;
    const n = Math.max(1, Math.floor(u.ids.length / size));
    u.lessons = Array.from({ length: n }, (_, x) =>
      u.ids.slice(x * size, x === n - 1 ? undefined : (x+1)*size),
    );
  }),
);
const did = (u, step) => !!P.done[u.key + "-" + step];
const unitOpen = (s, j) => j === 0 || did(s.units[j - 1], "b");
const nextLesson = (u) => u.lessons.findIndex((_, i) => !did(u, i));
const unitsDone = (s) => s.units.filter((u) => did(u, "b")).length;

/* ---------- Mémoire ---------- */
const memo = (id) =>
  (id[0] === "g" ? state.glog[id.slice(1)] : state.log[id.slice(1)]) || { level: 0, n: 0, ok: 0 };
const allIds = () => [
  ...Object.keys(state.log).map((i) => "w" + i),
  ...Object.keys(state.glog).map((i) => "g" + i),
];
const seenIds = () => allIds().filter((id) => memo(id).n);
const dueIds = () =>
  seenIds()
    .filter((id) => memo(id).next <= Date.now())
    .sort((a, b) => memo(a).next - memo(b).next);
function grade(id, clean, tested) {
  const r = memo(id),
    fresh = !r.n;
  r.n++;
  r.ok += +clean;
  if (!clean) {
    recallResult(id,false);
    r.level = 0;
    r.next = Date.now() + delays[0] * 86400000;
  } else if (fresh || r.next <= Date.now()) {
    r.level = Math.min(6, fresh && tested ? 2 : r.level + 1);
    r.next = Date.now() + delays[r.level] * 86400000;
  }
  (id[0] === "g" ? state.glog : state.log)[id.slice(1)] = r;
  if (id[0] === "g") gr[id.slice(1)] = { pass: clean };
}

/* ---------- Écran du parcours ---------- */
function home() {
  rollover();
  const s = sections[P.sec],
    d = dueIds().length,
    full = G.day.xp >= G.goal;
  const cur = s.units.findIndex((u, j) => unitOpen(s, j) && !did(u, "b"));
  show(`<div class="trail">
  <section class="todayCard"><button class="plain" onclick="goalSheet()" aria-label="Changer l’objectif du jour">${daruma(full, full ? "happy" : "", 86)}</button><div><h1>${full ? "Objectif atteint !" : "Objectif du jour"}</h1><p>${full ? "Ton daruma a retrouvé ses deux yeux." : "Encore " + (G.goal - G.day.xp) + " XP pour peindre l’œil du daruma."}</p>${meter(G.day.xp, G.goal)}</div></section>
  <div class="todayRow">${B(d ? "Réviser " + d + " mot" + (d > 1 ? "s" : "") : "M’entraîner", "review()", d ? "chunky coral" : "chunky pale")}${B("Quêtes " + G.day.paid.length + "/3", "questSheet()", "chunky pale")}</div>
  ${coachingEntry()}
  ${skillsEntry()}
  ${talkEntry()}
  <button class="sectionPick" onclick="sectionSheet()"><span class="seal" lang="ja">${s.seal}</span><span><small>Section ${P.sec + 1} · ${unitsDone(s)}/${s.units.length} unités</small><b>${s.title}</b></span><span class="chev">Changer</span></button>
  ${s.units.map((u, j) => unitHTML(s, u, j, j === cur)).join("")}
  ${cur < 0 ? `<div class="unitEnd">${daruma(true, "happy", 110)}<h2>Section terminée !</h2>${B("Choisir la suite", "sectionSheet()", "chunky")}</div>` : ""}</div>`);
  const now = document.querySelector(".stone.now");
  if (now && now.getBoundingClientRect().bottom > innerHeight - 90)
    now.scrollIntoView({ block: "center" });
}
const meter = (n, d) =>
  `<div class="meter" role="progressbar" aria-valuenow="${Math.min(n, d)}" aria-valuemax="${d}"><div style="width:${Math.min(100, (100 * n) / d)}%"></div><span>${Math.min(n, d)} / ${d}</span></div>`;
const sway = [0, 46, 74, 46, 0, -46, -74, -46];
function unitHTML(s, u, j, isCur) {
  const open = unitOpen(s, j),
    nx = nextLesson(u),
    steps = u.lessons.map((_, i) => i);
  steps.splice(Math.min(2, steps.length), 0, "c");
  steps.push("b");
  const stones = steps
    .map((st, i) => {
      const x = sway[(i + j * 5) % 8],
        done = did(u, st);
      let state = done ? "done" : "off",
        face = pic.lock,
        label = "Verrouillé",
        now = false;
      if (st === "c") {
        const ready = open && did(u, Math.min(1, u.lessons.length - 1));
        face = pic.chest;
        label = done ? "Coffre ouvert" : "Coffre";
        if (!done) state = ready ? "ready" : "off";
      } else if (st === "b") {
        face = pic.cup;
        label = "Bilan de l’unité";
        if (P.gold[u.key]) state = "gold";
        else if (!done && open && nx < 0) [state, now] = ["ready now", true];
      } else {
        label = "Leçon " + (st + 1);
        const it = item(u.lessons[st][0]);
        if (done) face = `<span lang="ja">${it.jp.match(/[\u4e00-\u9fff]/)?.[0] || it.jp[0]}</span>`;
        else if (open && st === nx) {
          [state, now] = ["ready now", true];
          face = icon(9);
        }
      }
      return `<div class="step" style="--x:${x}px">${now && isCur ? '<span class="startTag">' + (st === "b" ? "Bilan" : "Commencer") + "</span>" : ""}<button class="stone ${state} ${st === "c" ? "chest" : ""}" onclick="tapStep('${u.key}','${st}')" aria-label="${label}, unité ${j + 1}">${face}</button></div>`;
    })
    .join("");
  return `<section class="unit tone${j % 4} ${open ? "" : "shut"}"><div class="unitHead"><div><small>Unité ${j + 1}</small><h2>${u.title}</h2></div><button onclick="unitSheet('${u.key}')">${icon(1)}<span>Guide</span></button></div><div class="stones">${stones}<div class="buddy ${sway[(2 + j * 5) % 8] > 0 ? "left" : ""}">${daruma(did(u, "b"), did(u, "b") ? "happy" : "", 78)}</div></div></section>`;
}
const unitBy = (key) => {
  const [i, j] = key.split(".").map(Number);
  return [sections[i].units[j], sections[i], j];
};
function tapStep(key, st) {
  const [u, s, j] = unitBy(key),
    open = unitOpen(s, j);
  if (st === "c") {
    if (did(u, "c")) return toast("Tu as déjà ouvert ce coffre.");
    if (!open || !did(u, Math.min(1, u.lessons.length - 1)))
      return toast("Termine les leçons précédentes pour ouvrir le coffre.");
    const n = 15 + Math.floor(Math.random() * 16);
    G.koban += n;
    P.done[key + "-c"] = 1;
    save();
    tone([523, 659, 784, 1047]);
    hud();
    home();
    return sheet(`<div class="center"><div class="bigPic">${pic.chest}</div><h2>+${n} koban</h2><p>Échange-les contre des protections de série ou une nouvelle couleur de daruma.</p>${B("Super", "$('sheet').close()", "chunky full")}</div>`);
  }
  if (!open)
    return sheet(`<h2>${u.title}</h2><p>Cette unité s’ouvre après la précédente. Si tu connais déjà ces mots, passe le test pour débloquer la suite.</p>${B("Passer le test", "unitTest('" + key + "')", "chunky full")}`);
  if (st === "b") {
    if (nextLesson(u) >= 0)
      return sheet(`<h2>Bilan de l’unité</h2><p>Il s’ouvre après les leçons. Si tu connais déjà ces mots, tente-le tout de suite.</p>${B("Tenter le bilan", "unitTest('" + key + "')", "chunky full")}`);
    return unitTest(key);
  }
  st = +st;
  if (!did(u, st) && st !== nextLesson(u)) return toast("Termine d’abord la leçon précédente.");
  lesson(key, st);
}
function sectionSheet() {
  sheet(`<h2>Choisis ta section</h2><p>Commence par les trois premières, ou va droit à ta spécialité.</p><div class="secList">${sections
    .map(
      (s, i) =>
        `<button class="${i === P.sec ? "on" : ""}" onclick="P.sec=${i};save();$('sheet').close();go(0)"><span class="seal" lang="ja">${s.seal}</span><span><b>${s.title}</b>${bar(unitsDone(s), s.units.length)}</span><small>${unitsDone(s)}/${s.units.length}</small></button>`,
    )
    .join("")}</div>`);
}
function unitSheet(key) {
  const [u] = unitBy(key);
  sheet(`<h2>${u.title}</h2><div class="wordList">${u.ids
    .map((id) => {
      const it = item(id);
      return `<div><button class="say" data-quiet onclick="speak(item('${id}').jp,this)" aria-label="Écouter">${icon(10)}</button><span><b>${rb(it)}</b><small>${it.fr}</small></span>${dots(Math.min(3, memo(id).level), 3)}</div>`;
    })
    .join("")}</div>${did(u, "b") ? "" : B("Je connais déjà : passer le test", "unitTest('" + key + "')", "chunky pale full")}`);
}
function questSheet() {
  sheet(`<h2>Quêtes du jour</h2><p>10 koban par quête. Elles changent chaque jour.</p>${quests()
    .map(([k, n, t]) => `<div class="quest ${G.day.paid.includes(k) ? "ok" : ""}"><b>${t}</b>${meter(G.day[k], n)}</div>`)
    .join("")}`);
}
function goalSheet() {
  sheet(`<h2>Objectif du jour</h2><p>Au Japon, on peint un œil du daruma en se fixant un but, et le second quand il est atteint.</p><div class="secList">${[
    [10, "Tranquille", "environ 1 leçon"],
    [20, "Régulier", "environ 2 leçons"],
    [40, "Sérieux", "environ 3 leçons"],
    [60, "Intense", "environ 4 leçons"],
  ]
    .map(([n, a, b]) => `<button class="${G.goal === n ? "on" : ""}" onclick="G.goal=${n};save();$('sheet').close();go(0)"><span><b>${a} · ${n} XP</b><small>${b}</small></span></button>`)
    .join("")}</div>${B(G.sound ? "Couper les effets sonores" : "Activer les effets sonores", "G.sound=!G.sound;save();goalSheet()", "link full")}`);
}
function streakSheet() {
  const w = Array.from({ length: 7 }, (_, i) => shiftDay(i - 6));
  sheet(`<div class="center"><div class="bigPic">${pic.flame(G.streak > 0)}</div><h2>${G.streak} jour${G.streak > 1 ? "s" : ""} de série</h2>${weekDots(w)}<p>${G.last === today() ? "C’est fait pour aujourd’hui." : "Gagne au moins 1 XP aujourd’hui pour la prolonger."} Record : ${G.best}. Protections : ${G.freezes}/2.</p>${B("Obtenir une protection", "shop()", "chunky pale full")}</div>`);
}
const weekDots = (w) =>
  `<div class="week">${w.map((d) => `<div class="${G.days[d] || state.days[d] ? "on" : ""}"><small>${new Date(d + "T12:00").toLocaleDateString("fr-FR", { weekday: "narrow" })}</small>${pic.flame(!!(G.days[d] || state.days[d]))}</div>`).join("")}</div>`;
function shop() {
  const row = (title, sub, price, fn, off) =>
    `<div class="shopRow"><span><b>${title}</b><small>${sub}</small></span><button class="chunky pale" onclick="${fn}" ${off ? "disabled" : ""}>${price ? pic.koban + price : off ? "Choisi" : "Choisir"}</button></div>`;
  sheet(`<h2>Boutique</h2><p class="purse">${pic.koban}<b>${G.koban} koban</b></p>${row("Protection de série", "Couvre un jour manqué · " + G.freezes + "/2 en réserve", 50, "buyFreeze()", G.freezes >= 2 || G.koban < 50)}${Object.keys(paints)
    .map((c) => {
      const own = G.colors.includes(c);
      return row("Daruma " + c, own ? "Dans ta collection" : "Change la couleur de ton daruma", own ? 0 : 120, "paint('" + c + "')", own ? G.color === c : G.koban < 120);
    })
    .join("")}`);
}
function buyFreeze() {
  if (G.koban < 50 || G.freezes >= 2) return;
  G.koban -= 50;
  G.freezes++;
  save();
  hud();
  shop();
}
function paint(c) {
  if (!G.colors.includes(c)) {
    if (G.koban < 120) return;
    G.koban -= 120;
    G.colors.push(c);
  }
  G.color = c;
  save();
  nav();
  if (page === 0) home();
  shop();
}

/* ---------- Construction des séances ---------- */
const rb = (it) =>
  it.kana
    ? `<ruby lang="ja" class="jp">${esc(it.jp)}<rt>${it.kana}</rt></ruby>`
    : jp(esc(it.jp));
// Sens trop proches pour figurer dans la même question.
const twins = [
  "至急 早急", "締め切り 期限 納期", "企業 会社", "承認 決裁 了承 稟議 許可 認可", "要因 原因",
  "割引 値引き 値下げ", "価格 料金 費用 経費 単価", "売上 売上高 収入 収益", "返信 返答 回答",
  "利益 黒字 収益", "予測 見込み 見通し 予想", "会議 打ち合わせ", "計画 企画", "要約 要点 要旨 概要",
  "業務 作業", "調査 分析 検証", "赤字 損失", "弊社 当社 当方", "御社 貴社", "対策 対応 解決", "請求書 領収書 見積もり 見積書",
  "動向 傾向 推移", "修正 訂正 変更", "送信 送付 転送 配信", "議論 協議", "完了 完成版", "図表 図", "拡大 成長率",
].map((s) => new Set(s.split(" ")));
const roots = (s) =>
  s.toLowerCase().split(/[^a-zà-ÿœ]+/).filter((w) => w.length > 4).map((w) => w.slice(0, 6));
function clash(a, b) {
  if (a.jp === b.jp || a.fr === b.fr) return true;
  if (a.topic === "g") return a.jp.includes(b.jp) || b.jp.includes(a.jp);
  if (twins.some((g) => g.has(a.jp) && g.has(b.jp))) return true;
  const r = roots(b.fr);
  return roots(a.fr).some((w) => r.includes(w));
}
// Des leurres crédibles : même thème, kanji commun, même longueur, mots déjà vus.
function decoys(it, n = 3) {
  if (actionFormula(it.id)) return actionChoices(it.id,n);
  const near = it.topic === "g" ? grammar.slice(0, 76).map((_, i) => "g" + i) : data.map((o) => "w" + o.i);
  const pool = near
    .filter((id) => id !== it.id)
    .map((id) => {
      const g = +id.slice(1),
        text = id[0] === "g" ? grammar[g][1] : data[g].a[0],
        keigo = id[0] === "w" && data[g].t === 1;
      if (it.topic !== "g" && keigo !== (it.topic === 1)) return null;
      let v = Math.random() * 3;
      if (P.met[id]) v += 3;
      if (L?.ids.includes(id)) v += 1.5;
      if (id[0] === "w" && data[g].t === it.topic) v += 2;
      if ([...text].some((c) => isKanji(c) && it.jp.includes(c))) v += 2.5;
      if (text.length === it.jp.length) v += 1.5;
      return [v, id];
    })
    .filter(Boolean)
    .sort((a, b) => b[0] - a[0]);
  const out = [];
  for (const [, id] of pool) {
    const o = item(id);
    if (!clash(it, o) && !out.some((x) => clash(x, o))) out.push(o);
    if (out.length === n) break;
  }
  return out;
}
const moras = (s) => normalize(s).match(/.[ゃゅょぁぃぅぇぉ]?/gu) || [];
const alike = [..."かが,きぎ,くぐ,けげ,こご,さざ,しじ,すず,せぜ,そぞ,ただ,ちじ,てで,とど,はば,ひび,ふぶ,へべ,ほぼ,おう,いえ,っつ,んの,ゅょ"
  .matchAll(/([^,])([^,])/g)].flatMap(([, a, b]) => [[a, b], [b, a]]);
function lookalikes(ms, n) {
  const out = new Set();
  for (const m of shuffle(ms))
    for (const [a, b] of alike)
      if (m.includes(a) && !ms.includes(m.replace(a, b))) out.add(m.replace(a, b));
  for (const m of shuffle([..."うつんいくしょ"])) if (out.size < n && !ms.includes(m)) out.add(m);
  return shuffle([...out]).slice(0, n);
}
const canKana = (it) => it.kana && moras(it.kana).length >= 2 && moras(it.kana).length <= 8;
const canHear = (it) => !!tracks[it.jp] || it.topic !== "g";
// A blank alone cannot distinguish a polite instruction from an indirect request.
const canGap = (it) => !actionFormula(it.id) && it.ex && it.ex.includes(it.jp) && it.ex !== it.jp && sentences[it.ex];
function wordsOf(s) {
  if (!window.Intl?.Segmenter) return [];
  return [...new Intl.Segmenter("ja", { granularity: "word" }).segment(s)]
    .filter((x) => x.isWordLike)
    .map((x) => x.segment);
}
const canBuild = (it) => {
  if (!it.ex || !tracks[it.ex] || !sentences[it.ex] || it.ex.length > 24) return false;
  const n = wordsOf(it.ex).length;
  return n >= 3 && n <= 9;
};
const hardTypes = (it) => [
  "fj",
  ...(canKana(it) ? ["kana", "kana"] : []),
  ...(canGap(it) ? ["gap"] : []),
  ...(canHear(it) ? ["lis"] : []),
];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
function spread(q) {
  for (let i = 1; i < q.length; i++)
    if (q[i].id && q[i].id === q[i - 1].id) {
      const j = q.findIndex((x, k) => k > i && x.id !== q[i].id);
      if (j > 0) [q[i], q[j]] = [q[j], q[i]];
    }
  return q;
}
function lesson(key, st) {
  const [u] = unitBy(key),
    ids = u.lessons[st],
    q = [];
  // 1. Chaque mot est présenté avant la moindre question.
  ids.forEach((id, i) => {
    q.push({ t: "intro", id });
    if (i % 2 || i === ids.length - 1)
      for (const x of shuffle(ids.slice(i - (i % 2), i + 1)))
        q.push({ t: canHear(item(x)) && i > 1 ? "lis" : "jf", id: x });
  });
  // 2. Puis il faut le produire, pas seulement le reconnaître.
  const second = shuffle(
    ids.flatMap((id) => {
      const it = item(id);
      return [{ t: canKana(it) ? "kana" : "jf", id }, { t: canGap(it) && Math.random() < 0.5 ? "gap" : "fj", id }];
    }),
  );
  const old = shuffle(seenIds().filter((id) => P.met[id] && !ids.includes(id)))
    .sort((a, b) => memo(a).level - memo(b).level)
    .slice(0, 2)
    .map((id) => ({ t: exerciseFor(id), id }));
  q.push({ t: "pairs", ids: ids.slice(0, 5) }, ...spread([...second, ...old]));
  const b = shuffle(ids).find((id) => canBuild(item(id)));
  if (b) q.push({ t: "build", id: b });
  begin({ kind: "lesson", title: u.title, key, step: st, ids, q });
}
function unitTest(key) {
  const [u] = unitBy(key);
  $("sheet").open && $("sheet").close();
  begin({
    kind: "test",
    title: "Bilan · " + u.title,
    key,
    ids: u.ids,
    q: shuffle(u.ids).map((id) => ({ t: exerciseFor(id), id, bare: true })),
    lives: 3,
  });
}
function review() {
  let ids = dueIds().slice(0, 12);
  const extra = !ids.length;
  if (extra)
    ids = shuffle(seenIds()).sort((a, b) => memo(a).level - memo(b).level).slice(0, 10);
  if (!ids.length) {
    P.sec = 0;
    return toast("Commence une leçon : tes révisions apparaîtront ici.");
  }
  // Un mot croisé seulement dans un ancien quiz est présenté avant d’être demandé.
  const q = ids.flatMap((id) => [
    ...(P.met[id] ? [] : [{ t: "intro", id }]),
    { t: P.met[id] ? exerciseFor(id) : "jf", id },
  ]);
  const fresh = ids.filter((id) => !P.met[id]);
  q.push(...fresh.map((id) => ({ t: "fj", id })));
  begin({ kind: "review", title: extra ? "Entraînement" : "Révision", ids, q });
}

/* ---------- Moteur de séance ---------- */
let L = null;
function begin(cfg) {
  L = { ...cfg, total: cfg.q.length, combo: 0, best: 0, miss: new Set(), right: 0, asked: 0, start: Date.now() };
  document.body.classList.add("focus");
  draw();
}
function leave() {
  silence();
  L = null;
  document.body.classList.remove("focus");
  $("sheet").open && $("sheet").close();
  go(0);
}
function askLeave() {
  sheet(`<div class="center">${daruma(false, "sad", 96)}<h2>Tu t’arrêtes là ?</h2><p>Les XP de cette séance seront perdus.</p>${B("Continuer", "$('sheet').close()", "chunky full")}${B("Quitter la séance", "leave()", "link full")}</div>`);
}
function frame(body, foot) {
  const p = (100 * (L.total - L.q.length)) / L.total;
  show(`<div class="play"><div class="playTop"><button class="x" onclick="askLeave()" aria-label="Quitter">${pic.close}</button><div class="meter"><div style="width:${p}%"></div></div>${L.lives !== undefined ? `<span class="lives" aria-label="${L.lives} erreurs encore permises">${"●".repeat(L.lives)}<i>${"●".repeat(3 - L.lives)}</i></span>` : L.combo >= 3 ? `<span class="combo">${L.combo} d’affilée</span>` : ""}</div><div class="playBody">${body}</div><div class="playFoot" id="foot">${foot}</div></div>`);
}
const sayBtn = (big) =>
  `<button class="say ${big ? "big" : ""}" id="say" data-quiet onclick="speak(L.voice,this)" aria-label="Écouter">${icon(10)}</button>`;
const autoSay = () => $("say") && speak(L.voice, $("say"));
const unsure = B("Je ne sais pas", "judge(false)", "link");
function draw() {
  const q = L.q[0];
  if (!q) return finish();
  L.locked = false;
  if (q.t === "pairs") return drawPairs(q);
  const it = item(q.id);
  L.voice = it.jp;
  L.answer = null;
  if (q.t === "intro") return drawIntro(it);
  if (q.t === "write") return writePrompt(it);
  if (q.t === "kana" || q.t === "build") return drawTiles(q, it);
  // La première fois, la lecture accompagne le mot. Elle disparaît ensuite.
  const help = !q.bare && memo(it.id).level < 2;
  const word = (x) => (help ? rb(x) : jp(esc(x.jp)));
  const toFr = q.t === "jf" || q.t === "lis";
  const trap = it.trap && !toFr ? [{ jp: it.trap, kana: "" }] : [];
  const opts = shuffle([it, ...trap, ...decoys(it, 3 - trap.length)]);
  L.answer = opts.indexOf(it);
  L.choices = opts;
  const ask = {
    jf: ["Que veut dire…", `<div class="asked">${word(it)}${sayBtn()}</div>`],
    lis: ["Qu’est-ce que tu entends ?", `<div class="asked">${sayBtn(true)}</div>`],
    fj: ["Comment dit-on…", `<div class="asked fr">${it.fr}</div>`],
    gap: [
      "Complète la phrase",
      canGap(it)
        ? `<div class="gapLine jp" lang="ja">${esc(it.ex).replace(esc(it.jp), '<span class="hole"></span>')}</div><p class="gapFr">${esc(sentences[it.ex][1])}</p>`
        : "",
    ],
  }[q.t];
  frame(
    `<h1>${ask[0]}</h1>${ask[1]}<div class="opts ${toFr ? "" : "jpOpts"}">${opts.map((o, i) => `<button onclick="judge(${i}===L.answer,this)">${toFr ? o.fr : word(o)}</button>`).join("")}</div>`,
    unsure + (q.t === "lis" ? B("Je ne peux pas écouter", "L.q[0].t='jf';draw()", "link") : ""),
  );
  if (toFr) autoSay();
}
function drawIntro(it) {
  P.met[it.id] = 1;
  const parts =
    it.topic === "g"
      ? ""
      : [...new Set(it.jp)]
          .filter((c) => kmap.has(c))
          .map((c) => `<div><b lang="ja" class="jp">${c}</b><small>${esc(kanjis[kmap.get(c)][1].split(",").slice(0, 2).join(","))}</small></div>`)
          .join("");
  frame(
    `<div class="tag">${it.topic === "g" ? "Nouvelle formule" : "Nouveau mot"}</div><div class="newWord"><div class="asked">${rb(it)}${sayBtn()}</div><div class="meaning">${it.fr}</div></div>${parts ? `<div class="parts">${parts}</div>` : ""}${it.ex ? `<div class="exBox"><div class="tag">En phrase</div>${fullSentence(it.ex)}<button class="mini" onclick="speak(item('${it.id}').ex,this)">${icon(10)}Écouter la phrase</button></div>` : ""}${it.note ? `<p class="note">${it.note}</p>` : ""}`,
    B("J’ai compris", "L.q.shift();draw()", "chunky full"),
  );
  autoSay();
}
function drawTiles(q, it) {
  const kana = q.t === "kana",
    want = kana ? moras(it.kana) : wordsOf(it.ex);
  L.voice = kana ? it.jp : it.ex;
  L.want = want.join("");
  const others = kana
    ? lookalikes(want, 3)
    : [...new Set(shuffle(L.ids).map((id) => item(id).jp))].filter((w) => !it.ex.includes(w)).slice(0, 2);
  L.tiles = shuffle([...want, ...others]);
  L.put = [];
  frame(
    kana
      ? `<h1>Écris la lecture</h1><div class="asked">${jp(esc(it.jp))}</div><p class="gapFr">${it.fr}</p><div class="line" id="line"></div><div class="tiles" id="tiles"></div>`
      : `<h1>Reconstitue ce que tu entends</h1><div class="asked">${sayBtn(true)}</div><p class="gapFr">${esc(sentences[it.ex][1])}</p><div class="line" id="line"></div><div class="tiles words" id="tiles"></div>`,
    unsure + `<button class="chunky" id="check" onclick="judge(L.put.map(i=>L.tiles[i]).join('')===L.want)" disabled>Vérifier</button>`,
  );
  drawPut();
  if (!kana) autoSay();
}
function drawPut() {
  $("line").innerHTML = L.put.map((i, p) => `<button lang="ja" onclick="L.locked||(L.put.splice(${p},1),drawPut())">${esc(L.tiles[i])}</button>`).join("");
  $("tiles").innerHTML = L.tiles.map((t, i) => `<button lang="ja" onclick="L.locked||(L.put.push(${i}),drawPut())" ${L.put.includes(i) ? "disabled" : ""}>${esc(t)}</button>`).join("");
  $("check").disabled = !L.put.length;
}
function drawPairs(q) {
  L.pair = { sel: null, left: q.ids.length, bad: false };
  const col = (side) =>
    shuffle(q.ids).map((id) => `<button class="${actionFormula(id) ? "formulaPair" : ""}" data-id="${id}" data-side="${side}" onclick="tapPair(this)">${side === "jp" ? rb(item(id)) : actionFormula(id) ? grammar[+id.slice(1)][0] : item(id).fr}</button>`).join("");
  frame(`<h1>Relie les paires</h1><div class="pairs"><div>${col("jp")}</div><div>${col("fr")}</div></div>`, "");
}
function tapPair(b) {
  const s = L.pair.sel;
  if (!s || s.dataset.side === b.dataset.side) {
    s?.classList.remove("sel");
    L.pair.sel = b;
    b.classList.add("sel");
    if (b.dataset.side === "jp") {
      b.dataset.quiet = "";
      speak(item(b.dataset.id).jp, b);
    }
    return;
  }
  s.classList.remove("sel");
  L.pair.sel = null;
  if (s.dataset.id === b.dataset.id) {
    for (const x of [s, b]) {
      x.classList.add("ok");
      x.disabled = true;
    }
    tone([660, 880]);
    if (!--L.pair.left) judge(!L.pair.bad);
  } else {
    L.pair.bad = true;
    L.miss.add(s.dataset.id).add(b.dataset.id);
    tone([220], "sawtooth");
    for (const x of [s, b]) {
      x.classList.add("no");
      setTimeout(() => x.classList.remove("no"), 450);
    }
  }
}
function judge(ok, btn) {
  if (L.locked) return;
  L.locked = true;
  const q = L.q[0],
    pairs = q.t === "pairs";
  L.asked++;
  document.querySelectorAll(".opts button").forEach((b, i) => {
    b.disabled = true;
    if (i === L.answer) b.classList.add("ok");
  });
  if (btn && !ok) btn.classList.add("no");
  if (ok) {
    L.right++;
    L.combo++;
    L.best = Math.max(L.best, L.combo);
    tone(L.combo % 5 ? [659, 988] : [659, 784, 988, 1319]);
  } else {
    L.combo = 0;
    if (!pairs) L.miss.add(q.id);
    if (L.lives !== undefined) L.lives--;
    tone([240, 180], "sawtooth");
    navigator.vibrate?.(60);
  }
  const it = pairs ? null : item(q.id),
    pickable = ok && ["jf", "fj", "lis", "gap"].includes(q.t);
  const title = ok
    ? L.combo && L.combo % 5 === 0
      ? L.combo + " d’affilée !"
      : pick(["Exact !", "Bien vu !", "Parfait !", "すごい！"])
    : pairs
      ? "Paires terminées, avec une hésitation"
      : L.lives === undefined
        ? "Pas encore. Ce mot revient dans la séance."
        : "Pas encore";
  const contrast = !ok && btn && it && actionFormula(it.id)
    ? L.choices[Array.from(document.querySelectorAll(".opts button")).indexOf(btn)]
    : null;
  const feedback = contrast
    ? `<p>Ton choix · ${grammar[+contrast.id.slice(1)][0]}<br>Intention attendue · ${grammar[+it.id.slice(1)][0]}</p>`
    : "";
  const told = pairs
    ? ""
    : q.t === "build"
      ? fullSentence(it.ex)
      : `<div class="told">${rb(it)}<span>${it.fr}</span></div>${q.t === "gap" ? fullSentence(it.ex) : ""}`;
  $("foot").className = "playFoot " + (ok ? "yes" : "nope");
  $("foot").innerHTML = `<div aria-live="polite"><b class="verdict">${title}</b>${told}${feedback}</div>${B("Continuer", "advance(" + ok + ")", "chunky full " + (ok ? "" : "coral"))}${pickable ? B("J’ai deviné, repose-moi la question", "guess()", "link full") : ""}`;
  if (it && q.t !== "jf" && q.t !== "lis" && q.t !== "build" && $("foot")) {
    const v = document.createElement("button");
    v.hidden = true;
    v.dataset.quiet = "";
    $("foot").append(v);
    speak(it.jp, v);
  }
  $("foot").querySelector(".chunky").focus({ preventScroll: true });
}
// Une bonne réponse trouvée par élimination compte comme un mot à revoir.
function guess() {
  L.right--;
  L.combo = Math.max(0, L.combo - 1);
  L.miss.add(L.q[0].id);
  if (L.lives !== undefined) L.lives--;
  advance(false);
}
function advance(ok) {
  const q = L.q.shift();
  if (q.t === "write") {
    if (!ok) recallResult(q.id,false);
    else if (!q.assisted && !L.miss.has(q.id)) (L.produced ??= new Set()).add(q.id);
  }
  if (!ok && L.lives === undefined && q.t !== "pairs")
    L.q.push({ ...q, t: ["lis","write"].includes(q.t) ? "jf" : q.t });
  if (L.lives < 0) return failTest();
  draw();
}
function failTest() {
  tone([330, 262, 196]);
  for (const id of L.miss) if (P.met[id]) grade(id, false);
  save();
  $("app").innerHTML = `<div class="play endPlay">${daruma(false, "sad", 150)}<h1>Tombé sept fois, relevé huit</h1><p lang="ja" class="jp proverb">七転び八起き</p><p>Trop d’erreurs pour valider ce bilan. Voici ce qui a coincé :</p><div class="wordList">${[...L.miss].map((id) => `<div><span><b>${rb(item(id))}</b><small>${item(id).fr}</small></span></div>`).join("")}</div>${B("Réessayer", "unitTest(L.key)", "chunky full")}${B("Retour au parcours", "leave()", "link full")}</div>`;
}
let screens = [];
function finish() {
  const clean = !L.miss.size,
    test = L.kind === "test",
    firstTime = L.kind !== "lesson" || !P.done[L.key + "-" + L.step];
  for (const id of L.ids) {
    if (test) P.met[id] = 1;
    grade(id, !L.miss.has(id), test);
  }
  for (const id of L.produced || []) {
    if (L.miss.has(id)) continue;
    if (!L.ids.includes(id)) grade(id,true,false);
    recallResult(id,true);
  }
  // Une erreur sur un mot de rappel doit aussi déclencher une révision.
  if (L.kind === "lesson")
    for (const id of L.miss) if (!L.ids.includes(id)) grade(id, false);
  const xp = (test ? 20 : firstTime ? 10 : 5) + (clean ? 5 : 0) + (L.best >= 5 ? 3 : 0);
  if (L.kind === "lesson") P.done[L.key + "-" + L.step] = 1;
  if (test) {
    const [u] = unitBy(L.key);
    u.lessons.forEach((_, i) => (P.done[L.key + "-" + i] = 1));
    P.done[L.key + "-b"] = 1;
    if (clean) P.gold[L.key] = 1;
  }
  const r = addXP(xp);
  G.day.lessons++;
  G.day.perfect += +clean;
  G.day.combo = Math.max(G.day.combo, L.best);
  G.day.words += L.ids.length;
  state.days[today()] = (state.days[today()] || 0) + L.asked;
  const won = payQuests();
  save();
  hud();
  tone([523, 659, 784, 1047, 1319]);
  const sec = Math.round((Date.now() - L.start) / 1000),
    retry = [...L.miss];
  screens = [
    `${daruma(true, "happy", 150)}<h1>${test ? (clean ? "Unité en or !" : "Unité validée !") : clean ? "Sans aucune erreur !" : "Séance terminée !"}</h1><div class="score"><div><small>XP</small><b>+${xp}</b></div><div><small>Précision</small><b>${Math.round((100 * L.right) / Math.max(1, L.asked))} %</b></div><div><small>Durée</small><b>${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}</b></div></div>${retry.length ? `<p>Ces mots reviendront vite en révision :</p><div class="wordList">${retry.map((id) => `<div><span><b>${rb(item(id))}</b><small>${item(id).fr}</small></span></div>`).join("")}</div>` : test ? "<p>L’unité suivante est ouverte.</p>" : "<p>Prochaine révision de ces mots : demain, puis de plus en plus espacée.</p>"}`,
  ];
  if (r.streak)
    screens.push(`<div class="bigPic pop">${pic.flame(true)}</div><h1>${G.streak} jour${G.streak > 1 ? "s" : ""} de série</h1>${weekDots(Array.from({ length: 7 }, (_, i) => shiftDay(i - 6)))}<p>Reviens demain pour la prolonger.</p>`);
  if (r.goal)
    screens.push(`<div class="paintEye">${daruma(true, "happy", 170)}</div><h1>Objectif du jour atteint</h1><p>Tu viens de peindre le second œil du daruma.</p>`);
  if (won.length)
    screens.push(`<div class="bigPic pop">${pic.koban}</div><h1>+${won.length * 10} koban</h1>${won.map((w) => `<div class="quest ok"><b>${w[2]}</b>${meter(1, 1).replace(/<span>.*?<\/span>/, "")}</div>`).join("")}`);
  if (r.rank) {
    const [, a, b, c] = ranks[rankOf(G.xp)];
    screens.push(`<div class="tag">Promotion</div><div class="rankSeal pop" lang="ja">${a}</div><h1>${c}</h1><p>${b} · Tu changes de grade dans l’entreprise.</p>`);
  }
  if (L.kind === "lesson") {
    const scene = talks.findIndex(t => wordAt.get(t.lines[0][0]) === L.ids[0]);
    if (scene < 0 && lessonReadings(L.ids).length)
      screens.push(`<div class="tag">Kanjis de la leçon</div><h2>À toi de lire</h2><p>Retrouve ces caractères dans de nouvelles phrases.</p>${B("Travailler les lectures", "readAfterLesson()", "chunky pale full")}`);
    if (scene >= 0)
      screens.push(`<div class="tag">À toi de parler</div><h2>${talks[scene].title}</h2><p>${talks[scene].cue}</p>${B("Essayer la conversation", "leave();talkScene("+scene+")", "chunky pale full")}`);
  }
  nextScreen();
}
function nextScreen() {
  const s = screens.shift();
  if (!s) return leave();
  $("app").innerHTML = `<div class="play endPlay">${s}<div class="endFoot">${B("Continuer", "nextScreen()", "chunky full")}</div></div>`;
  window.scrollTo(0, 0);
}
document.addEventListener("keydown", (e) => {
  if (!L || $("sheet").open || !/^[1-4]$/.test(e.key)) return;
  document.querySelectorAll(".opts button")[e.key - 1]?.click();
});

/* ---------- Progression ---------- */
function gameStats() {
  const i = rankOf(G.xp),
    [from, a, b, c] = ranks[i],
    nx = ranks[i + 1],
    w = Array.from({ length: 7 }, (_, d) => shiftDay(d - 6)),
    top = Math.max(G.goal, ...w.map((d) => G.days[d] || 0));
  return `${masteryPanel()}<div class="gameStats"><section class="box rankBox"><div class="rankSeal" lang="ja">${a}</div><div><h2>${c}</h2><p>${b} · ${G.xp} XP au total</p>${nx ? meter(G.xp - from, nx[0] - from) + `<small>Prochain grade : ${nx[1]}, ${nx[3].toLowerCase()}</small>` : "<small>Tu es au sommet.</small>"}</div></section><section class="box"><h3>XP des 7 derniers jours</h3><div class="weekBars">${w.map((d) => `<div><b>${G.days[d] || ""}</b><i style="height:${(80 * (G.days[d] || 0)) / top}px"></i><small>${new Date(d + "T12:00").toLocaleDateString("fr-FR", { weekday: "short" }).slice(0, 3)}</small></div>`).join("")}</div><p>${G.streak} jour${G.streak > 1 ? "s" : ""} de série · record ${G.best} · ${seenIds().length} mots et formules travaillés</p></section></div>`;
}
go(0);
save();
