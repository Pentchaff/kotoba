const paths = [
  "M3 10L12 3l9 7v11h-7v-7h-4v7H3z",
  "M4 4h16v16H4z M8 8h8m-8 4h8m-8 4h4",
  "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  "M4 20V10m8 10V4m8 16v-7",
  "M4 5h16v12H9l-5 4z M8 9h8m-8 4h5",
  "M3 20V5m0 15h18M6 15l5-6 4 3 6-8",
  "M12 21V10m-3 11 3-9 3 9M8 6q-4 4 0 8m8-8q4 4 0 8M5 3q-7 7 0 14M19 3q7 7 0 14M11 10h2",
  "M3 5h18v14H3z M10 9v6l5-3z",
  "M3 9l9-6 9 6z M5 12v6m7-6v6m7-6v6M2 21h20",
  "M5 4l15 8-15 8Z",
  "M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8m3-11q7 7 0 14",
  "M4 5h16v15H4zM8 3v5m8-5v5M4 11h16",
];
const icon = (n) =>
  '<svg viewBox="0 0 24 24" fill="' +
  (n === 9 ? "currentColor" : "none") +
  '" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[n] +
  '"/></svg>';
const $ = (id) => document.getElementById(id),
  B = (txt, fn, c = "") =>
    `<button class="${c}" onclick="${fn}">${txt}</button>`,
  bar = (n, d) =>
    `<div class="bar"><div style="width:${(100 * n) / d}%"></div></div>`,
  jp = (s) => '<span lang="ja" class="jp">' + s + "</span>";
let state = { log: {}, marks: [], days: {}, cases: [] },
  page = 0,
  topic = -1,
  mode = 0,
  queue = [],
  k = 0,
  wrong = [],
  filter = -1,
  locked = false,
  only = false;
try {
  Object.assign(state, JSON.parse(localStorage.kotoba || "{}"));
} catch {}
function save() {
  try {
    localStorage.kotoba = JSON.stringify(state);
  } catch {
    alert("Sauvegarde locale indisponible.");
  }
}
const delays = [1 / 144, 1, 3, 7, 14, 30, 60]; // jours avant la prochaine révision
const today = () => new Date().toLocaleDateString("sv-SE"),
  record = (i) => state.log[i] || { level: 0, n: 0, ok: 0 },
  due = (o) => record(o.i).next <= Date.now(),
  pool = (t) => data.filter((o) => t < 0 || o.t === t),
  count = (a) => a.filter((o) => record(o.i).level >= 3).length;
