// Programme du parcours. Chaque unité : titre, puis 12 mots du lexique (3 leçons de 4).
// Un mot doit exister dans data.js ou biz.js. Garde l’ordre des unités : la progression en dépend.
const curriculum = [
  {
    "title": "Premiers jours au bureau",
    "seal": "社",
    "units": [
      [
        "Se repérer dans l’entreprise",
        "会社 社長 部長 課長 上司 同僚 先輩 部下 本社 支社 部署 担当者"
      ],
      [
        "Participer à une réunion",
        "会議 予定 日程 資料 出席 欠席 参加 司会 意見 賛成 反対 結論"
      ],
      [
        "Donner des nouvelles",
        "連絡 確認 相談 報告 返信 添付 送信 共有 案内 紹介 挨拶 お礼"
      ],
      [
        "Parler dates et délais",
        "本日 昨日 翌日 後日 期限 締め切り 延期 中止 変更 都合 空き 次回"
      ],
      [
        "Raconter ta journée de travail",
        "業務 作業 準備 説明 出張 残業 通勤 在宅勤務 経験 資格 研修 面接"
      ],
      [
        "Tes premières formules polies",
        "申します おります 弊社 御社 承知いたしました お待たせいたしました 恐れ入りますが ご覧ください 伺います 拝見いたしました 申し上げます いらっしゃいますか"
      ],
      [
        "Prix et factures",
        "価格 料金 無料 割引 予算 費用 利益 売上 支払い 請求書 領収書 見積もり"
      ],
      [
        "Échanger avec un client",
        "顧客 商品 営業 広告 契約 条件 交渉 署名 依頼 問い合わせ 至急 お詫び"
      ]
    ]
  },
  {
    "title": "Mener un projet",
    "seal": "案",
    "units": [
      [
        "Cadrer la mission",
        "計画 目的 目標 範囲 対象 期間 役割 責任 案件 企画 要件 仕様"
      ],
      [
        "Suivre l’avancement",
        "進捗 着手 進行 完了 遅れ 課題 対策 解決 対応 優先 手順 改善"
      ],
      [
        "Animer la réunion",
        "打ち合わせ 議題 候補日 調整 議論 発言 合意 保留 議事録 要点 宿題 振り返り"
      ],
      [
        "Produire les documents",
        "報告書 提案書 概要 要約 図表 表 図 項目 修正 更新 最新版 提出"
      ],
      [
        "Écrire des e-mails",
        "件名 宛先 返答 回答 送付 転送 同封 別途 早急 催促 訂正 了承"
      ],
      [
        "Keigo avec le client",
        "お時間をいただけますか 差し支えなければ いたしかねます お越しになります 存じております おっしゃいました お送りいたします 貴社 取引先 先方 当社 関係者"
      ],
      [
        "Faire décider",
        "提案 選択肢 代替案 方針 承認 決裁 稟議 意思決定 優先順位 懸念事項 前提条件 要因"
      ],
      [
        "Faire parler les chiffres",
        "数値 平均 割合 比較 拡大 縮小 横ばい 回復 前年比 四半期 年度 予測"
      ]
    ]
  },
  {
    "title": "Conseil et stratégie",
    "seal": "策",
    "units": [
      [
        "Lire un marché",
        "市場 業界 競合 競争 需要 供給 市場規模 市場占有率 成長率 動向 傾向 見込み"
      ],
      [
        "Analyser et prouver",
        "調査 分析 仮説 検証 原因 背景 根拠 影響 論点 示唆 仮説検証 感度分析"
      ],
      [
        "Choisir une stratégie",
        "戦略 経営 強み 弱み 機会 脅威 差別化 付加価値 競争優位性 参入障壁 新規事業 撤退"
      ],
      [
        "Juger les résultats",
        "業績 売上高 営業利益 固定費 赤字 黒字 変動費 採算性 見通し 投資 損益分岐点 企業価値"
      ]
    ]
  }
];

