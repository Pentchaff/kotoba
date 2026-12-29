// The first 76 formula IDs and all previously saved section positions stay fixed.
const keigoActions = {
  title: "Keigo en situation", seal: "礼",
  units: [
    "Vérifier, examiner, expliquer", "Présenter, proposer, rendre compte",
    "Guider, contacter, consulter", "Répondre, remettre, préparer",
    "Présenter, désigner, réserver", "Remplir, saisir, envoyer",
    "Organiser, ajuster, préparer", "Modifier, sélectionner, exploiter",
    "Utiliser, envoyer, livrer", "Informer, transmettre, lire",
    "Écrire, choisir, apporter", "Prêter, remettre, prendre",
  ].map((title, unit) => ({
    title,
    ids: Array.from({length:15}, (_, n) => "g" + (76 + 15 * unit + n)),
  })),
};
const actionFormula = id => id[0] === "g" && +id.slice(1) >= 76;
function actionChoices(id, n) {
  const first = 76 + 5 * Math.floor((+id.slice(1) - 76) / 5);
  const family = Array.from({length:5}, (_, j) => "g" + (first+j));
  return shuffle(family.filter(x => x !== id)).slice(0,n).map(item);
}
function openKeigo() {
  P.sec = sections.indexOf(keigoActions);
  save();
  go(0);
}

// The reading path and free practice share the same spaced-repetition records.
const readingPath = kanjis.flatMap((x,i) =>
  x[6].flatMap((r,j) => essential(i,j) ? [[i,j]] : []));
const readingUnits = Array.from({length:Math.ceil(kanjis.length / 12)}, () => []);
for (const pair of readingPath) readingUnits[Math.floor(pair[0]/12)].push(pair);
const attempted = ([i,j]) => Boolean(rec(i,j).due);
const pendingReadings = list => list.filter(([i,j]) => dueR(i,j))
  .sort(([a,b],[c,d]) => rec(a,b).due - rec(c,d).due);
function skillsEntry() {
  const due = pendingReadings(readingPath).length;
  return `<div class="skillLinks">
    ${B(`<span>漢 · Kanjis</span><small>${due ? due+" lectures à revoir" : ktotal()+" / "+kanjis.length+" maîtrisés"}</small>`, "readingHome()")}
    ${B(`<span>礼 · Keigo</span><small>${unitsDone(keigoActions)} / ${keigoActions.units.length} unités en situation</small>`, "openKeigo()")}
  </div>`;
}
function readingHome(unit) {
  nav(0);
  const due = pendingReadings(readingPath);
  const next = readingUnits.findIndex(list => !list.every(attempted));
  if (unit === undefined) unit = next < 0 ? 0 : next;
  const list = readingUnits[unit];
  const seen = list.filter(attempted).length;
  const start = unit*12;
  const chars = kanjis.slice(start,start+12);
  const cards = [];
  for (let offset=0; offset<list.length; offset+=4) {
    const group = list.slice(offset,offset+4);
    const count = group.filter(attempted).length;
    const review = pendingReadings(group).length;
    const status = review ? review+" à revoir" : count === group.length ? "Travaillé" : count+"/"+group.length;
    cards.push(B(`<span><small>Leçon ${offset/4+1} · ${status}</small>
      <b lang="ja">${group.map(([i,j]) => kanjis[i][0]+"・"+kanjis[i][6][j][0]).join("　")}</b></span>`,
      "startReadingUnit("+unit+","+offset+")", "sectionPick readingStep"));
  }
  show(`<div class="trail">
    ${B("‹ Parcours","go(0)","link")}
    <h2>Kanjis en contexte</h2>
    <p>${ktotal()} / ${kanjis.length} kanjis maîtrisés · ${readingPath.filter(attempted).length} / ${readingPath.length} lectures travaillées</p>
    <p>Quatre réussites espacées par lecture essentielle pour maîtriser un kanji. Une erreur revient dans dix minutes.</p>
    ${due.length ? B("Réviser les lectures dues · "+due.length, "reviewReadings("+unit+")","chunky full") : ""}
    <p><label>Choisir une unité
    <select class="full" onchange="readingHome(+this.value)">${readingUnits.map((rows,i) =>
      `<option value="${i}" ${i===unit?"selected":""}>${i+1} · ${kanjis.slice(i*12,i*12+3).map(x=>x[0]).join("")}… · ${rows.filter(attempted).length}/${rows.length}</option>`).join("")}</select></label></p>
    <h3 lang="ja">${chars.map(x=>x[0]).join(" ")}</h3>
    ${meter(seen,list.length)}
    <div class="readingList">${cards.join("")}</div>
    ${unit+1<readingUnits.length ? B("Unité suivante","readingHome("+(unit+1)+")","chunky pale full") : ""}
    </div>`);
}
function startReadingUnit(unit,offset) {
  kStart(readingUnits[unit].slice(offset,offset+4), unit);
}
function reviewReadings(unit) {
  kStart(pendingReadings(readingPath).slice(0,8),unit);
}
function lessonReadings(ids) {
  const chars = new Set(ids.flatMap(id => [...item(id).jp]));
  const relevant = readingPath.filter(([i]) => chars.has(kanjis[i][0]));
  return [...pendingReadings(relevant), ...relevant.filter(pair => !attempted(pair))].slice(0,4);
}
function readAfterLesson() {
  const list = lessonReadings(L.ids);
  leave();
  if (list.length) kStart(list, Math.floor(list[0][0]/12));
}
