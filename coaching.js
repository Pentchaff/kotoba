// Only first-attempt production counts. A corrected retry never proves recall.
const coach = state.coach ??= { recall: {}, results: {} };
const domains = ["Conseil", "Télécoms", "Relation client", "Économie"];
const diagnostic = [
  ["議事録","Le document qui résume une réunion"],
  ["加入者数","Le nombre d’abonnés"],
  ["弊社","Notre société, en parlant humblement à un client"],
  ["物価","Le niveau général des prix"],
  ["売上高","Le chiffre d’affaires, en trois kanjis"],
  ["解約率","Le taux de résiliation"],
  ["御社","Votre entreprise, à l’oral"],
  ["実質賃金","Le salaire réel, corrigé de l’inflation"],
  ["損益分岐点","Le seuil de rentabilité"],
  ["基地局","Une station de base du réseau mobile"],
  ["恐れ入りますが","Excusez-moi de vous solliciter, formule en が"],
  ["政策金利","Le taux directeur"],
];
const assessments = [
  ["Test de positionnement","Retrouve les termes japonais dans quatre domaines. Ce diagnostic ne valide aucune unité.", diagnostic],
  ["Comité d’investissement","Tu présentes une entrée sur un nouveau marché. Complète les cinq extraits de ta présentation.",[
    ["市場規模","Commence par la taille du marché.","まず、国内の___を推計しました。"],
    ["参入障壁","Explique que le coût initial constitue une barrière à l’entrée.","初期費用の高さが___になっています。"],
    ["営業利益","Distingue le résultat opérationnel du résultat net.","来期の___は黒字になる見込みです。"],
    ["感度分析","Annonce une analyse de sensibilité sur les prix.","単価を変えて___を行いました。"],
    ["投資回収期間","Conclus sur le délai de retour sur investissement.","___は五年と見込んでいます。"],
  ]],
  ["Déploiement d’un réseau","Tu défends un budget de déploiement devant la direction d’un opérateur.",[
    ["光回線","Précise que le projet porte sur la fibre optique, terme en trois kanjis.","この地域では___の需要が伸びています。"],
    ["普及率","Donne le taux de pénétration parmi les ménages.","世帯___は七割に達しました。"],
    ["基地局数","Aborde le mobile. Complète le terme « nombre de stations de base ».","山間部の___を調べました。"],
    ["設備投資","Chiffre les investissements en équipements.","来年度の___は十億円を予定しています。"],
    ["稼働率","Termine par le taux d’utilisation du data center.","データセンターの___も上昇しています。"],
  ]],
  ["Du courriel au rendez-vous","Tu échanges avec un client avant une réunion, puis tu en rends compte à ton équipe.",[
    ["貴社","Dans ton courriel, désigne l’entreprise du destinataire.","___のご提案を拝見しました。"],
    ["ご送付いただけますか","Demande l’envoi du devis avec 送付 et une question en いただけますか.","見積書を___。"],
    ["伺います","Annonce ta visite avec le verbe humble en 伺.","明日、御社に___。"],
    ["ご確認ください","Invite directement à vérifier le calendrier, en ください.","日程を___。"],
    ["ご説明いただきました","Rapporte à ton équipe avoir reçu une explication, avec 説明 et いただく au passé poli.","お客様に背景を___。"],
  ]],
  ["Déjeuner économique","Un collègue évoque la hausse des prix. Complète ta réponse et relance la conversation.",[
    ["インフレ","Nomme l’inflation avec le terme abrégé en katakana.","最近、___を実感しますね。"],
    ["賃上げ","Parle de la hausse des salaires, en commençant par 賃.","___が物価の上昇に追いついていません。"],
    ["利上げ","Évoque une hausse des taux par la banque centrale.","日銀が___をしたらどうなるでしょう。"],
    ["借入金利","Précise le taux payé par les emprunteurs, en quatre kanjis.","企業の___も上がりそうですね。"],
    ["金融政策","Relance sur les délais de transmission de la politique monétaire.","___の影響はいつ頃出るのでしょうか。"],
  ]],
];
const answerVariants = {
  顧客獲得費用:["顧客獲得コスト"], ご送付いただけますか:["ご送付頂けますか","ごそうふいただけますか"],
  ご確認ください:["ご確認下さい","ごかくにんください"],
  ご説明いただきました:["ご説明頂きました","ごせつめいいただきました"],
  光回線:["光ファイバー回線"], 市場占有率:["市場シェア"], 売上高:["売り上げ高","売上げ高"],
  見積書:["見積り書","見積もり書"], 借入金利:["借入れ金利"],
};
const cleanJapanese = s => normalize(s).replace(/[、。,.!?！？「」]/gu,"").toLowerCase();
function accepts(it, value) {
  const key = cleanJapanese(value);
  return !!key && [it.jp,it.kana,...(answerVariants[it.jp] || [])]
    .some(s => s && cleanJapanese(s) === key);
}
function assessmentId(word) {
  const g = grammar.findIndex(row => row[1] === word);
  return wordAt.get(word) ?? (g < 0 ? null : "g"+g);
}
function domainOf(id) {
  if (id.startsWith("g")) return 2;
  const t = data[+id.slice(1)].t;
  if (t === 1) return 2;
  if (t === talkTopic) return 3;
  return [3,19,20,21].includes(t) ? 1 : 0;
}
function recallResult(id, ok, now = Date.now()) {
  if (!ok) { delete coach.recall[id]; return; }
  if (!memo(id).level) return;
  const r = coach.recall[id] ??= {first:now};
  r.last = now;
}
function mastery(id, now = Date.now()) {
  const r = coach.recall[id], m = memo(id);
  if (r && m.level > 0)
    return r.last-r.first >= 7*86400000 && m.level >= 3 && m.next > now ? 3 : 2;
  return m.ok ? 1 : 0;
}
function exerciseFor(id) {
  const m = memo(id);
  if (m.n && !m.level) return "jf";
  const strong = coach.results[0]?.scores[domainOf(id)] === 3;
  if (m.level >= 2 || strong || coach.recall[id]) return "write";
  return m.level === 1 ? "fj" : pick(hardTypes(item(id)));
}
function writingForm(action, skip) {
  return `<form class="writeForm" onsubmit="event.preventDefault();${action}">
    <input lang="ja" id="production" aria-label="Réponse en japonais" placeholder="日本語で入力" autocomplete="off" autocorrect="off" spellcheck="false" required>
    <button class="chunky full" type="submit">Valider</button></form>
    ${B("Je ne sais pas", skip, "link full")}`;
}
function writePrompt(it) {
  frame(`<h1>Retrouve le terme japonais</h1><h2>${esc(it.fr)}</h2>
    <p>${it.topic==="g" ? "Écris la formule telle qu’elle figure sur la fiche." : "Le mot ou sa lecture en kana suffit."}</p>
    ${writingForm("submitProduction(false)", "submitProduction(true)")}`, "");
}
function submitProduction(skip) {
  if (!L || L.locked || L.q[0]?.t !== "write") return;
  const field = $("production");
  if (!skip && !field.value.trim()) return;
  field.disabled = true;
  judge(!skip && accepts(item(L.q[0].id),field.value));
}
function coachingEntry() {
  const result = coach.results[0];
  return B(`<span class="seal">診</span><span><small>${result ? "Positionnement · "+result.total+"/12" : "12 questions sans choix proposés"}</small><b>${result ? "Entraînement et examens" : "Évaluer mon niveau"}</b></span><span class="chev">›</span>`, "coachHome()", "sectionPick talkCard");
}
function masteryPanel() {
  const counts = [0,0,0,0];
  for (const id of seenIds()) counts[mastery(id)]++;
  return `<section class="box evidence"><h2>Vocabulaire et keigo</h2>
    <div>${["Reconnus","Produits","Durables"].map((label,i)=>`<span><b>${counts[i+1]}</b>${label}</span>`).join("")}</div>
    <p>Chaque fiche figure une seule fois. Une réussite enregistrée indique la reconnaissance. La production exige une réponse saisie sans choix.</p>
    <details><summary>Quand une fiche devient-elle durable ?</summary>
    <p>Deux productions réussies à au moins sept jours d’écart, un niveau de révision de 3 ou plus et aucune échéance dépassée. Une erreur relance la progression. Les lectures de kanjis sont suivies séparément.</p></details>
    ${seenIds().some(id=>mastery(id)===1 && memo(id).level>0) ? B("Écrire les mots reconnus","produceKnown()","chunky full") : ""}
    ${B("Évaluation et examens","coachHome()","chunky pale full")}</section>`;
}
function coachHome() {
  const result = coach.results[0];
  show(`<div class="trail"><button class="link" onclick="go(0)">‹ Parcours</button>
    <h1>Évaluation et examens</h1>
    <p>Écris le terme ou la formule attendue. Les résultats adaptent tes révisions. Les corrections apparaissent à la fin.</p>
    ${result ? profileHTML(result) : ""}
    ${B(result ? "Refaire le test" : "Test de positionnement · 12 questions","startAssessment(0)","chunky full")}
    ${result ? B("Revoir le bilan","assessmentResult(0)","link full") : ""}
    <h2>Examens professionnels</h2><p>Validation interne à partir de 4/5. Pas de certification officielle.</p>
    ${assessments.slice(1).map(([name],j)=>{
      const r=coach.results[j+1];
      return B(`<span><b>${name}</b><small>${r ? (r.total>=4?"Validé":"À reprendre")+" · "+r.total+"/5 · "+r.date : "5 extraits à compléter"}</small></span><span class="chev">›</span>`, (r?"assessmentResult(":"startAssessment(")+(j+1)+")","sectionPick talkCard");
    }).join("")}
    ${B("Voir ma progression","go(3)","link full")}</div>`);
}
function recommendedSection(domain) {
  const title = ["Conseil et stratégie","Télécoms","Keigo en situation","Small talk intelligent"][domain];
  P.sec = sections.findIndex(s=>s.title===title);
  save();
  go(0);
}
function profileHTML(r) {
  const weakest = r.scores.indexOf(Math.min(...r.scores));
  return `<section class="box"><h2>Positionnement · ${r.total}/12</h2>
    ${domains.map((d,i)=>`<p>${d} · ${r.scores[i]}/3</p>`).join("")}
    <p>${r.total===12 ? "Essaie les examens professionnels." : "Priorité proposée · "+domains[weakest]}</p>
    ${r.total<12 ? B("Travailler ce domaine","recommendedSection("+weakest+")","chunky pale full") : ""}
    <small>Un domaine à 3/3 passe plus vite à la saisie libre. Une erreur ramène une question guidée.</small></section>`;
}
let attempt = null;
function startAssessment(index) {
  attempt = {index, answers:[]};
  assessmentPrompt();
}
function assessmentPrompt() {
  const {index,answers} = attempt;
  const [title,brief,rows] = assessments[index];
  const [,cue,phrase] = rows[answers.length];
  show(`<div class="trail"><button class="link" onclick="attempt=null;coachHome()">‹ Quitter sans enregistrer</button>
    <small>${title} · ${answers.length+1}/${rows.length}</small>${meter(answers.length,rows.length)}
    <p>${brief}</p><small>Le terme du cours ou sa lecture en kana suffit.</small><section class="box"><h2>${cue}</h2>
    ${phrase ? `<p class="jp" lang="ja">${phrase.replace("___","＿＿＿")}</p>` : ""}
    ${writingForm("assessAnswer(false)","assessAnswer(true)")}</section></div>`);
}
function assessAnswer(skip) {
  if (!attempt) return;
  const v = skip ? "" : $("production").value.trim();
  if (!skip && !v) return;
  const {index,answers}=attempt, rows=assessments[index][2];
  const id=assessmentId(rows[answers.length][0]);
  answers.push(accepts(item(id),v));
  if (answers.length < rows.length) return assessmentPrompt();
  const scores = index ? [] : domains.map((_,d)=>answers.filter((ok,i)=>ok && i%4===d).length);
  coach.results[index] = {answers,scores,total:answers.filter(Boolean).length,date:today()};
  rows.forEach(([word],i)=>{
    const key=assessmentId(word);
    P.met[key]=1;
    grade(key,answers[i],false);
    recallResult(key,answers[i]);
  });
  attempt=null;
  save();
  assessmentResult(index);
}
function assessmentResult(index) {
  const r=coach.results[index], [title,,rows]=assessments[index];
  show(`<div class="trail"><button class="link" onclick="coachHome()">‹ Évaluations</button>
    ${index ? `<h2>${title} · ${r.total}/5</h2><p>${r.total>=4?"Examen validé":"À reprendre"} · ${r.date}</p>` : profileHTML(r)}
    ${r.total<rows.length ? B("Travailler mes erreurs","studyErrors("+index+")","chunky full") : ""}
    ${rows.map(([word,cue,phrase],i)=>{
      const id=assessmentId(word), it=item(id);
      return `<article class="talkLine"><small>${r.answers[i]?"✓ Réussi":"À revoir"} · ${cue}</small>
        <h3 lang="ja">${phrase ? phrase.replace("___",word) : word}</h3>
        ${index ? `<div lang="ja">${examNotes[index][i][0]}</div><p>${examNotes[index][i][1]}</p>` : it.kana || ""}<p>${it.fr}</p>
        ${it.note ? `<details><summary>Nuance</summary>${it.note}</details>` : ""}
        ${B("Écouter la réponse","speak(item('"+id+"').jp,this)","mini")}</article>`;
    }).join("")}
    ${B("Recommencer","startAssessment("+index+")","chunky pale full")}
    ${B("Retour au parcours","go(0)","link full")}</div>`);
}
function studyErrors(index) {
  const ids = assessments[index][2].flatMap(([word],i) =>
    coach.results[index].answers[i] ? [] : [assessmentId(word)]);
  if (!ids.length) return coachHome();
  begin({kind:"review", title:"Reprise ciblée", ids,
    q:[...ids.flatMap(id=>[{t:"intro",id},{t:"jf",id}]),...ids.map(id=>({t:"write",id,assisted:true}))]});
}

