// Append topics and words only. Their positions are used by existing saves.
// Each turn pairs a target word with a line, its reading and its translation.
const talks = [
  {
    title: "Inflation et pouvoir d’achat",
    cue: "Au déjeuner, explique pourquoi une hausse de salaire peut passer inaperçue.",
    hint: "〜に追いつかない exprime un décalage entre deux évolutions.",
    lines: [
      ["物価","ぶっか","niveau des prix","最近、物価が上がって、お昼も高くなりましたね。","さいきん、ぶっかがあがって、おひるもたかくなりましたね。","Avec la hausse des prix, même le déjeuner coûte plus cher, vous ne trouvez pas ?"],
      ["賃上げ","ちんあげ","hausse des salaires","そうですね。賃上げが物価の上昇に追いついていない気がします。","そうですね。ちんあげがぶっかのじょうしょうにおいついていないきがします。","Oui, j’ai l’impression que les hausses de salaire ne suivent pas celles des prix."],
      ["実質賃金","じっしつちんぎん","salaire réel","給料が増えても、実質賃金は下がることがありますよね。","きゅうりょうがふえても、じっしつちんぎんはさがることがありますよね。","Même si la paie augmente, le salaire réel peut baisser."],
      ["インフレ","いんふれ","inflation","インフレの影響って、何に一番感じますか。","いんふれのえいきょうって、なににいちばんかんじますか。","Sur quoi sentez-vous le plus les effets de l’inflation ?"]
    ]
  },
  {
    title: "Impôts et redistribution",
    cue: "À la pause, distingue deux façons de réduire les impôts sans demander le salaire de ton collègue.",
    hint: "〜によって違う permet de nuancer selon les situations.",
    lines: [
      ["減税","げんぜい","baisse des impôts","減税するなら、どの税金がいいと思いますか。","げんぜいするなら、どのぜいきんがいいとおもいますか。","Si on baissait un impôt, lequel choisiriez-vous ?"],
      ["消費税","しょうひぜい","taxe sur la consommation","消費税なら、買い物のたびに実感できそうですね。","しょうひぜいなら、かいもののたびにじっかんできそうですね。","Avec la taxe sur la consommation, on pourrait le sentir à chaque achat."],
      ["所得税","しょとくぜい","impôt sur le revenu","ただ、所得税を下げたほうが助かる人もいますよね。","ただ、しょとくぜいをさげたほうがたすかるひともいますよね。","Mais certaines personnes gagneraient davantage à une baisse de l’impôt sur le revenu."],
      ["低所得世帯","ていしょとくせたい","ménage à faibles revenus","世帯によって違いますよね。低所得世帯ならどうでしょう。","せたいによってちがいますよね。ていしょとくせたいならどうでしょう。","Ça dépend des ménages. Et pour les ménages à faibles revenus ?"]
    ]
  },
  {
    title: "Politique monétaire",
    cue: "Avant une réunion, relie une décision de la banque centrale aux projets des entreprises.",
    hint: "〜かもしれません présente un effet possible sans le donner pour certain.",
    lines: [
      ["利上げ","りあげ","relèvement des taux","日銀が利上げをしたら、企業にはどんな影響が出ますかね。","にちぎんがりあげをしたら、きぎょうにはどんなえいきょうがでますかね。","Si la Banque du Japon relevait ses taux, quelles seraient les conséquences pour les entreprises ?"],
      ["政策金利","せいさくきんり","taux directeur","政策金利が上がると、銀行からお金を借りるコストも上がりやすいですよね。","せいさくきんりがあがると、ぎんこうからおかねをかりるこすともあがりやすいですよね。","Quand le taux directeur augmente, emprunter à la banque tend aussi à coûter plus cher."],
      ["借入金利","かりいれきんり","taux d’emprunt","借入金利が上がれば、設備投資を先送りする会社も出てくるかもしれません。","かりいれきんりがあがれば、せつびとうしをさきおくりするかいしゃもでてくるかもしれません。","Si les taux d’emprunt montent, certaines entreprises pourraient reporter leurs investissements en équipements."],
      ["金融政策","きんゆうせいさく","politique monétaire","金融政策の影響が出るまで、どのくらいかかるんでしょうね。","きんゆうせいさくのえいきょうがでるまで、どのくらいかかるんでしょうね。","À votre avis, combien de temps faut-il pour que la politique monétaire fasse effet ?"]
    ]
  },
  {
    title: "Yen faible et commerce extérieur",
    cue: "Dans le train, donne deux effets opposés d’un yen faible, puis reviens au secteur de ton interlocuteur.",
    hint: "〜一方で met en regard deux effets simultanés.",
    lines: [
      ["輸出","ゆしゅつ","exportations","円安は輸出に有利だって、よく聞きますよね。","えんやすはゆしゅつにゆうりだって、よくききますよね。","On entend souvent dire qu’un yen faible favorise les exportations."],
      ["輸入","ゆにゅう","importations","そうですね。一方で、輸入に頼る企業には厳しいですよね。","そうですね。いっぽうで、ゆにゅうにたよるきぎょうにはきびしいですよね。","Oui. En revanche, c’est dur pour les entreprises qui dépendent des importations."],
      ["原材料","げんざいりょう","matières premières","海外から仕入れる原材料が高くなりますからね。","かいがいからしいれるげんざいりょうがたかくなりますからね。","Les matières premières achetées à l’étranger reviennent plus cher."],
      ["価格転嫁","かかくてんか","répercussion des coûts sur les prix","そちらの業界では、価格転嫁は進んでいますか。","そちらのぎょうかいでは、かかくてんかはすすんでいますか。","Dans votre secteur, les entreprises arrivent-elles à répercuter ces coûts sur leurs prix ?"]
    ]
  },
  {
    title: "Budget et dette publique",
    cue: "Autour d’un café, défends une aide temporaire et soulève la question de son financement.",
    hint: "〜に限れば restreint la portée de ton argument.",
    lines: [
      ["補助金","ほじょきん","subvention","電気代の補助金って、どう思いますか。","でんきだいのほじょきんって、どうおもいますか。","Que pensez-vous des subventions sur les factures d’électricité ?"],
      ["家計","かけい","budget des ménages","短期に限れば、家計の負担を軽くする効果はありますよね。","たんきにかぎれば、かけいのふたんをかるくするこうかはありますよね。","À court terme, ça allège effectivement les dépenses des ménages."],
      ["財源","ざいげん","source de financement public","ただ、長く続けるなら、財源が気になります。","ただ、ながくつづけるなら、ざいげんがきになります。","Si on prolonge la mesure, je me demande tout de même comment la financer."],
      ["国債","こくさい","obligation d’État","国債を発行する以外に、どんな方法があるでしょうか。","こくさいをはっこうするいがいに、どんなほうほうがあるでしょうか。","Quelles solutions voyez-vous à part émettre des obligations d’État ?"]
    ]
  },
  {
    title: "IA, travail et productivité",
    cue: "Après une démo d’IA, explique pourquoi automatiser une tâche ne garantit pas un gain de temps global.",
    hint: "必ずしも〜とは限らない permet de contester une généralisation avec tact.",
    lines: [
      ["人手不足","ひとでぶそく","pénurie de main-d’œuvre","AIで人手不足は解消できそうですか。","えーあいでひとでぶそくはかいしょうできそうですか。","Pensez-vous que l’IA puisse résoudre la pénurie de main-d’œuvre ?"],
      ["省力化","しょうりょくか","réduction du travail nécessaire","資料作りの一部を自動化すれば、省力化につながりそうですね。","しりょうづくりのいちぶをじどうかすれば、しょうりょくかにつながりそうですね。","Automatiser une partie de la préparation des présentations pourrait alléger la charge de travail."],
      ["生産性","せいさんせい","productivité","ただ、確認に時間がかかると、必ずしも生産性が上がるとは限りません。","ただ、かくにんにじかんがかかると、かならずしもせいさんせいがあがるとはかぎりません。","Mais si les vérifications prennent du temps, la productivité n’augmente pas forcément."],
      ["手間","てま","temps et effort nécessaires","実際に、どの作業で一番手間が省けましたか。","じっさいに、どのさぎょうでいちばんてまがはぶけましたか。","En pratique, sur quelle tâche avez-vous économisé le plus d’efforts ?"]
    ]
  }
];

