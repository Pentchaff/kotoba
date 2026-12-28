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
  },
  {
    title: "Natalité",
    cue: "Explique pourquoi une prime seule peut avoir peu d’effet.",
    hint: "〜だけでは souligne une limite.",
    lines: [
      ["少子化", "しょうしか", "baisse de la natalité", "少子化対策、何が効きますかね。", "しょうしかたいさく、なにがききますかね。", "Que faire face à la baisse de la natalité ?"],
      ["一時金", "いちじきん", "prime ponctuelle", "一時金だけでは難しそうです。", "いちじきんだけではむずかしそうです。", "Une prime seule me paraît insuffisante."],
      ["教育費", "きょういくひ", "frais de scolarité", "教育費は長くかかりますからね。", "きょういくひはながくかかりますからね。", "Les frais d’éducation durent des années."],
      ["保育料", "ほいくりょう", "frais de garde", "保育料を下げたらどうでしょう。", "ほいくりょうをさげたらどうでしょう。", "Et si on réduisait les frais de garde ?"]
    ]
  },
  {
    title: "Crèches",
    cue: "Distingue les places disponibles des horaires utiles.",
    hint: "〜ても introduit une concession.",
    lines: [
      ["保育園", "ほいくえん", "crèche", "保育園が増えましたね。", "ほいくえんがふえましたね。", "Il y a plus de crèches, dis donc."],
      ["共働き", "ともばたらき", "couple où les deux travaillent", "共働きの家庭には助かりますね。", "ともばたらきのかていにはたすかりますね。", "Ça aide les couples qui travaillent tous les deux."],
      ["お迎え", "おむかえ", "fait d’aller chercher un enfant", "入園できてもお迎えが大変ですよね。", "にゅうえんできてもおむかえがたいへんですよね。", "Même avec une place, aller chercher son enfant reste compliqué."],
      ["延長保育", "えんちょうほいく", "garde en horaires élargis", "延長保育は利用しやすいですか。", "えんちょうほいくはりようしやすいですか。", "Est-ce facile de faire garder son enfant plus tard ?"]
    ]
  },
  {
    title: "Vieillissement",
    cue: "Relie le vieillissement aux commerces de proximité.",
    hint: "〜そうです exprime une impression.",
    lines: [
      ["高齢化", "こうれいか", "vieillissement démographique", "この町も高齢化が進んでいますね。", "このまちもこうれいかがすすんでいますね。", "Ici aussi, la population vieillit."],
      ["徒歩", "とほ", "à pied", "徒歩で行ける店が大事ですね。", "とほでいけるみせがだいじですね。", "Les commerces accessibles à pied sont précieux."],
      ["閉店", "へいてん", "fermeture d’un commerce", "近所の店が閉店すると困りそうです。", "きんじょのみせがへいてんするとこまりそうです。", "La fermeture d’un magasin du quartier risque de poser problème."],
      ["移動販売", "いどうはんばい", "commerce ambulant", "この辺に移動販売の車は来ますか。", "このへんにいどうはんばいのくるまはきますか。", "Des épiceries ambulantes passent par ici ?"]
    ]
  },
  {
    title: "Départ des jeunes",
    cue: "Explique un départ sans dévaloriser la région.",
    hint: "〜とは限らない évite une généralisation.",
    lines: [
      ["人口流出", "じんこうりゅうしゅつ", "exode démographique", "若者の人口流出をどう見ますか。", "わかもののじんこうりゅうしゅつをどうみますか。", "Comment voyez-vous le départ des jeunes ?"],
      ["進学", "しんがく", "poursuite d’études", "進学で離れる人も多そうです。", "しんがくではなれるひともおおそうです。", "Beaucoup partent sans doute pour étudier."],
      ["地元", "じもと", "région d’origine", "地元が嫌いだとは限りません。", "じもとがきらいだとはかぎりません。", "Ça ne veut pas dire qu’ils n’aiment pas leur région."],
      ["就職先", "しゅうしょくさき", "employeur potentiel", "就職先があれば戻るでしょうか。", "しゅうしょくさきがあればもどるでしょうか。", "Reviendraient-ils s’ils trouvaient un emploi ?"]
    ]
  },
  {
    title: "S’installer à Niigata",
    cue: "Compare cadre de vie et conditions pratiques.",
    hint: "〜となると introduit une contrainte concrète.",
    lines: [
      ["移住", "いじゅう", "installation dans une autre région", "新潟への移住、どう思いますか。", "にいがたへのいじゅう、どうおもいますか。", "Que pensez-vous de l’idée de vivre à Niigata ?"],
      ["自然環境", "しぜんかんきょう", "cadre naturel", "自然環境には引かれますね。", "しぜんかんきょうにはひかれますね。", "Le cadre naturel m’attire."],
      ["雪かき", "ゆきかき", "déneigement à la pelle", "毎朝の雪かきとなると大変そうです。", "まいあさのゆきかきとなるとたいへんそうです。", "Mais déneiger chaque matin paraît éprouvant."],
      ["通勤手段", "つうきんしゅだん", "moyen de transport pour aller travailler", "冬の通勤手段は何ですか。", "ふゆのつうきんしゅだんはなんですか。", "Comment allez-vous travailler en hiver ?"]
    ]
  },
  {
    title: "Accueil des travailleurs étrangers",
    cue: "Dépasse la seule question du recrutement.",
    hint: "〜も欠かせない ajoute une condition essentielle.",
    lines: [
      ["外国人労働者", "がいこくじんろうどうしゃ", "travailleur étranger", "外国人労働者をどう迎えればいいでしょう。", "がいこくじんろうどうしゃをどうむかえればいいでしょう。", "Comment bien accueillir les travailleurs étrangers ?"],
      ["日本語教育", "にほんごきょういく", "enseignement du japonais", "まず日本語教育が大切ですね。", "まずにほんごきょういくがたいせつですね。", "L’apprentissage du japonais compte beaucoup."],
      ["住まい", "すまい", "lieu d’habitation", "でも、住まいの支援も欠かせません。", "でも、すまいのしえんもかかせません。", "Mais l’aide au logement est aussi indispensable."],
      ["相談窓口", "そうだんまどぐち", "point d’accueil et de conseil", "地域に相談窓口はありますか。", "ちいきにそうだんまどぐちはありますか。", "Y a-t-il un lieu où demander conseil ici ?"]
    ]
  },
  {
    title: "Financement des retraites",
    cue: "Explique la répartition sans prédire l’avenir.",
    hint: "〜仕組みです décrit un mécanisme.",
    lines: [
      ["公的年金", "こうてきねんきん", "retraite publique", "公的年金って、誰が支えるんですか。", "こうてきねんきんって、だれがささえるんですか。", "Qui finance les retraites publiques ?"],
      ["現役世代", "げんえきせだい", "population en activité", "現役世代が支える仕組みがあります。", "げんえきせだいがささえるしくみがあります。", "Dans certains régimes, ce sont les actifs."],
      ["税金", "ぜいきん", "impôts", "税金も使われますよね。", "ぜいきんもつかわれますよね。", "Les impôts servent aussi au financement."],
      ["世代間", "せだいかん", "entre générations", "世代間の公平性をどう考えますか。", "せだいかんのこうへいせいをどうかんがえますか。", "Comment voyez-vous l’équité entre générations ?"]
    ]
  },
  {
    title: "Travailler plus longtemps",
    cue: "Nuance selon la pénibilité des métiers.",
    hint: "〜次第 signifie « cela dépend de ».",
    lines: [
      ["定年", "ていねん", "âge de départ fixé par l’employeur", "定年を延ばす案、どうですか。", "ていねんをのばすあん、どうですか。", "Que pensez-vous de reculer l’âge de départ en entreprise ?"],
      ["働き方", "はたらきかた", "manière de travailler", "働き方次第だと思います。", "はたらきかたしだいだとおもいます。", "Ça dépend des conditions de travail."],
      ["肉体労働", "にくたいろうどう", "travail physique", "肉体労働だと負担が大きいですよね。", "にくたいろうどうだとふたんがおおきいですよね。", "Pour un métier physique, c’est éprouvant."],
      ["短時間勤務", "たんじかんきんむ", "temps de travail réduit", "短時間勤務なら続けやすいでしょうか。", "たんじかんきんむならつづけやすいでしょうか。", "Serait-ce plus facile avec des horaires réduits ?"]
    ]
  },
  {
    title: "Niveau de vie à la retraite",
    cue: "Distingue revenu et dépenses contraintes.",
    hint: "〜だけでなく élargit la comparaison.",
    lines: [
      ["老後", "ろうご", "années de retraite", "老後の生活費って読めませんね。", "ろうごのせいかつひってよめませんね。", "Difficile de prévoir ses dépenses à la retraite."],
      ["年金額", "ねんきんがく", "montant de la pension", "年金額だけでなく、支出も大事ですね。", "ねんきんがくだけでなく、ししゅつもだいじですね。", "Les dépenses comptent autant que la pension."],
      ["住居費", "じゅうきょひ", "dépenses de logement", "特に住居費は人によって違います。", "とくにじゅうきょひはひとによってちがいます。", "Le coût du logement varie beaucoup selon les personnes."],
      ["医療費", "いりょうひ", "frais médicaux", "医療費の変化はどう見ますか。", "いりょうひのへんかはどうみますか。", "Comment voyez-vous évoluer les frais médicaux ?"]
    ]
  },
  {
    title: "Aide aux proches",
    cue: "Parle de l’organisation des soins à domicile.",
    hint: "〜にも限界がある marque une limite.",
    lines: [
      ["介護", "かいご", "aide aux personnes dépendantes", "家族で介護を担うのは大変ですね。", "かぞくでかいごをになうのはたいへんですね。", "S’occuper d’un proche dépendant est lourd."],
      ["在宅介護", "ざいたくかいご", "soins à domicile", "在宅介護は時間がかかりますからね。", "ざいたくかいごはじかんがかかりますからね。", "Les soins à domicile prennent du temps."],
      ["家族の負担", "かぞくのふたん", "charge pour la famille", "家族の負担にも限界があります。", "かぞくのふたんにもげんかいがあります。", "Il y a une limite à ce qu’une famille peut assumer."],
      ["訪問介護", "ほうもんかいご", "intervention d’un auxiliaire à domicile", "訪問介護は頼みやすいですか。", "ほうもんかいごはたのみやすいですか。", "Est-il facile de faire appel à une aide à domicile ?"]
    ]
  },
  {
    title: "Cotisations",
    cue: "Explique l’écart entre salaire brut et net.",
    hint: "〜分 indique la part correspondante.",
    lines: [
      ["手取り", "てどり", "salaire net perçu", "昇給しても手取りはあまり増えませんね。", "しょうきゅうしてもてどりはあまりふえませんね。", "Même avec une augmentation, le net bouge peu."],
      ["社会保険料", "しゃかいほけんりょう", "cotisations sociales", "社会保険料が増える場合もありますね。", "しゃかいほけんりょうがふえるばあいもありますね。", "Les cotisations sociales augmentent parfois."],
      ["保障", "ほしょう", "protection sociale", "その分、保障も考えたいですね。", "そのぶん、ほしょうもかんがえたいですね。", "Il faut aussi considérer la protection en contrepartie."],
      ["給与明細", "きゅうよめいさい", "fiche de paie", "給与明細のどこを見ますか。", "きゅうよめいさいのどこをみますか。", "Que regardez-vous sur votre fiche de paie ?"]
    ]
  },
  {
    title: "Transmission des savoirs",
    cue: "Propose une transition après un départ.",
    hint: "〜うちに situe une action avant un changement.",
    lines: [
      ["一斉退職", "いっせいたいしょく", "départ simultané de plusieurs salariés", "ベテランの一斉退職が心配ですね。", "べてらんのいっせいたいしょくがしんぱいですね。", "Le départ simultané des anciens est préoccupant."],
      ["引き継ぎ", "ひきつぎ", "passation", "今のうちに引き継ぎが必要ですね。", "いまのうちにひきつぎがひつようですね。", "Il faut organiser la passation tant qu’on le peut."],
      ["暗黙知", "あんもくち", "savoir tacite", "暗黙知は文書にしにくいですけどね。", "あんもくちはぶんしょにしにくいですけどね。", "Mais le savoir tacite est difficile à formaliser."],
      ["再雇用", "さいこよう", "réembauche", "再雇用で若手を育ててもらうのはどうですか。", "さいこようでわかてをそだててもらうのはどうですか。", "Et si on les réembauchait pour former les jeunes ?"]
    ]
  },
  {
    title: "Acheter ou louer",
    cue: "Compare la liberté de déménager et le coût dans la durée.",
    hint: "〜派 sert à exprimer une préférence.",
    lines: [
      ["持ち家", "もちいえ", "logement dont on est propriétaire", "持ち家派ですか。", "もちいえはですか。", "Vous préférez être propriétaire ?"],
      ["賃貸", "ちんたい", "location", "転勤が多いなら賃貸が楽ですね。", "てんきんがおおいならちんたいがらくですね。", "Avec des mutations fréquentes, louer est plus simple."],
      ["家賃", "やちん", "loyer", "ただ、家賃をずっと払うのも大変です。", "ただ、やちんをずっとはらうのもたいへんです。", "Mais payer un loyer indéfiniment est lourd."],
      ["全国転勤", "ぜんこくてんきん", "mutations dans tout le pays", "そちらは全国転勤がありますか。", "そちらはぜんこくてんきんがありますか。", "Peut-on être muté dans tout le pays chez vous ?"]
    ]
  },
  {
    title: "Crédit immobilier",
    cue: "Compare stabilité et coût initial sans donner de conseil.",
    hint: "〜とはいえ tempère un avantage.",
    lines: [
      ["住宅ローン", "じゅうたくろーん", "prêt immobilier", "住宅ローンの金利、気になりますね。", "じゅうたくろーんのきんり、きになりますね。", "On surveille les taux immobiliers, hein ?"],
      ["固定金利", "こていきんり", "taux fixe", "固定金利なら計画を立てやすいですね。", "こていきんりならけいかくをたてやすいですね。", "Avec un taux fixe, on peut mieux planifier."],
      ["変動金利", "へんどうきんり", "taux variable", "とはいえ、最初は変動金利の方が低いこともあります。", "とはいえ、さいしょはへんどうきんりのほうがひくいこともあります。", "Cela dit, le variable est parfois plus bas au départ."],
      ["返済期間", "へんさいきかん", "durée de remboursement", "返済期間でも見方が変わりますかね。", "へんさいきかんでもみかたがかわりますかね。", "La durée du prêt change-t-elle aussi la donne ?"]
    ]
  },
  {
    title: "Appartements anciens",
    cue: "Relie prix affiché et coût de rénovation.",
    hint: "〜を含めると élargit le calcul.",
    lines: [
      ["中古マンション", "ちゅうこまんしょん", "appartement ancien", "中古マンションはお得でしょうか。", "ちゅうこまんしょんはおとくでしょうか。", "Un appartement ancien, c’est une bonne affaire ?"],
      ["築年数", "ちくねんすう", "âge du bâtiment", "築年数で値段が変わりますね。", "ちくねんすうでねだんがかわりますね。", "Le prix varie avec l’âge du bâtiment."],
      ["修繕費", "しゅうぜんひ", "frais de réparation", "修繕費を含めると安いとは限りません。", "しゅうぜんひをふくめるとやすいとはかぎりません。", "Réparations comprises, ce n’est pas toujours bon marché."],
      ["管理組合", "かんりくみあい", "syndicat de copropriétaires", "管理組合はどんな役割を担いますか。", "かんりくみあいはどんなやくわりをにないますか。", "Quel rôle joue le syndicat de copropriétaires ?"]
    ]
  },
  {
    title: "Maisons vides",
    cue: "Explique pourquoi une maison vacante peut rester invendue.",
    hint: "〜にしても signale un obstacle même dans ce cas.",
    lines: [
      ["空き家", "あきや", "maison vacante", "この辺は空き家が目立ちますね。", "このへんはあきやがめだちますね。", "On remarque beaucoup de maisons vides ici."],
      ["相続", "そうぞく", "succession", "相続しても住まない人がいますからね。", "そうぞくしてもすまないひとがいますからね。", "Certains héritiers n’y habitent pas."],
      ["解体費用", "かいたいひよう", "coût de démolition", "更地にするにしても解体費用がかかります。", "さらちにするにしてもかいたいひようがかかります。", "Même pour libérer le terrain, il faut payer la démolition."],
      ["再利用", "さいりよう", "réutilisation", "何か再利用の例はありますか。", "なにかさいりようのれいはありますか。", "Avez-vous des exemples de reconversion ?"]
    ]
  },
  {
    title: "Prix près des gares",
    cue: "Distingue accessibilité et tranquillité.",
    hint: "〜ほど exprime une corrélation.",
    lines: [
      ["地価", "ちか", "prix du terrain", "駅前の地価は高いですね。", "えきまえのちかはたかいですね。", "Le terrain est cher près de la gare."],
      ["利便性", "りべんせい", "commodité", "利便性が高いほど人気が出ますね。", "りべんせいがたかいほどにんきがでますね。", "Plus c’est pratique, plus c’est recherché."],
      ["騒音", "そうおん", "nuisances sonores", "ただ、線路沿いは騒音が気になります。", "ただ、せんろぞいはそうおんがきになります。", "Mais le bruit le long des voies me préoccupe."],
      ["徒歩圏内", "とほけんない", "accessible à pied", "駅から何分までが徒歩圏内ですか。", "えきからなんぷんまでがとほけんないですか。", "Pour vous, jusqu’à combien de minutes de la gare peut-on parler de proximité à pied ?"]
    ]
  },
  {
    title: "Tourisme et logement",
    cue: "Compare les intérêts des visiteurs et des habitants.",
    hint: "〜にとって adopte un point de vue.",
    lines: [
      ["民泊", "みんぱく", "location touristique chez un particulier", "民泊が増えましたね。", "みんぱくがふえましたね。", "Les locations touristiques se multiplient."],
      ["観光客", "かんこうきゃく", "touriste", "観光客にとっては便利ですよね。", "かんこうきゃくにとってはべんりですよね。", "C’est pratique pour les touristes."],
      ["住民", "じゅうみん", "habitant", "でも、住民には不便な面もあります。", "でも、じゅうみんにはふべんなめんもあります。", "Mais il y a aussi des inconvénients pour les habitants."],
      ["共存", "きょうぞん", "coexistence", "どうすれば共存できるでしょう。", "どうすればきょうぞんできるでしょう。", "Comment faire cohabiter les deux ?"]
    ]
  },
  {
    title: "Droits de douane",
    cue: "Explique qui peut supporter le coût d’un droit de douane.",
    hint: "〜とは言えない évite une conclusion hâtive.",
    lines: [
      ["関税", "かんぜい", "droit de douane", "関税が上がると誰が困りますか。", "かんぜいがあがるとだれがこまりますか。", "Qui pâtit d’une hausse des droits de douane ?"],
      ["輸入業者", "ゆにゅうぎょうしゃ", "importateur", "まず輸入業者の負担が増えますね。", "まずゆにゅうぎょうしゃのふたんがふえますね。", "Les importateurs voient d’abord leurs charges augmenter."],
      ["店頭価格", "てんとうかかく", "prix affiché en magasin", "全額が店頭価格に反映されるとは言えません。", "ぜんがくがてんとうかかくにはんえいされるとはいえません。", "La hausse n’est pas forcément répercutée intégralement en magasin."],
      ["国産品", "こくさんひん", "produit national", "国産品に切り替える人もいますかね。", "こくさんひんにきりかえるひともいますかね。", "Certains vont-ils se tourner vers des produits locaux ?"]
    ]
  },
  {
    title: "Chaînes d’approvisionnement",
    cue: "Mets en balance coût et continuité des livraisons.",
    hint: "〜に備えて introduit un risque anticipé.",
    lines: [
      ["調達先", "ちょうたつさき", "source d’approvisionnement", "調達先を増やすべきですかね。", "ちょうたつさきをふやすべきですかね。", "Faudrait-il multiplier les fournisseurs ?"],
      ["供給停止", "きょうきゅうていし", "interruption de l’approvisionnement", "供給停止に備えておきたいですね。", "きょうきゅうていしにそなえておきたいですね。", "Mieux vaut se préparer à une rupture."],
      ["割高", "わりだか", "relativement cher", "ただ、小口だと割高になります。", "ただ、こぐちだとわりだかになります。", "Mais les petites commandes reviennent plus cher à l’unité."],
      ["代わり", "かわり", "solution de remplacement", "代わりの製品はすぐに見つかりますか。", "かわりのせいひんはすぐにみつかりますか。", "Trouve-t-on vite un produit de remplacement ?"]
    ]
  },
  {
    title: "Semi-conducteurs",
    cue: "Explique les limites d’une relocalisation.",
    hint: "〜さえあれば signifie « il suffirait de ».",
    lines: [
      ["半導体工場", "はんどうたいこうじょう", "usine de semi-conducteurs", "半導体工場の誘致、どう思いますか。", "はんどうたいこうじょうのゆうち、どうおもいますか。", "Que pensez-vous des efforts pour attirer une usine de puces ?"],
      ["国内生産", "こくないせいさん", "production nationale", "国内生産を増やす機会ですね。", "こくないせいさんをふやすきかいですね。", "C’est une occasion de produire davantage sur place."],
      ["技術者", "ぎじゅつしゃ", "ingénieur ou technicien", "工場さえあればいいわけではなく、技術者も必要です。", "こうじょうさえあればいいわけではなく、ぎじゅつしゃもひつようです。", "L’usine ne suffit pas, il faut aussi des spécialistes."],
      ["人材育成", "じんざいいくせい", "formation des talents", "人材育成は誰が担うのでしょう。", "じんざいいくせいはだれがになうのでしょう。", "Qui va se charger de les former ?"]
    ]
  },
  {
    title: "Transport maritime",
    cue: "Relie un détour en mer au calendrier des livraisons.",
    hint: "〜分だけ quantifie une conséquence.",
    lines: [
      ["航路", "こうろ", "route maritime", "航路が変わると影響は大きいですか。", "こうろがかわるとえいきょうはおおきいですか。", "Un changement de route maritime a-t-il beaucoup d’effet ?"],
      ["遠回り", "とおまわり", "détour", "遠回りする分だけ時間がかかります。", "とおまわりするぶんだけじかんがかかります。", "Le détour rallonge le trajet d’autant."],
      ["燃料費", "ねんりょうひ", "coût du carburant", "燃料費も増えそうですね。", "ねんりょうひもふえそうですね。", "La facture de carburant risque aussi d’augmenter."],
      ["余裕", "よゆう", "marge de manœuvre", "納期に余裕はありますか。", "のうきによゆうはありますか。", "Avez-vous une marge sur les délais ?"]
    ]
  },
  {
    title: "Sécurité alimentaire",
    cue: "Explique la différence entre autosuffisance et résilience.",
    hint: "〜だけに頼る suggère une dépendance excessive.",
    lines: [
      ["食料自給率", "しょくりょうじきゅうりつ", "taux d’autosuffisance alimentaire", "食料自給率は高いほどいいですか。", "しょくりょうじきゅうりつはたかいほどいいですか。", "Plus le taux d’autosuffisance est élevé, mieux c’est ?"],
      ["不作", "ふさく", "mauvaise récolte", "国内でも不作はありますよね。", "こくないでもふさくはありますよね。", "Même ici, les récoltes peuvent être mauvaises."],
      ["輸入先", "ゆにゅうさき", "pays fournisseur", "輸入先も一国だけに頼ると心配です。", "ゆにゅうさきもいっこくだけにたよるとしんぱいです。", "Dépendre d’un seul pays pour ses importations est aussi préoccupant."],
      ["備蓄", "びちく", "stock de précaution", "どれくらいの備蓄が必要でしょう。", "どれくらいのびちくがひつようでしょう。", "Quel niveau de réserves faudrait-il ?"]
    ]
  },
  {
    title: "Coopération internationale",
    cue: "Nuance le lien entre échanges et diplomatie.",
    hint: "〜からといって conteste un automatisme.",
    lines: [
      ["自由貿易", "じゆうぼうえき", "libre-échange", "自由貿易は国同士を近づけますか。", "じゆうぼうえきはくにどうしをちかづけますか。", "Le libre-échange rapproche-t-il les pays ?"],
      ["相互依存", "そうごいぞん", "interdépendance", "相互依存が深まる面はありますね。", "そうごいぞんがふかまるめんはありますね。", "Il peut renforcer leur interdépendance."],
      ["対立", "たいりつ", "conflit ou opposition", "取引が増えたからといって、対立はなくなりません。", "とりひきがふえたからといって、たいりつはなくなりません。", "Davantage de commerce n’élimine pas les conflits."],
      ["外交", "がいこう", "diplomatie", "そこで外交は何ができるでしょう。", "そこでがいこうはなにができるでしょう。", "Quel rôle peut alors jouer la diplomatie ?"]
    ]
  },
  {
    title: "Congés en France et au Japon",
    cue: "Parle de ton expérience sans généraliser.",
    hint: "私の周りでは limite le propos à ton entourage.",
    lines: [
      ["有休", "ゆうきゅう", "congé payé (forme abrégée)", "フランスでは有休を取りやすいですか。", "ふらんすではゆうきゅうをとりやすいですか。", "Est-il facile de poser des congés en France ?"],
      ["長期休暇", "ちょうききゅうか", "vacances prolongées", "私の周りでは夏に長期休暇を取ります。", "わたしのまわりではなつにちょうききゅうかをとります。", "Dans mon entourage, on prend de longues vacances en été."],
      ["職場", "しょくば", "milieu de travail", "もちろん職場にもよります。", "もちろんしょくばにもよります。", "Ça dépend bien sûr de l’entreprise."],
      ["連休", "れんきゅう", "jours de repos consécutifs", "日本ではいつ連休を取りますか。", "にほんではいつれんきゅうをとりますか。", "Quand prenez-vous plusieurs jours de suite au Japon ?"]
    ]
  },
  {
    title: "Culture du déjeuner",
    cue: "Compare les déjeuners professionnels à Paris et Tokyo.",
    hint: "〜ことがある évoque une habitude occasionnelle.",
    lines: [
      ["昼休み", "ひるやすみ", "pause déjeuner", "パリの昼休みは長いんですか。", "ぱりのひるやすみはながいんですか。", "La pause déjeuner est-elle longue à Paris ?"],
      ["外食", "がいしょく", "repas pris au restaurant", "同僚と外食すると長くなりますね。", "どうりょうとがいしょくするとながくなりますね。", "Quand on sort entre collègues, ça s’allonge."],
      ["弁当", "べんとう", "repas en boîte", "忙しい日は弁当で済ませることもあります。", "いそがしいひはべんとうですませることもあります。", "Les jours chargés, il m’arrive de me contenter d’un bento."],
      ["社員食堂", "しゃいんしょくどう", "restaurant d’entreprise", "東京のオフィスに社員食堂はありますか。", "とうきょうのおふぃすにしゃいんしょくどうはありますか。", "Avez-vous une cantine au bureau de Tokyo ?"]
    ]
  },
  {
    title: "Train et coût des trajets",
    cue: "Compare deux trajets à coût égal.",
    hint: "〜を考えると précise le critère retenu.",
    lines: [
      ["通勤時間", "つうきんじかん", "temps de trajet domicile-travail", "パリと東京で通勤時間は違いますか。", "ぱりととうきょうでつうきんじかんはちがいますか。", "Les temps de trajet diffèrent-ils entre Paris et Tokyo ?"],
      ["乗り換え回数", "のりかえかいすう", "nombre de correspondances", "乗り換え回数が大きく影響しますね。", "のりかえかいすうがおおきくえいきょうしますね。", "Le nombre de correspondances joue beaucoup."],
      ["満員電車", "まんいんでんしゃ", "train bondé", "同じ料金でも満員電車は避けたいですね。", "おなじりょうきんでもまんいんでんしゃはさけたいですね。", "À tarif égal, j’éviterais les trains bondés."],
      ["直通", "ちょくつう", "liaison directe", "少し遠くても直通を選びますか。", "すこしとおくてもちょくつうをえらびますか。", "Privilégiez-vous un train direct même si le trajet est plus long ?"]
    ]
  },
  {
    title: "Commerce du dimanche",
    cue: "Oppose confort du client et organisation du travail.",
    hint: "〜側からすると change de perspective.",
    lines: [
      ["日曜営業", "にちようえいぎょう", "ouverture dominicale", "フランスで日曜営業は一般的ですか。", "ふらんすでにちようえいぎょうはいっぱんてきですか。", "Les magasins ouvrent-ils couramment le dimanche en France ?"],
      ["商店街", "しょうてんがい", "rue commerçante", "私の知る商店街では店によります。", "わたしのしるしょうてんがいではみせによります。", "Dans les rues commerçantes que je connais, ça dépend."],
      ["店員", "てんいん", "employé de magasin", "店員の側からすると休みも大切です。", "てんいんのがわからするとやすみもたいせつです。", "Pour le personnel, les jours de repos comptent aussi."],
      ["営業時間", "えいぎょうじかん", "horaires d’ouverture", "日本でも営業時間は変わっていますか。", "にほんでもえいぎょうじかんはかわっていますか。", "Les horaires changent-ils aussi au Japon ?"]
    ]
  },
  {
    title: "Espèces et carte",
    cue: "Compare tes habitudes de paiement.",
    hint: "〜ようにしている décrit une précaution habituelle.",
    lines: [
      ["現金払い", "げんきんばらい", "règlement en espèces", "フランスでも現金払いは多いですか。", "ふらんすでもげんきんばらいはおおいですか。", "Paie-t-on souvent en espèces en France ?"],
      ["カード払い", "かーどばらい", "paiement par carte", "普段はカード払いが多いですね。", "ふだんはかーどばらいがおおいですね。", "Je paie souvent par carte."],
      ["小銭", "こぜに", "petite monnaie", "でも、小銭も持つようにしています。", "でも、こぜにももつようにしています。", "Mais je veille à garder de la monnaie."],
      ["電子マネー", "でんしまねー", "monnaie électronique", "日本ではどの電子マネーが便利ですか。", "にほんではどのでんしまねーがべんりですか。", "Quel moyen de paiement électronique est pratique au Japon ?"]
    ]
  },
  {
    title: "Paris, Tokyo et les régions",
    cue: "Compare l’attractivité des capitales et les alternatives.",
    hint: "〜なくても indique une possibilité sans condition préalable.",
    lines: [
      ["一極集中", "いっきょくしゅうちゅう", "concentration autour d’un seul pôle", "フランスでも首都への一極集中が話題ですか。", "ふらんすでもしゅとへのいっきょくしゅうちゅうがわだいですか。", "Parle-t-on aussi de concentration autour de la capitale en France ?"],
      ["求人情報", "きゅうじんじょうほう", "annonces de recrutement", "パリは求人情報が多いですね。", "ぱりはきゅうじんじょうほうがおおいですね。", "Il y a beaucoup d’offres d’emploi à Paris."],
      ["引っ越し", "ひっこし", "déménagement", "でも、在宅勤務なら引っ越しは不要です。", "でも、ざいたくきんむならひっこしはふようです。", "Mais le télétravail peut éviter un déménagement."],
      ["地方都市", "ちほうとし", "ville de province", "日本ならどの地方都市に住みたいですか。", "にほんならどのちほうとしにすみたいですか。", "Dans quelle ville de province aimeriez-vous vivre au Japon ?"]
    ]
  },
  {
    title: "Électricité et climat",
    cue: "Distingue production et stockage.",
    hint: "〜に左右される exprime une dépendance.",
    lines: [
      ["太陽光発電", "たいようこうはつでん", "production photovoltaïque", "太陽光発電だけで足りますかね。", "たいようこうはつでんだけでたりますかね。", "Le solaire seul suffirait-il ?"],
      ["天候", "てんこう", "conditions météorologiques", "発電量は天候に左右されます。", "はつでんりょうはてんこうにさゆうされます。", "La production dépend de la météo."],
      ["蓄電", "ちくでん", "stockage d’électricité", "蓄電ができれば夜も使えますね。", "ちくでんができればよるもつかえますね。", "Si on stocke l’électricité, on peut l’utiliser la nuit."],
      ["設置費用", "せっちひよう", "coût d’installation", "設置費用はどこまで下がるでしょう。", "せっちひようはどこまでさがるでしょう。", "Jusqu’où le coût d’installation pourrait-il baisser ?"]
    ]
  },
  {
    title: "Nucléaire",
    cue: "Compare les critères de décision sans prendre parti.",
    hint: "〜も含めて élargit le débat.",
    lines: [
      ["原子力発電", "げんしりょくはつでん", "production électronucléaire", "原子力発電をどう評価しますか。", "げんしりょくはつでんをどうひょうかしますか。", "Comment évaluez-vous le nucléaire ?"],
      ["安定供給", "あんていきょうきゅう", "stabilité de l’approvisionnement", "安定供給は大切な視点ですね。", "あんていきょうきゅうはたいせつなしてんですね。", "La continuité de l’approvisionnement est un critère important."],
      ["廃炉", "はいろ", "démantèlement d’un réacteur", "ただ、廃炉の費用も含めて考えたいです。", "ただ、はいろのひようもふくめてかんがえたいです。", "Je tiendrais aussi compte du coût du démantèlement."],
      ["合意形成", "ごういけいせい", "recherche d’un consensus", "地域の合意形成には何が必要ですか。", "ちいきのごういけいせいにはなにがひつようですか。", "Que faut-il pour parvenir à un accord local ?"]
    ]
  },
  {
    title: "Taxe carbone",
    cue: "Évoque le signal de prix et ses limites.",
    hint: "〜しやすくなる décrit une incitation.",
    lines: [
      ["炭素税", "たんそぜい", "taxe carbone", "炭素税にはどんな効果がありますか。", "たんそぜいにはどんなこうかがありますか。", "Quels effets peut avoir une taxe carbone ?"],
      ["省エネ設備", "しょうえねせつび", "équipement économe en énergie", "省エネ設備に投資しやすくなります。", "しょうえねせつびにとうししやすくなります。", "Elle peut encourager les investissements dans les économies d’énergie."],
      ["車通勤", "くるまつうきん", "trajets domicile-travail en voiture", "ただ、車通勤しかできない人は困ります。", "ただ、くるまつうきんしかできないひとはこまります。", "Mais ceux qui doivent aller travailler en voiture sont pénalisés."],
      ["税収", "ぜいしゅう", "recettes fiscales", "税収を何に使うといいでしょう。", "ぜいしゅうをなににつかうといいでしょう。", "À quoi faudrait-il consacrer les recettes ?"]
    ]
  },
  {
    title: "Data centers et territoires",
    cue: "Relie implantation, réseau électrique et retombées locales.",
    hint: "〜かどうか met un critère en question.",
    lines: [
      ["立地条件", "りっちじょうけん", "critères d’implantation", "データセンターの立地条件は何ですか。", "でーたせんたーのりっちじょうけんはなんですか。", "Quels critères guident le choix du site d’un data center ?"],
      ["送電網", "そうでんもう", "réseau de transport électrique", "送電網に余裕があるかどうかですね。", "そうでんもうによゆうがあるかどうかですね。", "Il faut voir si le réseau électrique a de la capacité."],
      ["雇用創出", "こようそうしゅつ", "création d’emplois", "地元は雇用創出にも期待しますよね。", "じもとはこようそうしゅつにもきたいしますよね。", "Les habitants espèrent aussi des créations d’emplois."],
      ["地域暖房", "ちいきだんぼう", "chauffage urbain", "排熱を地域暖房に使えませんか。", "はいねつをちいきだんぼうにつかえませんか。", "Peut-on utiliser la chaleur résiduelle pour le chauffage urbain ?"]
    ]
  },
  {
    title: "Voiture électrique",
    cue: "Compare recharge privée et publique.",
    hint: "〜ならともかく oppose deux cas.",
    lines: [
      ["電気自動車", "でんきじどうしゃ", "voiture électrique", "電気自動車は便利ですかね。", "でんきじどうしゃはべんりですかね。", "Une voiture électrique, c’est pratique ?"],
      ["一戸建て", "いっこだて", "maison individuelle", "一戸建てなら充電しやすそうです。", "いっこだてならじゅうでんしやすそうです。", "En maison individuelle, la recharge semble plus simple."],
      ["分譲マンション", "ぶんじょうまんしょん", "immeuble en copropriété", "一戸建てならともかく、分譲マンションでは難しい場合もあります。", "いっこだてならともかく、ぶんじょうまんしょんではむずかしいばあいもあります。", "En immeuble, contrairement à une maison, c’est parfois compliqué."],
      ["充電器", "じゅうでんき", "borne ou appareil de recharge", "近くに公共の充電器はありますか。", "ちかくにこうきょうのじゅうでんきはありますか。", "Y a-t-il des bornes publiques à proximité ?"]
    ]
  },
  {
    title: "Rénovation énergétique",
    cue: "Explique un désaccord possible entre propriétaire et locataire.",
    hint: "〜のは…です met l’accent sur le bénéficiaire.",
    lines: [
      ["断熱", "だんねつ", "isolation thermique", "断熱工事は進みそうですか。", "だんねつこうじはすすみそうですか。", "Les travaux d’isolation vont-ils se développer ?"],
      ["光熱費", "こうねつひ", "dépenses d’énergie du logement", "光熱費が下がるのは魅力ですね。", "こうねつひがさがるのはみりょくですね。", "La baisse des factures est attractive."],
      ["大家", "おおや", "propriétaire bailleur", "でも、工事費を払うのは大家さんです。", "でも、こうじひをはらうのはおおやさんです。", "Mais c’est le propriétaire qui paie les travaux."],
      ["借り手", "かりて", "locataire ou emprunteur", "借り手とどう費用を分けますか。", "かりてとどうひようをわけますか。", "Comment partager les frais avec le locataire ?"]
    ]
  },
  {
    title: "Forfaits mobiles",
    cue: "Compare le prix facial et l’usage réel.",
    hint: "〜ほどでもない relativise un besoin.",
    lines: [
      ["携帯料金", "けいたいりょうきん", "facture mobile", "携帯料金は安くなりましたか。", "けいたいりょうきんはやすくなりましたか。", "Votre facture mobile a baissé ?"],
      ["格安スマホ", "かくやすすまほ", "offre mobile à bas prix", "格安スマホに替えて下がりました。", "かくやすすまほにかえてさがりました。", "Oui, en passant à une offre moins chère."],
      ["使い放題", "つかいほうだい", "utilisation illimitée", "使い放題が必要なほどでもないので。", "つかいほうだいがひつようなほどでもないので。", "Je n’en ai pas un usage qui justifie l’illimité."],
      ["データ使用量", "でーたしようりょう", "consommation de données", "月のデータ使用量はどのくらいですか。", "つきのでーたしようりょうはどのくらいですか。", "Vous consommez combien de données par mois ?"]
    ]
  },
  {
    title: "Fibre en zone rurale",
    cue: "Explique le coût par foyer desservi.",
    hint: "〜当たり sert à comparer des coûts unitaires.",
    lines: [
      ["過疎地", "かそち", "zone peu peuplée", "過疎地に光回線を引くのは大変ですか。", "かそちにひかりかいせんをひくのはたいへんですか。", "Est-ce difficile de fibrer les zones peu peuplées ?"],
      ["人口密度", "じんこうみつど", "densité de population", "人口密度が低いと家が離れていますね。", "じんこうみつどがひくいといえがはなれていますね。", "Quand la densité est faible, les maisons sont espacées."],
      ["一世帯当たり", "いちせたいあたり", "par ménage", "一世帯当たりの工事費も上がりがちです。", "いちせたいあたりのこうじひもあがりがちです。", "Le coût des travaux par foyer tend aussi à augmenter."],
      ["自治体", "じちたい", "collectivité locale", "自治体はどう支援できますか。", "じちたいはどうしえんできますか。", "Comment les collectivités peuvent-elles aider ?"]
    ]
  },
  {
    title: "Streaming",
    cue: "Compare la variété du choix et la fatigue des abonnements.",
    hint: "〜うちに indique un changement progressif.",
    lines: [
      ["動画配信サービス", "どうがはいしんさーびす", "plateforme vidéo", "動画配信サービス、いくつ使っていますか。", "どうがはいしんさーびす、いくつつかっていますか。", "Combien de plateformes vidéo utilisez-vous ?"],
      ["独占配信", "どくせんはいしん", "diffusion exclusive", "独占配信を追ううちに三つになりました。", "どくせんはいしんをおううちにみっつになりました。", "À force de suivre les exclusivités, j’en ai trois."],
      ["合計額", "ごうけいがく", "montant cumulé", "でも、月額料金の合計額は高いですね。", "でも、げつがくりょうきんのごうけいがくはたかいですね。", "Mais les mensualités s’additionnent vite."],
      ["見放題", "みほうだい", "visionnage à volonté", "見放題でも見切れませんよね。", "みほうだいでもみきれませんよね。", "Même en illimité, impossible de tout regarder, non ?"]
    ]
  },
  {
    title: "IA et formation",
    cue: "Explique le risque de perdre des occasions d’apprendre.",
    hint: "〜のではと気になる formule une inquiétude.",
    lines: [
      ["生成AI", "せいせいえーあい", "IA générative", "生成AIで新人の仕事は変わりますか。", "せいせいえーあいでしんじんのしごとはかわりますか。", "L’IA générative change-t-elle le travail des débutants ?"],
      ["たたき台", "たたきだい", "première ébauche à discuter", "たたき台はすぐ作れますね。", "たたきだいはすぐつくれますね。", "On peut produire un brouillon très vite."],
      ["試行錯誤", "しこうさくご", "tâtonnement par essais successifs", "試行錯誤の機会が減るのではと気になります。", "しこうさくごのきかいがへるのではときになります。", "Je crains qu’on ait moins d’occasions de tâtonner."],
      ["指導", "しどう", "accompagnement pédagogique", "新人への指導は変えましたか。", "しんじんへのしどうはかえましたか。", "Avez-vous adapté l’accompagnement des débutants ?"]
    ]
  },
  {
    title: "Données personnelles",
    cue: "Compare personnalisation et vie privée.",
    hint: "〜すぎると signale un excès.",
    lines: [
      ["個人情報の保護", "こじんじょうほうのほご", "protection des données personnelles", "個人情報の保護は気になりますか。", "こじんじょうほうのほごはきになりますか。", "La protection des données personnelles vous préoccupe ?"],
      ["おすすめ", "おすすめ", "recommandation personnalisée", "好みに合うおすすめは便利です。", "このみにあうおすすめはべんりです。", "Les recommandations adaptées à mes goûts sont pratiques."],
      ["閲覧履歴", "えつらんりれき", "historique de navigation", "でも、閲覧履歴を集めすぎると不安です。", "でも、えつらんりれきをあつめすぎるとふあんです。", "Mais trop de collecte d’historique m’inquiète."],
      ["同意", "どうい", "consentement", "どの段階で同意を求めるべきでしょう。", "どのだんかいでどういをもとめるべきでしょう。", "À quel stade faudrait-il demander le consentement ?"]
    ]
  },
  {
    title: "Réunions hybrides",
    cue: "Compare participation à distance et échanges informels.",
    hint: "〜がち évoque une tendance.",
    lines: [
      ["対面", "たいめん", "en présentiel", "会議は対面がいいですか。", "かいぎはたいめんがいいですか。", "Préférez-vous les réunions en présentiel ?"],
      ["雑談", "ざつだん", "conversation informelle", "雑談からアイデアが出ますからね。", "ざつだんからあいであがでますからね。", "Les discussions informelles font surgir des idées."],
      ["遠隔参加", "えんかくさんか", "participation à distance", "ただ、遠隔参加の人は黙りがちです。", "ただ、えんかくさんかのひとはだまりがちです。", "Mais les participants à distance ont tendance à rester silencieux."],
      ["司会者", "しかいしゃ", "animateur de réunion", "司会者はどう話を振るといいですか。", "しかいしゃはどうはなしをふるといいですか。", "Comment l’animateur peut-il leur donner la parole ?"]
    ]
  },
  {
    title: "Prix du riz",
    cue: "Distingue le prix en magasin du revenu agricole.",
    hint: "〜わけではない corrige une déduction.",
    lines: [
      ["米価", "べいか", "prix du riz", "米価が上がると農家は助かりますか。", "べいかがあがるとのうかはたすかりますか。", "La hausse du prix du riz aide-t-elle les agriculteurs ?"],
      ["肥料", "ひりょう", "engrais", "肥料も高くなれば微妙ですね。", "ひりょうもたかくなればびみょうですね。", "Si les engrais augmentent aussi, c’est moins évident."],
      ["手元", "てもと", "somme ou chose à disposition", "差額が全部手元に残るわけではありません。", "さがくがぜんぶてもとにのこるわけではありません。", "Ils ne gardent pas toute la différence."],
      ["直売所", "ちょくばいじょ", "point de vente directe", "直売所だと違いますか。", "ちょくばいじょだとちがいますか。", "Est-ce différent en vente directe ?"]
    ]
  },
  {
    title: "Saké et exportation",
    cue: "Évoque la distribution à l’étranger en partant de Niigata.",
    hint: "〜だけでなく…も permet de compléter une idée.",
    lines: [
      ["地酒", "じざけ", "saké local", "新潟の地酒はフランスでも売れそうですか。", "にいがたのじざけはふらんすでもうれそうですか。", "Le saké de Niigata pourrait-il se vendre en France ?"],
      ["飲み方", "のみかた", "façon de boire", "味だけでなく飲み方も伝えたいですね。", "あじだけでなくのみかたもつたえたいですね。", "J’expliquerais aussi comment le déguster."],
      ["温度管理", "おんどかんり", "contrôle de la température", "輸送中の温度管理も課題です。", "ゆそうちゅうのおんどかんりもかだいです。", "Maîtriser la température pendant le transport est aussi un défi."],
      ["酒蔵", "さかぐら", "brasserie de saké", "どの酒蔵を紹介したいですか。", "どのさかぐらをしょうかいしたいですか。", "Quelle brasserie aimeriez-vous faire découvrir ?"]
    ]
  },
  {
    title: "Retombées du tourisme",
    cue: "Explique pourquoi le nombre de visiteurs ne suffit pas.",
    hint: "〜を見る必要がある indique un autre critère.",
    lines: [
      ["日帰り", "ひがえり", "excursion à la journée", "日帰りの観光客が増えたそうですね。", "ひがえりのかんこうきゃくがふえたそうですね。", "Il paraît qu’il y a plus de visiteurs à la journée."],
      ["宿泊費", "しゅくはくひ", "dépenses d’hébergement", "宿泊費は地元に落ちませんね。", "しゅくはくひはじもとにおちませんね。", "Ils ne dépensent rien sur place en hébergement."],
      ["飲食代", "いんしょくだい", "frais de restauration", "ただ、飲食代も見る必要があります。", "ただ、いんしょくだいもみるひつようがあります。", "Mais il faut aussi regarder leurs dépenses au restaurant."],
      ["長居", "ながい", "fait de rester longtemps", "どうすればもっと長居してもらえますか。", "どうすればもっとながいしてもらえますか。", "Comment les inciter à rester plus longtemps ?"]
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
const talkGroups = [
  [0, "Économie du quotidien"],
  [6, "Démographie et territoires"],
  [12, "Retraites et solidarité"],
  [18, "Immobilier et logement"],
  [24, "Géopolitique et commerce"],
  [30, "France et Japon"],
  [36, "Énergie et climat"],
  [42, "Télécoms, médias et IA"],
  [48, "Niigata et économie locale"],
];
let talkFilter = "all", talkGroup = 0;
function talkMatches(t) {
  const rating = state.talks[t.title];
  return talkFilter === "all" || (talkFilter === "new" ? !rating : rating === talkFilter);
}
function talkMenu(filter = talkFilter) {
  talkFilter = filter;
  const retry = talks.filter(t => state.talks[t.title] === "retry").length;
  const groups = talkGroups.map(([start,title],g) => {
    const end = talkGroups[g+1]?.[0] ?? talks.length;
    const items = talks.slice(start,end).map((t,j) => {
      const i = start+j;
      if (!talkMatches(t)) return "";
      const status = ({ok:"À l’aise", retry:"À reprendre"})[state.talks[t.title]] || "À découvrir";
      return B(`<span class="seal">${i+1}</span><span><small>${status}</small><b>${t.title}</b></span><span class="chev">›</span>`, "talkScene("+i+")", "sectionPick talkCard");
    }).filter(Boolean);
    if (!items.length) return "";
    const done = talks.slice(start,end).filter(t => state.talks[t.title] === "ok").length;
    return `<details class="talkGroup" ${g===talkGroup || filter!=="all" ? "open" : ""}>
      <summary>${title} · ${done}/${end-start} à l’aise</summary>${items.join("")}</details>`;
  }).join("");
  show(`<div class="trail talk">
    ${B("‹ Parcours", "go(0)", "link")}
    <h1>Small talk intelligent</h1>
    <p>Réponds à un collègue en japonais. Explique, nuance et termine par une question.</p>
    <div class="talkFilters">${[["all","Tout"],["new","À découvrir · "+(talks.length-talkCount()-retry)],["retry","À reprendre · "+retry]].map(([k,label]) =>
      `<button aria-pressed="${filter===k}" onclick="talkMenu('${k}')">${label}</button>`).join("")}</div>
    ${groups || "<p>Plus de conversation dans cette sélection.</p>"}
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
  talkGroup = talkGroups.findLastIndex(([start]) => start <= i);
  const tasks = ["Réponds en donnant ton point de vue.", "Précise ton idée ou ajoute une nuance.", "Relance ton collègue avec une question."];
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
    <details><summary>Préparer les quatre mots</summary>
      ${t.lines.map(([word,kana,fr],j) => B(`<span><b lang="ja">${word}</b> · ${kana}<br>${fr}</span>`, "speak(talks["+i+"].lines["+j+"][0],this)", "talkWord")).join("")}
    </details>
    ${line(0)}
    ${step === 3 ? line(1)+line(2)+line(3) : step ? line(step) : ""}
    ${step < 3 ? `<h3>${tasks[step]}</h3><p>Dis ta phrase à voix haute avant de comparer.</p>
      <details><summary>Un indice</summary><p>${t.lines[step+1].slice(0,3).join(" · ")}</p>${t.hint}</details>
      ${B("Voir une réponse possible", "talkScene("+i+","+(step+1)+")", "chunky full")}`
    : `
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