// Sections générées à partir des thèmes du lexique (numéros de `topics`).
const specialties = [["Entreprise et RH","人",[6,7]],
  ["Réunions, e-mails, projets","会",[0,8,9,10,14]],
  ["Marché et analyse","市",[2,11,12,13]],
  ["Vente et comptabilité","売",[15,16]],
  ["Finance et contrats","財",[5,17,18]],
  ["Télécoms","電",[3,19,20]],
  ["Data centers et logiciels","機",[21,22]],
  ["Médias","映",[4,23]],
  ["Gouvernance et risques","法",[24]]];

// Phrases courtes écrites pour le parcours : mot → [japonais, lecture, français].
const pathExamples = {
  "会社": ["会社は駅の近くにあります。","かいしゃはえきのちかくにあります。","L’entreprise se trouve près de la gare."],
  "課長": ["課長は今、会議中です。","かちょうはいま、かいぎちゅうです。","Le chef de service est en réunion en ce moment."],
  "先輩": ["先輩に仕事を教えてもらいました。","せんぱいにしごとをおしえてもらいました。","Un collègue plus ancien m’a appris le travail."],
  "部下": ["部下が三人います。","ぶかがさんにんいます。","J’ai trois subordonnés."],
  "欠席": ["明日の会議は欠席します。","あしたのかいぎはけっせきします。","Je serai absent à la réunion de demain."],
  "司会": ["今日の司会は田中さんです。","きょうのしかいはたなかさんです。","C’est M. Tanaka qui anime la réunion aujourd’hui."],
  "意見": ["ご意見をお聞かせください。","ごいけんをおきかせください。","Donnez-moi votre avis, s’il vous plaît."],
  "賛成": ["私はこの案に賛成です。","わたしはこのあんにさんせいです。","Je suis favorable à cette proposition."],
  "反対": ["部長はその計画に反対です。","ぶちょうはそのけいかくにはんたいです。","Le directeur de département est opposé à ce plan."],
  "結論": ["まず結論から申し上げます。","まずけつろんからもうしあげます。","Je commence par la conclusion."],
  "送信": ["メールを送信しました。","めーるをそうしんしました。","J’ai envoyé l’e-mail."],
  "挨拶": ["新しい部長が挨拶をしました。","あたらしいぶちょうがあいさつをしました。","Le nouveau directeur a prononcé quelques mots de salutation."],
  "お礼": ["お客様にお礼のメールを送りました。","おきゃくさまにおれいのめーるをおくりました。","J’ai envoyé un e-mail de remerciement au client."],
  "翌日": ["会議の翌日に議事録を送ります。","かいぎのよくじつにぎじろくをおくります。","J’envoie le compte rendu le lendemain de la réunion."],
  "後日": ["詳細は後日ご連絡します。","しょうさいはごじつごれんらくします。","Je vous communiquerai les détails ultérieurement."],
  "締め切り": ["締め切りは金曜日です。","しめきりはきんようびです。","La date limite est vendredi."],
  "延期": ["会議は来週に延期されました。","かいぎはらいしゅうにえんきされました。","La réunion a été reportée à la semaine prochaine."],
  "中止": ["台風で会議が中止になりました。","たいふうでかいぎがちゅうしになりました。","La réunion a été annulée à cause du typhon."],
  "都合": ["ご都合はいかがですか。","ごつごうはいかがですか。","Est-ce que cela vous convient ?"],
  "空き": ["明日の午後は空きがあります。","あしたのごごはあきがあります。","J’ai une disponibilité demain après-midi."],
  "作業": ["作業は三時に終わります。","さぎょうはさんじにおわります。","La tâche sera terminée à trois heures."],
  "出張": ["来週、大阪に出張します。","らいしゅう、おおさかにしゅっちょうします。","Je pars en déplacement à Osaka la semaine prochaine."],
  "残業": ["昨日は二時間残業しました。","きのうはにじかんざんぎょうしました。","Hier, j’ai fait deux heures supplémentaires."],
  "通勤": ["通勤に一時間かかります。","つうきんにいちじかんかかります。","Mon trajet domicile-travail prend une heure."],
  "在宅勤務": ["金曜日は在宅勤務です。","きんようびはざいたくきんむです。","Le vendredi, je suis en télétravail."],
  "資格": ["この仕事には資格が必要です。","このしごとにはしかくがひつようです。","Ce travail exige une qualification."],
  "研修": ["新入社員は四月に研修を受けます。","しんにゅうしゃいんはしがつにけんしゅうをうけます。","Les nouveaux employés suivent une formation en avril."],
  "面接": ["明日、面接があります。","あした、めんせつがあります。","J’ai un entretien d’embauche demain."],
  "価格": ["この商品の価格は千円です。","このしょうひんのかかくはせんえんです。","Le prix de cet article est de mille yens."],
  "割引": ["会員には割引があります。","かいいんにはわりびきがあります。","Il y a une remise pour les membres."],
  "利益": ["今年は利益が増えました。","ことしはりえきがふえました。","Les bénéfices ont augmenté cette année."],
  "請求書": ["請求書をメールで送ります。","せいきゅうしょをめーるでおくります。","J’envoie la facture par e-mail."],
  "領収書": ["領収書をお願いします。","りょうしゅうしょをおねがいします。","Un reçu, s’il vous plaît."],
  "広告": ["新聞に広告を出しました。","しんぶんにこうこくをだしました。","Nous avons passé une publicité dans le journal."],
  "契約": ["来月、契約を更新します。","らいげつ、けいやくをこうしんします。","Nous renouvelons le contrat le mois prochain."],
  "条件": ["この条件で契約します。","このじょうけんでけいやくします。","Nous signons à ces conditions."],
  "交渉": ["価格を交渉しています。","かかくをこうしょうしています。","Nous négocions le prix."],
  "署名": ["ここに署名をお願いします。","ここにしょめいをおねがいします。","Votre signature ici, s’il vous plaît."],
  "依頼": ["お客様から依頼がありました。","おきゃくさまからいらいがありました。","Nous avons reçu une demande de service d’un client."],
  "問い合わせ": ["お客様から問い合わせがありました。","おきゃくさまからといあわせがありました。","Un client nous a adressé une demande de renseignements."],
  "至急": ["至急ご連絡ください。","しきゅうごれんらくください。","Contactez-nous de toute urgence."],
  "お詫び": ["心よりお詫び申し上げます。","こころよりおわびもうしあげます。","Nous vous présentons nos sincères excuses."],
  "計画": ["計画を立てましょう。","けいかくをたてましょう。","Établissons un plan."],
  "目的": ["会議の目的は何ですか。","かいぎのもくてきはなんですか。","Quel est le but de la réunion ?"],
  "目標": ["今年の目標を決めました。","ことしのもくひょうをきめました。","Nous avons fixé l’objectif de cette année."],
  "範囲": ["調査の範囲を決めます。","ちょうさのはんいをきめます。","Nous définissons le périmètre de l’étude."],
  "対象": ["調査の対象は二十代の会社員です。","ちょうさのたいしょうはにじゅうだいのかいしゃいんです。","La cible de l’étude est constituée de salariés âgés de 20 à 29 ans."],
  "期間": ["契約の期間は二年です。","けいやくのきかんはにねんです。","La durée du contrat est de deux ans."],
  "役割": ["チームの役割を決めましょう。","ちーむのやくわりをきめましょう。","Répartissons les rôles dans l’équipe."],
  "責任": ["部長が責任を取りました。","ぶちょうがせきにんをとりました。","Le directeur a assumé la responsabilité."],
  "企画": ["新しい企画を考えています。","あたらしいきかくをかんがえています。","Je réfléchis à un nouveau projet."],
  "要件": ["お客様の要件を整理します。","おきゃくさまのようけんをせいりします。","Nous mettons au clair les exigences du client."],
  "仕様": ["製品の仕様が変わりました。","せいひんのしようがかわりました。","Les spécifications du produit ont changé."],
  "着手": ["来週から作業に着手します。","らいしゅうからさぎょうにちゃくしゅします。","Nous démarrons les travaux la semaine prochaine."],
  "進行": ["計画は予定どおり進行しています。","けいかくはよていどおりしんこうしています。","Le plan se déroule comme prévu."],
  "完了": ["準備が完了しました。","じゅんびがかんりょうしました。","Les préparatifs sont achevés."],
  "遅れ": ["作業に遅れが出ています。","さぎょうにおくれがでています。","Les travaux ont pris du retard."],
  "対策": ["すぐに対策が必要です。","すぐにたいさくがひつようです。","Des mesures correctives s’imposent immédiatement."],
  "解決": ["問題は解決しました。","もんだいはかいけつしました。","Le problème est résolu."],
  "優先": ["この作業を優先してください。","このさぎょうをゆうせんしてください。","Donnez la priorité à cette tâche."],
  "手順": ["手順を説明します。","てじゅんをせつめいします。","Je vais expliquer la procédure."],
  "改善": ["サービスを改善しました。","さーびすをかいぜんしました。","Nous avons amélioré le service."],
  "打ち合わせ": ["三時から打ち合わせがあります。","さんじからうちあわせがあります。","J’ai une réunion de coordination à partir de trois heures."],
  "議題": ["今日の議題は三つです。","きょうのぎだいはみっつです。","Il y a trois sujets à l’ordre du jour."],
  "議論": ["一時間議論しました。","いちじかんぎろんしました。","Nous avons débattu pendant une heure."],
  "合意": ["両社は合意しました。","りょうしゃはごういしました。","Les deux sociétés sont parvenues à un accord."],
  "保留": ["この件は保留にしましょう。","このけんはほりゅうにしましょう。","Mettons ce sujet en attente."],
  "要点": ["要点を三つにまとめました。","ようてんをみっつにまとめました。","J’ai résumé en trois points essentiels."],
  "宿題": ["この件は宿題にさせてください。","このけんはしゅくだいにさせてください。","Permettez-moi de traiter ce point après la réunion."],
  "振り返り": ["最後に振り返りをしましょう。","さいごにふりかえりをしましょう。","Terminons par une rétrospective."],
  "報告書": ["報告書を金曜日までに書きます。","ほうこくしょをきんようびまでにかきます。","J’écrirai le rapport d’ici vendredi."],
  "提案書": ["提案書を作りました。","ていあんしょをつくりました。","J’ai rédigé la proposition."],
  "概要": ["計画の概要を説明します。","けいかくのがいようをせつめいします。","Je vais présenter une vue d’ensemble du plan."],
  "要約": ["報告書を一枚に要約しました。","ほうこくしょをいちまいにようやくしました。","J’ai résumé le rapport en une page."],
  "図表": ["資料に図表を入れました。","しりょうにずひょうをいれました。","J’ai inséré une illustration chiffrée dans le document."],
  "表": ["数字を表にまとめました。","すうじをひょうにまとめました。","J’ai rassemblé les chiffres dans un tableau."],
  "図": ["この図を見てください。","このずをみてください。","Regardez ce schéma."],
  "項目": ["確認する項目は五つです。","かくにんするこうもくはいつつです。","Il y a cinq rubriques à vérifier."],
  "修正": ["資料を修正しました。","しりょうをしゅうせいしました。","J’ai corrigé le document."],
  "更新": ["データを毎週更新します。","でーたをまいしゅうこうしんします。","Nous mettons les données à jour chaque semaine."],
  "最新版": ["これが資料の最新版です。","これがしりょうのさいしんばんです。","Voici la version la plus récente du document."],
  "件名": ["メールの件名を書いてください。","めーるのけんめいをかいてください。","Écrivez l’objet de l’e-mail."],
  "宛先": ["メールの宛先を確認してください。","めーるのあてさきをかくにんしてください。","Vérifiez le destinataire de l’e-mail."],
  "返答": ["まだ返答がありません。","まだへんとうがありません。","Je n’ai pas encore reçu de réponse."],
  "転送": ["このメールを部長に転送します。","このめーるをぶちょうにてんそうします。","Je transfère cet e-mail au directeur."],
  "同封": ["請求書を同封します。","せいきゅうしょをどうふうします。","Je joins la facture dans l’enveloppe."],
  "別途": ["費用は別途ご案内します。","ひようはべっとごあんないします。","Les frais vous seront indiqués séparément."],
  "早急": ["早急に対応します。","そうきゅうにたいおうします。","Nous traitons cela sans tarder."],
  "催促": ["支払いの催促が来ました。","しはらいのさいそくがきました。","Nous avons reçu une relance de paiement."],
  "訂正": ["数字を一つ訂正します。","すうじをひとつていせいします。","Je rectifie un chiffre."],
  "当社": ["当社の製品をご紹介します。","とうしゃのせいひんをごしょうかいします。","Je vous présente les produits de notre entreprise."],
  "関係者": ["関係者に連絡しました。","かんけいしゃにれんらくしました。","J’ai contacté les parties concernées."],
  "方針": ["会社の方針が変わりました。","かいしゃのほうしんがかわりました。","La ligne directrice de l’entreprise a changé."],
  "決裁": ["社長の決裁が必要です。","しゃちょうのけっさいがひつようです。","La validation du président est nécessaire."],
  "要因": ["売上が伸びた要因を調べます。","うりあげがのびたよういんをしらべます。","Nous étudions les facteurs de la hausse des ventes."],
  "数値": ["数値を確認してください。","すうちをかくにんしてください。","Vérifiez les valeurs numériques."],
  "平均": ["平均は八十点です。","へいきんははちじゅってんです。","La moyenne est de 80 points."],
  "割合": ["女性の割合が増えています。","じょせいのわりあいがふえています。","La proportion de femmes augmente."],
  "縮小": ["市場は縮小しています。","しじょうはしゅくしょうしています。","Le marché se contracte."],
  "回復": ["売上が回復しました。","うりあげがかいふくしました。","Les ventes ont repris."],
  "四半期": ["四半期ごとに報告します。","しはんきごとにほうこくします。","Nous rendons compte chaque trimestre."],
  "予測": ["来年の需要を予測します。","らいねんのじゅようをよそくします。","Nous prévoyons la demande de l’an prochain."],
  "業界": ["この業界は競争が激しいです。","このぎょうかいはきょうそうがはげしいです。","La concurrence est rude dans ce secteur."],
  "競合": ["競合の価格を調べました。","きょうごうのかかくをしらべました。","Nous avons étudié les prix des concurrents."],
  "成長率": ["市場の成長率は五％です。","しじょうのせいちょうりつはごぱーせんとです。","Le taux de croissance du marché est de 5 %."],
  "傾向": ["価格は上がる傾向にあります。","かかくはあがるけいこうにあります。","Les prix ont tendance à augmenter."],
  "仮説": ["まず仮説を立てます。","まずかせつをたてます。","Nous formulons d’abord une hypothèse."],
  "背景": ["計画の背景を説明します。","けいかくのはいけいをせつめいします。","Je vais expliquer le contexte du plan."],
  "根拠": ["この数字の根拠は何ですか。","このすうじのこんきょはなんですか。","Sur quoi repose ce chiffre ?"],
  "戦略": ["新しい戦略が必要です。","あたらしいせんりゃくがひつようです。","Il nous faut une nouvelle stratégie."],
  "経営": ["父は会社を経営しています。","ちちはかいしゃをけいえいしています。","Mon père dirige une entreprise."],
  "弱み": ["弱みは価格の高さです。","よわみはかかくのたかさです。","Le point faible, c’est le prix élevé."],
  "機会": ["市場の変化は大きな機会です。","しじょうのへんかはおおきなきかいです。","L’évolution du marché est une grande opportunité."],
  "脅威": ["新規参入は大きな脅威です。","しんきさんにゅうはおおきなきょういです。","L’arrivée de nouveaux acteurs est une menace sérieuse."],
  "付加価値": ["付加価値の高いサービスです。","ふかかちのたかいさーびすです。","C’est un service à forte valeur ajoutée."],
  "赤字": ["今年度は赤字です。","こんねんどはあかじです。","Nous sommes en déficit cette année."],
  "黒字": ["三年ぶりに黒字になりました。","さんねんぶりにくろじになりました。","Nous sommes redevenus bénéficiaires pour la première fois en trois ans."]
};