const talkTopic = topics.push("Économie et société") - 1;
colors.push(colors[2]);
specialties.push(["Small talk intelligent", "話", [talkTopic]]);
for (const talk of talks) {
  for (const [word, reading, meaning, line, kana, fr] of talk.lines) {
    sentences[line] = [kana, fr];
    data.push({ i: data.length, t: talkTopic, a: [word, reading, meaning, line] });
  }
}
state.talks ??= {};
const talkCount = () => talks.filter(t => state.talks[t.title] === "ok").length;
function talkEntry() {
  return B(`<span class="seal" lang="ja">話</span><span><small>Économie · ${talkCount()}/${talks.length} à l’aise</small><b>Small talk intelligent</b></span><span class="chev">›</span>`, "talkMenu()", "sectionPick talkCard");
}
function talkMenu() {
  show(`<div class="trail talk">
    ${B("‹ Parcours", "go(0)", "link")}
    <h1>Small talk intelligent</h1>
    <p>Réponds à un collègue en japonais. Explique, nuance et termine par une question.</p>
    ${talks.map((t,i) => B(`<span class="seal">${i+1}</span><span><small>${({ ok:"À l’aise", retry:"À reprendre" })[state.talks[t.title]] || "À découvrir"}</small><b>${t.title}</b></span><span class="chev">›</span>`, "talkScene("+i+")", "sectionPick talkCard")).join("")}
    ${B("Apprendre les mots du module", "talkPath()", "chunky pale full")}
  </div>`);
}
function talkPath() {
  P.sec = sections.findIndex(s => s.title === "Small talk intelligent");
  save();
  go(0);
}
function talkScene(i, step = 0) {
  const t = talks[i];
  const tasks = ["Réponds en donnant une raison.", "Ajoute une nuance ou une conséquence.", "Relance ton collègue avec une question."];
  const line = j => {
    const s = t.lines[j][3];
    return `<article class="talkLine"><small>${j ? "Proposition · " + j + "/3" : "Ton collègue"}</small>
      <div lang="ja" class="jp">${s}</div>
      <details ${j ? "open" : ""}><summary>Lecture et traduction</summary>
      <div lang="ja">${sentences[s][0]}</div><p>${sentences[s][1]}</p></details>
      ${B(icon(10)+" Écouter", "speak(talks["+i+"].lines["+j+"][3],this)", "mini")}</article>`;
  };
  show(`<div class="trail talk">
    ${B("‹ Conversations", "talkMenu()", "link")}
    <h2>${t.title}</h2><p>${t.cue}</p>
    ${line(0)}
    ${step ? line(step) : ""}
    ${step < 3 ? `<h3>${tasks[step]}</h3><p>Dis ta phrase à voix haute avant de comparer.</p>
      <details><summary>Un indice</summary><p>${t.lines[step+1].slice(0,3).join(" · ")}</p>${t.hint}</details>
      ${B("Voir une réponse possible", "talkScene("+i+","+(step+1)+")", "chunky full")}`
    : `<details><summary>Revoir toute la réponse</summary>${line(1)}${line(2)}<p lang="ja">${t.lines[3][3]}</p></details>
      <h3>As-tu réussi les trois étapes sans aide ?</h3>
      ${B("Oui, à l’aise", "rateTalk("+i+",'ok')", "chunky full")}
      ${B("À reprendre", "rateTalk("+i+",'retry')", "chunky pale full")}`}
  </div>`);
}
function rateTalk(i, result) {
  state.talks[talks[i].title] = result;
  save();
  talkMenu();
}