// Full corrections are displayed only after submission.
const examNotes = [
  [],
  [
    ["まず、こくないのしじょうきぼをすいけいしました。","Nous avons commencé par estimer la taille du marché intérieur."],
    ["しょきひようのたかさがさんにゅうしょうへきになっています。","Le coût initial élevé constitue une barrière à l’entrée."],
    ["らいきのえいぎょうりえきはくろじになるみこみです。","Le résultat opérationnel devrait être positif au prochain exercice."],
    ["たんかをかえてかんどぶんせきをおこないました。","Nous avons réalisé une analyse de sensibilité en faisant varier le prix unitaire."],
    ["とうしかいしゅうきかんはごねんとみこんでいます。","Nous estimons le délai de récupération de l’investissement à cinq ans."],
  ],[
    ["このちいきではひかりかいせんのじゅようがのびています。","La demande de fibre augmente dans cette région."],
    ["せたいふきゅうりつはななわりにたっしました。","Le taux de pénétration des ménages a atteint 70 %."],
    ["さんかんぶのきちきょくすうをしらべました。","Nous avons étudié le nombre de stations de base en montagne."],
    ["らいねんどのせつびとうしはじゅうおくえんをよていしています。","Nous prévoyons un milliard de yens d’investissements au prochain exercice."],
    ["でーたせんたーのかどうりつもじょうしょうしています。","Le taux d’utilisation du data center progresse également."],
  ],[
    ["きしゃのごていあんをはいけんしました。","J’ai pris connaissance de la proposition de votre société."],
    ["みつもりしょをごそうふいただけますか。","Pourriez-vous m’envoyer le devis ?"],
    ["あした、おんしゃにうかがいます。","Je me rendrai chez vous demain."],
    ["にっていをごかくにんください。","Veuillez vérifier les dates."],
    ["おきゃくさまにはいけいをごせつめいいただきました。","Le client nous a expliqué le contexte."],
  ],[
    ["さいきん、いんふれをじっかんしますね。","On sent bien l’inflation ces derniers temps."],
    ["ちんあげがぶっかのじょうしょうにおいついていません。","Les hausses de salaire ne suivent pas celles des prix."],
    ["にちぎんがりあげをしたらどうなるでしょう。","Que se passerait-il si la Banque du Japon relevait ses taux ?"],
    ["きぎょうのかりいれきんりもあがりそうですね。","Les taux d’emprunt des entreprises risqueraient de monter eux aussi."],
    ["きんゆうせいさくのえいきょうはいつごろでるのでしょうか。","Quand les effets de la politique monétaire se feraient-ils sentir ?"],
  ],
];
function produceKnown() {
  const ids = seenIds().filter(id=>mastery(id)===1 && memo(id).level>0)
    .sort((a,b)=>memo(a).next-memo(b).next).slice(0,6);
  if (!ids.length) return go(0);
  begin({kind:"review",title:"Du français au japonais",ids,q:ids.map(id=>({t:"write",id}))});
}