const colors = [
  "#e0efea;color:#1d695a",
  "#ffe7de;color:#c4563c",
  "#e4eafa;color:#465e99",
  "#eee7f7;color:#72549b",
  "#f9edcf;color:#926721",
  "#deeff5;color:#287089",
];
const cases = [
  [
    "Réunion de lancement",
    "Le client te donne 30 minutes. Annonce que tu veux valider le périmètre et les hypothèses du projet.",
    "本日はお時間をいただき、ありがとうございます。まず、今回の調査範囲と前提条件を確認させていただけますか。",
    "Remercie le client, puis demande son accord pour valider le périmètre (調査範囲).",
  ],
  [
    "Due diligence fibre",
    "Le taux de résiliation mensuel passe de 1,2 % à 1,5 %. Présente la variation et demande au client le détail par région.",
    "月次解約率は１．２％から１．５％へ、０．３ポイント上昇しました。地域別の内訳をご共有いただけますか。",
    "Exprime la différence en points (ポイント). 内訳 désigne la ventilation.",
  ],
  [
    "Comité d’investissement",
    "Le marché croît mais le coût de raccordement risque de peser sur la rentabilité. Propose une analyse de sensibilité.",
    "市場は拡大していますが、接続費用が採算性に影響する可能性があります。費用を変えて感度分析を行うことを提案します。",
    "可能性があります nuance le risque. Précise la variable testée.",
  ],
  [
    "Visite de data center",
    "Demande au directeur si la capacité électrique suffit pour une extension de 20 MW.",
    "２０メガワットの増設に必要な受電容量は確保できていますか。",
    "確保できていますか vérifie si la capacité est déjà sécurisée.",
  ],
  [
    "Relance par e-mail",
    "Tu attends le plan d’affaires. Demande poliment un envoi avant vendredi soir en rappelant le livrable.",
    "お忙しいところ恐れ入りますが、金曜日中に事業計画書をお送りいただけますと幸いです。",
    "金曜日中に signifie dans la journée de vendredi. 幸いです adoucit la demande.",
  ],
  [
    "Revue de direction",
    "Les abonnés augmentent de 8 % mais le revenu par abonné recule de 3 %. Résume ces tendances opposées.",
    "加入者数は８％増加した一方で、契約者当たり平均収入は３％減少しました。",
    "一方で permet de mettre en regard les deux indicateurs.",
  ],
  [
    "Négociation du délai",
    "Refuse une livraison aujourd’hui et propose demain matin à la place.",
    "申し訳ございませんが、本日中の提出はいたしかねます。明日の午前中でもよろしいでしょうか。",
    "Associe le refus いたしかねます à une alternative précise.",
  ],
  [
    "Stratégie médias",
    "La rétention des abonnés baisse. Recommande de comparer les cohortes par mois d’inscription.",
    "継続率が低下しています。登録月別に利用者を分けて、継続率を比較してはいかがでしょうか。",
    "〜てはいかがでしょうか présente une recommandation ouverte à la discussion.",
  ],
];
function nav(p = page) {
  page = p;
  $("tabs").innerHTML = ["Parcours", "S’entraîner", "Lexique", "Progression"]
    .map((x, i) => B(icon(i) + x, "go(" + i + ")", i === p ? "on" : ""))
    .join("");
  hud();
}
function show(html) {
  $("app").innerHTML = html;
  window.scrollTo(0, 0);
}
function go(p) {
  nav(p);
  [home, setup, library, stats][p]();
}
function cards(onlyWords = false) {
  return (
    '<div class="grid">' +
    topics
      .map((t, i) => {
        if (i === 1 && onlyWords) return "";
        let a = pool(i),
          n = count(a);
        return B(
          `<div class="flex"><div class="tile" style="background:${colors[i]}">${i === 0 ? "漢" : icon(3 + (i % 6))}</div><div><h3>${t}</h3><small>${n} / ${a.length} fiches maîtrisées</small></div></div>${bar(n, a.length)}`,
          "choose(" + i + ")",
          "box card",
        );
      })
      .join("") +
    "</div>"
  );
}
function caseList() {
  return (
    '<div class="grid">' +
    cases
      .map(([a], i) =>
        B(
          icon(4) + a + (state.cases.includes(i) ? " ✓" : ""),
          "scenario(" + i + ")",
          "box",
        ),
      )
      .join("") +
    "</div>"
  );
}
function scenario(i) {
  nav(1);
  let [title, q, answer, note] = cases[i];
  show(
    `<div class="study">${B("Fermer", "go(1)", "link")}<div class="box"><div class="tag">Expression libre · Autoévaluation</div><h2>${title}</h2><p>${q}</p><textarea placeholder="Ta réponse en japonais, à l’écrit ou à voix haute…" lang="ja"></textarea>${B("Voir une proposition", "this.remove();$('model').hidden=false", "primary")}<div id="model" hidden>${fullSentence(answer)}${B(icon(10) + "Écouter", "speak(cases[" + i + "][2],this)")}<p>${note}</p>${B("Terminer", "finishCase(" + i + ")", "primary")}</div></div></div>`,
  );
}
function finishCase(i) {
  if (!state.cases.includes(i)) state.cases.push(i);
  save();
  go(1);
}
function choose(i) {
  topic = i;
  mode = i === 1 ? 3 : 0;
  go(1);
  document.querySelector("select").scrollIntoView({ block: "center" });
}
const modes = [
  "Mix adaptatif",
  "Lecture en kana",
  "Sens en français",
  "Expression en japonais",
];
function setup() {
  let a =
    topic === -2
      ? data.filter((o) => state.marks.includes(o.i))
      : topic === -3
        ? data.filter(due)
        : pool(topic);
  show(
    `<h1>Entraînement</h1>${portals()}<h2>Vocabulaire</h2><div class="box foot"><div class="flex wrap"><select aria-label="Thème" onchange="topic=+this.value;setup()">${["À revoir", "Favoris", "Tous les thèmes", ...topics].map((t, i) => '<option value="' + (i - 3) + '" ' + (i - 3 === topic ? "selected" : "") + ">" + t + "</option>").join("")}</select><select aria-label="Exercice" onchange="mode=+this.value;setup()">${modes.map((t, i) => '<option value="' + i + '" ' + (i === mode ? "selected" : "") + ">" + t + "</option>").join("")}</select></div><p>${["Les révisions échues passent en premier. Alterne lecture, compréhension et expression.", "Saisis la lecture en hiragana ou katakana avec ton clavier japonais.", "Choisis la traduction du terme japonais.", "Retrouve la formule japonaise qui correspond à la situation."][mode]}</p>${a.length ? B("Commencer · " + Math.min(a.length, 10) + " question" + (a.length > 1 ? "s" : ""), "start(topic,mode)", "primary") : "Aucune fiche pour cette sélection."}</div><h2>Mises en situation</h2>${caseList()}`,
  );
}
function shuffle(a) {
  let b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
function start(t, m, amount = 10) {
  nav(1);
  k = 0;
  wrong = [];
  let a =
    t === -4
      ? words
      : t === -2
        ? data.filter((o) => state.marks.includes(o.i))
        : t === -3
          ? data.filter(due)
          : pool(t);
  queue = shuffle(a)
    .sort((x, y) => rank(x) - rank(y))
    .slice(0, amount)
    .map((o, i) => ({ ...o, m: m || (o.t === 1 ? 3 : [2, 3, 1][i % 3]) }));
  question();
}
function rank(o) {
  let r = record(o.i);
  return due(o) ? r.next / 1e13 : r.n ? 3 + r.level : 1;
}
function star(i) {
  return B(state.marks.includes(i) ? "★" : "☆", "mark(" + i + ",this)", "star");
}
function mark(i, b) {
  let a = state.marks;
  state.marks = a.includes(i) ? a.filter((j) => j !== i) : a.concat(i);
  save();
  b.innerText = state.marks.includes(i) ? "★" : "☆";
  if (page === 2 && only) list();
}
function question() {
  locked = false;
  let { i, t, m, a } = queue[k];
  if (!P.met["w" + i]) return discover(i);
  let idx = m === 2 ? 2 : 0;
  let opts = shuffle([
    a[idx],
    ...(m === 3 && a[4]
      ? [a[4]]
      : shuffle(pool(t).filter((o) => o.i !== i))
          .slice(0, 3)
          .map((o) => o.a[idx])),
  ]);
  show(
    `<div class="study"><div class="row"><b>${topics[t]} · ${k + 1} / ${queue.length}</b>${B("Quitter", "go(1)", "link")}</div>${bar(k, queue.length)}<div class="box"><div class="row"><div class="tag">${modes[m]}</div>${star(i)}</div><div class="question">${m === 3 ? a[2] : jp(a[0])}</div><div class="answers" id="answers">${m === 1 ? `<form onsubmit="event.preventDefault();answer($('kana').value)"><input class="full" id="kana" lang="ja" placeholder="ひらがな" autocomplete="off"><p></p><button class="primary full">Vérifier</button></form>${B("Je ne sais pas", "answer(null)", "link")}` : opts.map((x) => B(x, "answer(this.textContent,this)", m === 3 ? "jp" : "")).join("")}</div><div id="feedback" aria-live="polite"></div></div></div>`,
  );
}
// Un mot jamais présenté est montré avant d’être demandé.
function discover(i) {
  let { a } = data[i],
    ex = item("w" + i).ex;
  show(
    `<div class="study"><div class="row"><b>Nouveau mot · ${k + 1} / ${queue.length}</b>${B("Quitter", "go(1)", "link")}</div>${bar(k, queue.length)}<div class="box"><div class="question">${rb(item("w" + i))}<p>${capital(a[2])}</p></div>${ex ? fullSentence(ex) : ""}${related(a[0])}<div class="row">${B(icon(10) + "Écouter", "speak(queue[k].a[0],this)")}${B("Interroge-moi", "P.met['w" + i + "']=1;question()", "primary")}</div></div></div>`,
  );
}
function guessed(b) {
  let r = record(queue[k].i);
  recallResult("w"+queue[k].i,false);
  r.ok--;
  r.level = 0;
  r.next = Date.now() + delays[0] * 86400000;
  wrong.push(queue[k]);
  save();
  b.replaceWith("C’est noté, ce mot reviendra dans 10 minutes.");
}
const normalize = (s) =>
  s
    .normalize("NFKC")
    .replace(/\s/g, "")
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
function answer(v, b) {
  if (locked) return;
  locked = true;
  let { a, i, m } = queue[k],
    correct = a[m === 2 ? 2 : m === 1 ? 1 : 0],
    ok =
      v !== null &&
      [
        correct,
        ...(m === 1
          ? {
              早急: ["さっきゅう"],
              昨日: ["さくじつ"],
              既存事業: ["きぞんじぎょう"],
              既存顧客: ["きぞんこきゃく"],
              広告主: ["こうこくしゅ"],
              出所: ["でどころ"],
              市場: ["いちば"],
              人日: ["じんじつ"],
            }[a[0]] || []
          : []),
      ].some((x) => normalize(v) === normalize(x));
  if (!ok) {
    recallResult("w"+i,false);
    wrong.push(queue[k]);
  }
  let r = record(i);
  r.n++;
  r.ok += +ok;
  r.level = ok ? Math.min(6, r.level + 1) : 0;
  r.next = Date.now() + delays[r.level] * 86400000;
  state.log[i] = r;
  state.days[today()] = (state.days[today()] || 0) + 1;
  practiceXP(ok);
  save();
  document.querySelectorAll("#answers button,#answers input").forEach((el) => {
    el.disabled = true;
    if (el.textContent === correct) el.classList.add("good");
  });
  if (b && !ok) b.classList.add("bad");
  $("feedback").innerHTML =
    `<div class="notice ${ok ? "good" : "bad"}"><b>${ok ? "Bonne réponse !" : "À revoir"}</b><div>${jp(a[0])} · ${a[1]}</div>${a[2]}<hr style="border:0;border-top:1px solid #0002">${a[3] ? fullSentence(a[3]) : related(a[0])}${a[5] ? "<p>" + a[5] + "</p>" : ""}</div><div class="row">${B(icon(10) + "Écouter", "speak(queue[k].a[3]||queue[k].a[0],this)")}${B(k === queue.length - 1 ? "Voir le bilan" : "Continuer", "next()", "primary")}</div>${ok && m !== 1 ? B("J’ai deviné, à revoir", "guessed(this)", "link") : ""}`;
  $("feedback").scrollIntoView({ block: "nearest" });
}
function next() {
  if (++k < queue.length) return question();
  show(
    `<div class="study box"><div class="tag">Bilan de séance</div><h2 class="big">${k - wrong.length} / ${k}</h2><p>${wrong.length ? "Les erreurs reviennent dans 10 minutes. Tu peux aussi les reprendre maintenant." : "Excellent travail ! Les prochaines révisions sont planifiées."}</p>${wrong.map(({ a }) => "<p>" + jp(a[0]) + " · " + a[1] + " · " + a[2] + "</p>").join("")}<div class="flex wrap">${wrong.length ? B("Reprendre mes erreurs", "queue=wrong;wrong=[];k=0;question()", "primary") : ""}${B("Accueil", "go(0)")}</div></div>`,
  );
}

function library() {
  show(
    `<h1>Lexique</h1>${portals()}<h2>Mots et expressions</h2><div class="flex wrap foot"><input type="search" id="search" placeholder="Rechercher en français, kanji ou kana" oninput="list()"><select aria-label="Thème" onchange="filter=+this.value;list()">${["Tous les thèmes", ...topics].map((t, i) => '<option value="' + (i - 1) + '" ' + (filter === i - 1 ? "selected" : "") + ">" + t + "</option>").join("")}</select>${B("★ Favoris", "only=!only;this.classList.toggle('active');list()", only ? "active" : "")}</div><div id="list"></div>`,
  );
  list();
}
let resultsLimit = 30;
function list(limit = 30) {
  resultsLimit = limit;
  let f = (s) =>
      normalize(s.toLowerCase())
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""),
    a = pool(filter).filter(
      (o) =>
        (!only || state.marks.includes(o.i)) &&
        f(o.a.slice(0, 4).join(" ")).includes(f($("search").value)),
    );
  $("list").innerHTML =
    "<p>" +
    a.length +
    " résultat(s)</p>" +
    a
      .slice(0, limit)
      .map(
        ({ a, i, t }) =>
          `<details class="box"><summary>${jp(a[0])}<span>${a[2]}</span></summary><p>${a[1]} · ${topics[t]}</p>${a[3] ? fullSentence(a[3]) : related(a[0])}<p>${a[5] || ""}</p><div class="flex">${star(i)}${B(icon(10) + "Écouter", "speak(data[" + i + "].a[3]||data[" + i + "].a[0],this)")}</div></details>`,
      )
      .join("") +
    (a.length > limit
      ? B("Afficher plus", "list(resultsLimit+30)", "full foot")
      : "");
}
function stats() {
  let a = Object.values(state.log),
    n = a.reduce((x, r) => x + r.n, 0),
    ok = a.reduce((x, r) => x + r.ok, 0),
    d = data.filter(due).length;
  show(
    `<h1>Progression</h1>${gameStats()}${portals()}<h2>Vocabulaire et situations</h2><div class="grid foot">${[
      [a.length + "/" + data.length, "Fiches étudiées"],
      [
        n ? Math.round((ok / n) * 100) + " %" : "—",
        "Réussite sur " + n + " réponses",
      ],
      [state.cases.length + "/" + cases.length, "Situations terminées"],
    ]
      .map(
        ([x, y]) =>
          '<div class="box"><div class="big">' + x + "</div>" + y + "</div>",
      )
      .join(
        "",
      )}</div><h2>Révisions</h2><p>Une fiche est maîtrisée après trois bonnes réponses consécutives. Révisions à 1, 3, 7, 14, 30 puis 60 jours. Une erreur relance le cycle après 10 minutes.</p>${d ? B("Réviser maintenant (" + d + ")", "start(-3,0)", "primary") : "Aucune révision en attente."}<h2>Parcours</h2>${cards()}<p>Progression sauvegardée dans ce navigateur uniquement.</p>`,
  );
}
