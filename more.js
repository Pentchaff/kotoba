let kunits = [],
  kc = 0,
  kwrong = [],
  busy = false,
  kscope = 0,
  kstatus = 0,
  kquery = "",
  klimit = 60,
  gscope = "",
  gquery = "",
  gset = [],
  gi = 0,
  ghit = 0,
  kpage = 0;
state.readings ??= {};
state.gr ??= {};
const kr = state.readings,
  gr = state.gr,
  kmap = new Map(kanjis.map((x, i) => [x[0], i]));
function gloss(w, y) {
  let g = glosses[w + "|" + y];
  return g ? '<div class="muted">Sens courant · ' + esc(g) + "</div>" : "";
}

for (let [g, w, r, f] of biz) {
  if (data.some((o) => o.a[0] === w)) continue;
  if (!topics.includes(g)) topics.push(g);
  data.push({ t: topics.indexOf(g), a: [w, r, f, ""], i: data.length });
}
for (let t = 6; t < topics.length; t++) colors.push(colors[t % 6]);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const dots = (n, m = 4) =>
  Array.from(
    { length: m },
    (_, i) => '<i class="dot ' + (i < n ? "done" : "") + '"></i>',
  ).join("");
const keyR = (i, j) => kanjis[i][0] + ":" + kanjis[i][6][j][0];
const rec = (i, j) => kr[keyR(i, j)] || { n: 0, due: 0, turn: 0 };
const essential = (i, j) => {
  let x = kanjis[i];
  return (
    j === 0 ||
    (x[5] > 0 && x[6][j][1] / x[5] >= 0.1) ||
    priority.has(keyR(i, j))
  );
};
const mastered = (i) =>
  kanjis[i][6].every(
    (r, j) =>
      !essential(i, j) || (rec(i, j).n >= 4 && rec(i, j).due > Date.now()),
  );
const dueR = (i, j) => rec(i, j).due > 0 && rec(i, j).due <= Date.now();
const kDue = () =>
  kanjis.flatMap((x, i) =>
    x[6].flatMap((r, j) => (dueR(i, j) ? [[i, j]] : [])),
  );
const ktotal = () => kanjis.filter((x, i) => mastered(i)).length;
const kanaTitle = (x, r) =>
  x[7].includes(r)
    ? "On"
    : x[8].some((v) => v.replaceAll("-", "").split(".")[0] === r)
      ? "Kun"
      : "En contexte";
const related = (w) =>
  '<div class="flex wrap section">' +
  [...new Set(w)]
    .filter((c) => kmap.has(c))
    .map((c) => B(c, "detail(" + kmap.get(c) + ")", "jp"))
    .join("") +
  "</div>";
const fmt = (n) => n.toLocaleString("fr-FR");
const words = data.filter((x) => x.t !== 1);
function portals() {
  let a = ktotal(),
    b = count(words),
    g = grammar.filter((x, i) => gr[i]?.pass).length;
  return `<h2>Mes parcours</h2><div class="grid portals">${[
    ["Kanjis", kanjis.length, a, "kHome(true)", "maîtrisés"],
    ["Japonais business", words.length, b, "wordsHome()", "maîtrisés"],
    ["Grammaire keigo", grammar.length, g, "gHome(true)", "réussies"],
  ]
    .map(([t, n, h, f, l], i) =>
      B(
        `<span class="tag">${t}</span><div class="num">${fmt(n)}</div><small>${h} ${l}</small>${bar(h, n)}`,
        f,
        "portal",
      ).replace("<button", '<button style="background:' + colors[i] + '"'),
    )
    .join("")}</div>`;
}
function wordsHome() {
  nav(1);
  topic = -1;
  mode = 1;
  filter = -1;
  only = false;
  show(
    `<div class="navmini">${B("Accueil", "go(0)", "link")}${B("Lexique", "go(2)", "link")}</div><h1>Japonais business</h1><p>Choisis un domaine pour travailler sa lecture en kana ou sa traduction.</p><div class="filters">${B("Quiz de lecture", "start(-4,1)", "primary")}${B("Quiz de sens", "start(-4,2)")}</div>${cards(true)}`,
  );
}
function selectK(ids, n = 10, all = false) {
  let picks = ids.flatMap((i) =>
    kanjis[i][6].flatMap((r, j) =>
      all || essential(i, j) || dueR(i, j) ? [[i, j]] : [],
    ),
  );
  function score([i, j]) {
    let a = rec(i, j);
    return dueR(i, j)
      ? a.due / 1e13
      : !a.due
        ? 1 + i * 0.0001 + j * 0.0002
        : 3 + a.due / 1e13;
  }
  picks.sort((a, b) => score(a) - score(b));
  return picks.slice(0, n);
}
const opt = (label, value, on) =>
  `<option value="${esc(value)}" ${on ? "selected" : ""}>${label}</option>`;
function kHome(reset = false, stay = false) {
  if (reset) {
    kscope = kstatus = 0;
    kquery = "";
    klimit = 60;
  }
  nav(1);
  let d = kDue().length;
  show(`<div class="compact"><div class="navmini">${B("Accueil", "go(0)", "link")}<b>${ktotal()} / 2 136 maîtrisés</b></div><h1>Kanjis</h1>
 <div class="banner"><h3>${d ? d + " lectures à réviser" : "Lecture en contexte"}</h3>Écris le mot surligné en kana. Valide chaque lecture prioritaire à quatre dates espacées.<div class="filters">${B("Démarrer", "kStart(selectK(filteredK()))", "primary")}${d ? B("Révisions seules", "kStart(kDue().slice(0,10))") : ""}</div><small>La séance suit les filtres ci-dessous.</small></div>
 <div class="filters"><input id="kq" type="search" aria-label="Chercher un kanji" placeholder="Kanji, sens, kana ou mot…" value="${esc(kquery)}" oninput="kquery=this.value;renderK(true)"><select aria-label="Niveau" onchange="kscope=+this.value;renderK(true)">${["Quotidien + business", "Business", "N5", "N4", "N3", "N2", "N1", "Hors classement"].map((t, i) => opt(t, i, i === kscope)).join("")}</select><select aria-label="État" onchange="kstatus=+this.value;renderK(true)">${["Tous les états", "À découvrir", "En cours", "À réviser", "Maîtrisés"].map((t, i) => opt(t, i, i === kstatus)).join("")}</select></div>
 ${method()}<div id="tiles"></div></div>`);
  renderK();
  if (stay) window.scrollTo(0, kpage);
}
const fold = (s) =>
  normalize(s.toLowerCase())
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
function filteredK() {
  let f = fold(kquery);
  return kanjis.flatMap((x, i) => {
    if ((kscope === 1 && !x[4]) || (kscope >= 2 && x[2] !== 7 - kscope))
      return [];
    if (kstatus) {
      let seen = x[6].some((r, j) => rec(i, j).due),
        rev = x[6].some((r, j) => dueR(i, j));
      if (![true, !seen, seen && !mastered(i), rev, mastered(i)][kstatus])
        return [];
    }
    return !f ||
      f.includes(x[0]) ||
      fold(
        [
          x[1],
          ...x[7],
          ...x[8],
          ...x[6].flatMap(([r, , a]) => [r, ...a.map((z) => z[0])]),
        ].join("|"),
      ).includes(f)
      ? [i]
      : [];
  });
}
function renderK(reset = false) {
  if (reset) klimit = 60;
  let ids = filteredK();
  $("tiles").innerHTML =
    "<p>" +
    fmt(ids.length) +
    ' kanjis · Niveaux indicatifs</p><div class="kgrid">' +
    ids
      .slice(0, klimit)
      .map((i) => {
        let x = kanjis[i],
          due = x[6].some((r, j) => dueR(i, j)),
          seen = x[6].some((r, j) => rec(i, j).due);
        return B(
          jp(x[0]) +
            "<small>" +
            (x[2] ? "N" + x[2] : "Jōyō") +
            " · " +
            (mastered(i)
              ? "✓"
              : due
                ? "Revoir"
                : seen
                  ? "En cours"
                  : x[6].length + " lect.") +
            "</small>",
          "kpage=scrollY;detail(" + i + ")",
          mastered(i) ? "studied" : due ? "review" : "",
        );
      })
      .join("") +
    "</div>" +
    (ids.length > klimit
      ? B("Afficher plus", "klimit+=60;renderK()", "full foot")
      : "");
}
function method() {
  return `<details class="box"><summary>Fréquences, maîtrise et sources</summary><p>Le classement combine les occurrences reconnues dans 249 022 phrases japonaises de Tatoeba et la présence dans le lexique métier. Les pourcentages sont des estimations sur les lectures reconnues du caractère, pas des fréquences universelles. La conversation courante domine ce corpus. Les petits échantillons, noms, homographes, compteurs et changements de son peuvent fausser les résultats.</p><p>Les lectures sont regroupées par radical prononcé. Par exemple, 上げる et 上がる commencent par あ. Les lectures rares du dictionnaire ne sont pas toutes illustrées. Les exemples rédigés en complément ne comptent pas dans les fréquences. Les niveaux N5 à N1 sont indicatifs.</p><p>La première lecture, celles à partir de 10 % et certaines lectures utiles au travail sont obligatoires. Quatre rappels réussis sans aide à J0, J1, J4 et J11 valident une lecture. Une erreur relance son cycle après dix minutes. Après validation, contrôle à 30 jours puis tous les 60 jours. Répondre en avance ne fait pas monter le niveau. Une échéance dépassée suspend la maîtrise jusqu’à la révision.</p>
 <p>Caractères et gloses adaptés de <a href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project">KANJIDIC2 et JMdict · EDRDG</a> et <a href="https://github.com/davidluzgouveia/kanji-data">Kanji Data</a>. Segmentation avec UniDic et <a href="https://github.com/Doublevil/JmdictFurigana">JmdictFurigana</a>. Données dérivées du dictionnaire sous <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Phrases attribuées individuellement à <a href="https://tatoeba.org/">Tatoeba</a> sous <a href="https://creativecommons.org/licenses/by/2.0/fr/">CC BY 2.0 FR</a>. Les lectures et certaines traductions sont automatiques et peuvent contenir des erreurs. Les traductions Tatoeba sont attribuées sous chaque exemple. Les traductions automatiques utilisent OPUS-MT via Argos Translate, parfois à partir de la version anglaise de Tatoeba. Voix synthétique produite avec Open JTalk et HTS Voice Mei © Nagoya Institute of Technology, MMDAgent, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. <a href="credits.txt">Crédits audio et traduction</a>.</p></details>`;
}
function sample(i, j, h, hide = false) {
  let [w, y, s, id, u] = kanjis[i][6][j][2][h];
  let text = esc(s).replace(w, "<mark>" + esc(w) + "</mark>");
  return `<div class="sample"><div class="sentence">${jp(text)}</div>${hide ? "" : `<div class="row wrap"><b>${jp(w)} · ${y}</b>${B(icon(10) + "Écouter", "speak(kanjis[" + i + "][6][" + j + "][2][" + h + "][2],this)", "mini")}</div>${gloss(w, y)}${fullSentence(s, false)}`}<small>${id ? '<a target="_blank" rel="noreferrer" href="https://tatoeba.org/ja/sentences/show/' + id + '">Tatoeba · ' + esc(u) + " · " + id + "</a>" : "Exemple Kotoba"}</small></div>`;
}
function freq(i, j) {
  let x = kanjis[i],
    n = x[6][j][1];
  return !n
    ? "Non mesurée"
    : (x[5] < 30 ? "Peu de données · " : "") +
        (n / x[5] < 0.01 ? "&lt; 1" : Math.round((100 * n) / x[5])) +
        " % · " +
        fmt(n) +
        " / " +
        fmt(x[5]);
}
function detail(i) {
  let x = kanjis[i],
    ws = words.filter((o) => o.a[0].includes(x[0])),
    ids = filteredK(),
    nextI = ids[ids.indexOf(i) + 1];
  nav(1);
  show(`<div class="study"><div class="navmini">${B("Tous les kanjis", "kHome(false,true)", "link")}${nextI != null ? B("Kanji suivant", "detail(" + nextI + ")", "link") : ""}</div>
 <div class="kline"><div class="glyph jp" lang="ja">${x[0]}</div><div class="khead"><div class="tag">${x[2] ? "N" + x[2] + " estimé" : "Jōyō"} ${mastered(i) ? " · Maîtrisé" : ""}</div><h2>${esc(x[1])}</h2><div class="muted">On &nbsp; ${x[7].join("、") || "—"}<br>Kun &nbsp; ${x[8].join("、") || "—"}</div></div></div>
 <div class="filters">${B("Tester les priorités", "kStart(selectK([" + i + "]))", "primary")}${B("Toutes les lectures illustrées", "kStart(selectK([" + i + "],20,true))")}</div>
 ${ws.length ? '<details class="box"><summary>' + ws.length + " termes métier associés</summary>" + ws.map((o) => "<p>" + jp(o.a[0]) + " · " + o.a[1] + " · " + o.a[2] + "</p>").join("") + "</details>" : ""}
 ${x[6]
   .map(([r, n, a], j) => {
     let q = rec(i, j);
     return `<section class="box"><div class="row wrap"><div class="flex"><span class="kana">${r}</span><b>${kanaTitle(x, r)}</b></div><div class="pill ${essential(i, j) ? "" : "weak"}">${priority.has(keyR(i, j)) ? "Priorité métier" : essential(i, j) ? "Prioritaire" : "Complément"}</div></div><p>${freq(i, j)}</p>${n ? bar(n, x[5]) : ""}<div class="section muted">${dots(q.n)} ${q.due ? (dueR(i, j) ? "À réviser" : "Révision le " + new Date(q.due).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })) : "À découvrir"}</div>${a.map((_, h) => sample(i, j, h)).join("")}${B("Tester cette lecture", "kStart([[" + i + "," + j + "]])", "full")}</section>`;
   })
   .join("")}${method()}</div>`);
}
let readingReturn = null;
function kStart(items, unit = null) {
  if (!items.length) return alert("Aucun kanji dans cette sélection.");
  readingReturn = unit;
  nav(unit === null ? 1 : 0);
  kunits = items;
  kc = 0;
  kwrong = [];
  kQuestion();
}
function kQuestion() {
  busy = false;
  let [i, j] = kunits[kc],
    x = kanjis[i],
    r = x[6][j],
    q = rec(i, j),
    h = q.turn % r[2].length;
  // Une lecture jamais vue est présentée avant d’être demandée.
  if (!q.due && !P.met["k" + keyR(i, j)]) {
    P.met["k" + keyR(i, j)] = 1;
    return show(
      `<div class="study"><div class="row"><b>Nouvelle lecture · ${kc + 1} / ${kunits.length}</b>${B("Quitter", readingReturn === null ? "go(1)" : "readingHome(readingReturn)", "link")}</div>${bar(kc, kunits.length)}<div class="box"><div class="question">${jp(x[0])}<p>${esc(x[1])}</p></div><b>Dans ce mot, il se lit ${r[0]}.</b>${sample(i, j, h)}${B("Interroge-moi", "kQuestion()", "primary full")}</div></div>`,
    );
  }
  show(`<div class="study"><div class="row"><b>Kanjis · ${kc + 1} / ${kunits.length}</b>${B("Quitter", readingReturn === null ? "go(1)" : "readingHome(readingReturn)", "link")}</div>${bar(kc, kunits.length)}
 <div class="box"><div class="row"><span class="tag">Lecture en contexte</span><span>${dots(q.n)}</span></div><div class="question">${jp(x[0])}</div>
 <b>Lis en kana toute la partie surlignée.</b>${sample(i, j, h, true)}<form onsubmit="event.preventDefault();kCheck($('read').value)"><input id="read" placeholder="ひらがな" lang="ja" class="full" autocomplete="off"><div class="row section" id="kbuttons">${B("Je ne sais pas", "event.preventDefault();kCheck(null)", "link")}<button class="primary">Vérifier</button></div></form><div id="kback" aria-live="polite"></div></div></div>`);
}
function kCheck(val) {
  if (busy) return;
  let [i, j] = kunits[kc],
    x = kanjis[i],
    r = x[6][j],
    q = rec(i, j),
    h = q.turn % r[2].length,
    [w, y, s] = r[2][h];
  let alternates = {
    私: ["わたし", "わたくし"],
    市場: ["しじょう", "いちば"],
    明日: ["あした", "あす", "みょうにち"],
    昨日: ["きのう", "さくじつ"],
    今日: ["きょう", "こんにち"],
    日本: ["にほん", "にっぽん"],
    他: ["ほか", "た"],
    行く: ["いく", "ゆく"],
    行っ: ["いっ", "おこなっ"],
    何: ["なん", "なに"],
    一日: ["いちにち", "ついたち"],
    人気: ["にんき", "ひとけ"],
    方: ["かた", "ほう"],
    時: ["とき", "じ"],
    中: ["なか", "ちゅう", "じゅう"],
    上: ["うえ", "じょう", "かみ"],
    日: ["ひ", "にち", "び", "じつ", "か"],
    人: ["ひと", "じん", "にん"],
    月: ["つき", "げつ", "がつ"],
  };
  let v = normalize(val || ""),
    ok = v === normalize(y),
    alt = !ok && alternates[w]?.includes(v),
    early = q.due > Date.now();
  if (val !== null && !v) return;
  busy = true;
  $("read").disabled = true;
  $("kbuttons").hidden = true;
  $("kbuttons").style.display = "none";
  q.turn++;
  if (!alt) {
    if (!ok) {
      q.n = 0;
      q.due = Date.now() + 600000;
      kwrong.push([i, j]);
    } else if (!early) {
      q.n = Math.min(5, q.n + 1);
      q.due = Date.now() + [0, 1, 3, 7, 30, 60][q.n] * 86400000;
    }
    state.days[today()] = (state.days[today()] || 0) + 1;
    practiceXP(ok);
  } else {
    kwrong.push([i, j]);
  }
  kr[keyR(i, j)] = q;
  save();
  $("kback").innerHTML =
    `<div class="notice ${ok ? "good" : alt ? "" : "bad"}"><b>${ok ? "Bonne lecture" : alt ? "Autre lecture possible du mot, score inchangé" : "À revoir"}</b><div class="grammar">${jp(w)} · ${y}</div>${gloss(w, y)}${fullSentence(s)}${x[0]} · ${r[0]} · ${esc(x[1])}<p>${freq(i, j)}</p>${dots(q.n)} ${ok && early ? "Révision anticipée, niveau inchangé" : q.due ? "Prochaine révision le " + new Date(q.due).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : ""}</div><div class="row">${B(icon(10) + "Écouter", "speak(kanjis[" + i + "][6][" + j + "][2][" + h + "][2],this)")}${B(kc + 1 === kunits.length ? "Bilan" : "Continuer", "kNext()", "primary")}</div>`;
  $("kback").scrollIntoView({ block: "nearest" });
}
function kNext() {
  if (++kc < kunits.length) return kQuestion();
  show(
    `<div class="study box"><div class="tag">Kanjis</div><h2>${kc - kwrong.length} / ${kc} lectures ciblées</h2><p>Les prochaines révisions sont enregistrées.</p>${kwrong.map(([i, j]) => B(kanjis[i][0] + " · " + kanjis[i][6][j][0], "detail(" + i + ")", "link")).join("")}<div class="filters">${kwrong.length ? B("Reprendre les lectures", "kStart(kwrong,readingReturn)", "primary") : ""}${readingReturn === null ? B("Kanjis", "kHome()") : B("Retour aux lectures", "readingHome(readingReturn)", "primary")}${B("Accueil", "go(0)")}</div></div>`,
  );
}
const groupG = [...new Set(grammar.map((g) => g[0]))];
function gHome(reset = false) {
  if (reset) {
    gscope = "";
    gquery = "";
  }
  nav(1);
  show(`<div class="study" id="gs"><div class="navmini">${B("Accueil", "go(0)", "link")}${B("Quiz keigo classique", "choose(1)", "link")}</div><h1>Grammaire keigo</h1>
 <p>76 fiches de nuances et 180 applications guidées sur 36 verbes. Repère qui agit, qui bénéficie de l’action et à qui tu parles.</p>
 <details class="box"><summary>Choisir le bon registre</summary><p><b>尊敬語 · Sonkeigo</b><br>Élève la personne qui agit. Le client regarde le document. お客様が資料をご覧になります。</p><p><b>謙譲語Ⅰ · Kenjōgo</b><br>Ton geste est dirigé vers le client. Je vais chez vous. 御社に伺います。</p><p><b>丁重語 · Kenjōgo II</b><br>Présente ton action modestement à l’interlocuteur. Je pars à Osaka. 大阪へ参ります。</p><p><b>丁寧語 · Teineigo</b><br>です et ます marquent la politesse envers celui qui écoute. Sans changer le statut du sujet, 明日行く devient 明日行きます。</p><p><b>美化語 · Bikago</b><br>お茶 et お菓子 embellissent l’expression indépendamment du statut de celui qui agit.</p><p>Face au client, ton supérieur fait partie de ton groupe. Pour annoncer sa venue, dis 弊社の田中が伺います。<br><a href="https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93927001_09.pdf">Référence · 文化庁「敬語の指針」</a></p></details>
 <div class="filters"><select aria-label="Chapitre" onchange="gscope=this.value;gList()">${["", ...groupG].map((g) => opt(g || "Tous les chapitres", g, g === gscope)).join("")}</select><input type="search" aria-label="Chercher une formule" value="${esc(gquery)}" placeholder="Formule, verbe ou situation…" oninput="gquery=this.value;gList()"></div>
 <div id="gl"></div></div>`);
  gList();
}
const matchesG = () =>
  grammar.flatMap((g, i) =>
    (!gscope || gscope === g[0]) && fold(g.join(" ")).includes(fold(gquery))
      ? [i]
      : [],
  );
function gList(limit = 25) {
  let a = matchesG();
  $("gl").innerHTML =
    `<div class="row wrap"><small>${a.length} fiches · ${a.filter((i) => gr[i]?.pass).length} réussies</small>${a.length ? B("Tester cette sélection", "gStart()", "primary") : ""}</div>` +
    a
      .slice(0, limit)
      .map((i) => {
        let [g, v, p, s, w] = grammar[i];
        return `<details class="box glist"><summary>${gr[i]?.pass ? "✓ " : ""}${esc(p)}${jp(v)}</summary><small>${g}</small>${fullSentence(s)}<div class="learn"><p>${w}</p></div>${B(icon(10) + "Écouter", "speak(grammar[" + i + "][3],this)")}</details>`;
      })
      .join("") +
    (limit < a.length
      ? B("Afficher plus", "gList(" + (limit + 25) + ")", "full foot")
      : "");
}
function gStart() {
  gset = shuffle(matchesG())
    .sort((i, j) => Number(!!gr[i]?.pass) - Number(!!gr[j]?.pass))
    .slice(0, 10);
  gi = ghit = 0;
  gQuestion();
}
function gQuestion() {
  let i = gset[gi],
    g = grammar[i];
  if (!gr[i] && !P.met["g" + i]) {
    P.met["g" + i] = 1;
    return show(
      `<div class="study"><div class="row"><b>Nouvelle formule · ${gi + 1} / ${gset.length}</b>${B("Quitter", "gHome()", "link")}</div>${bar(gi, gset.length)}<div class="box"><div class="question">${jp(g[1])}</div><b>${g[2]}</b>${fullSentence(g[3])}<div class="learn"><p>${g[4]}</p></div><div class="row">${B(icon(10) + "Écouter", "speak(grammar[" + i + "][3],this)")}${B("Interroge-moi", "gQuestion()", "primary")}</div></div></div>`,
    );
  }
  let     a = shuffle(
      grammar.flatMap((x, j) =>
        j !== i &&
        (i < 76
          ? j < 76
          : j >= 76 && Math.floor((j - 76) / 5) === Math.floor((i - 76) / 5))
          ? [j]
          : [],
      ),
    ).slice(0, 3);
  show(
    `<div class="study"><div class="row"><b>Keigo · ${gi + 1} / ${gset.length}</b>${B("Quitter", "gHome()", "link")}</div>${bar(gi, gset.length)}<div class="box"><div class="tag">Choisis la formule adaptée</div><h2>${g[2]}</h2><div id="gbuttons" class="answers">${shuffle(
      [...a, i],
    )
      .map((j) => B(jp(grammar[j][1]), "gCheck(" + j + ",this)"))
      .join("")}</div><div id="gback" aria-live="polite"></div></div></div>`,
  );
}
function gCheck(j, el) {
  let i = gset[gi],
    ok = i === j,
    g = grammar[i];
  ghit += +ok;
  gr[i] = { pass: ok };
  state.days[today()] = (state.days[today()] || 0) + 1;
  practiceXP(ok);
  save();
  document.querySelectorAll("#gbuttons button").forEach((b) => {
    b.disabled = true;
    if (b.textContent === g[1]) b.classList.add("good");
  });
  if (!ok) el.classList.add("bad");
  $("gback").innerHTML =
    `<div class="notice ${ok ? "good" : "bad"}"><b>${ok ? "Bonne réponse" : "Formule attendue"} · ${g[0]}</b>${fullSentence(g[3])}<p>${g[4]}</p>${ok ? "" : "Ton choix correspond à « " + grammar[j][2] + " »."}</div><div class="row">${B(icon(10) + "Écouter", "speak(grammar[" + i + "][3],this)")}${B("Continuer", "gNext()", "primary")}</div>`;
  $("gback").scrollIntoView({ block: "nearest" });
}
function gNext() {
  if (++gi < gset.length) return gQuestion();
  show(
    `<div class="study box"><h1>Keigo · ${ghit} / ${gset.length}</h1>${gset
      .filter((i) => !gr[i]?.pass)
      .map(
        (i) =>
          "<p>" + grammar[i][2] + "<br>" + fullSentence(grammar[i][3]) + "</p>",
      )
      .join(
        "",
      )}<div class="filters">${B("Retour aux leçons", "gHome()", "primary")}${B("Accueil", "go(0)")}</div></div>`,
  );
}
