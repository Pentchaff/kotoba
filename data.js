const topics = [
  "Kanjis business",
  "Keigo",
  "Conseil en stratégie",
  "Télécoms & tech",
  "Médias & numérique",
  "Finance & M&A",
];
const data =
  `業績|ぎょうせき|Résultats de l’entreprise|上期の業績は予想を上回りました。
売上高|うりあげだか|Chiffre d’affaires|売上高は前年比で５％増加しました。
見通し|みとおし|Perspectives|来期の見通しは依然として不透明です。
進捗|しんちょく|Avancement|案件の進捗を共有します。
承認|しょうにん|Approbation|取締役会の承認が必要です。
見積書|みつもりしょ|Devis|明日までに見積書を提出します。
取引先|とりひきさき|Partenaire commercial|主要な取引先を訪問しました。
契約締結|けいやくていけつ|Signature du contrat|契約締結に向けて交渉を進めています。
議事録|ぎじろく|Compte rendu de réunion|議事録をお送りします。
懸念事項|けねんじこう|Point de préoccupation|懸念事項を整理しましょう。
施策|しさく|Mesure à mettre en œuvre|解約を防ぐ施策を検討します。
乖離|かいり|Écart, divergence|計画と実績の乖離が拡大しています。
概算|がいさん|Estimation approximative|概算で一億円です。
稟議|りんぎ|Circuit interne d’approbation|社内で稟議を通す必要があります。
採算性|さいさんせい|Viabilité économique|新規事業の採算性を検証します。
為替|かわせ|Change monétaire|為替の影響を除いて比較します。
販路|はんろ|Canal de distribution|国内の販路を拡大します。
枠組み|わくぐみ|Cadre, structure|提携の枠組みを決めます。
優先順位|ゆうせんじゅんい|Ordre de priorité|課題に優先順位を付けます。
抜本的|ばっぽんてき|Radical, de fond|抜本的な見直しが必要です。
#
拝見いたしました|はいけんいたしました|J’ai consulté votre document|先ほど資料を拝見いたしました。|ご覧になりました|見る devient 拝見する pour ta propre action. ご覧になる valorise le regard du client.
伺います|うかがいます|Je me rendrai chez vous|明日、御社に伺います。|いらっしゃいます|伺う exprime humblement ton déplacement vers le client.
おっしゃいました|おっしゃいました|Vous avez dit|先ほどおっしゃいましたね。|申し上げました|おっしゃる élève la personne qui parle. 申し上げる concerne ta propre parole.
ご覧ください|ごらんください|Veuillez regarder|次のページをご覧ください。|拝見してください|Le client regarde. Choisis la forme honorifique de 見る.
存じております|ぞんじております|Je suis au courant|その件は存じております。|ご存じです|Pour une information que tu connais, emploie 存じる. Pour une personne, 存じ上げる.
承知いたしました|しょうちいたしました|Bien compris, je m’en charge|日程変更の件、承知いたしました。|了解したよ|Une réponse formelle qui accuse réception de la demande.
お送りいたします|おおくりいたします|Je vous enverrai le document|本日中に資料をお送りいたします。|お送りになります|お + radical + いたす présente humblement ton action.
いらっしゃいますか|いらっしゃいますか|Votre responsable est-il présent ?|ご担当の方はいらっしゃいますか。|おりますか|Pour la présence du responsable du client, élève le sujet avec いらっしゃる.
申し上げます|もうしあげます|Je vous exprime mes remerciements|心より御礼申し上げます。|おっしゃいます|御礼申し上げます est une formule de remerciement soutenue.
弊社|へいしゃ|Notre société, face au client|弊社の田中がご説明いたします。|御社|Présente modestement ton entreprise. En externe, omets さん pour tes collègues.
御社|おんしゃ|Votre société, à l’oral|御社の強みは何でしょうか。|弊社|En réunion, emploie 御社 pour parler de l’entreprise en face.
貴社|きしゃ|Votre société, à l’écrit|貴社のご提案を拝見しました。|当社|Dans une lettre, 貴社 désigne le destinataire et 当社 ta société.
お時間をいただけますか|おじかんをいただけますか|Pourriez-vous me consacrer un moment ?|少しお時間をいただけますか。|時間をくれる？|いただく place le locuteur en position de recevoir une faveur.
差し支えなければ|さしつかえなければ|Si cela ne vous gêne pas|差し支えなければ、予算をお聞かせください。|おかげさまで|Atténue une question sensible, par exemple sur le budget.
恐れ入りますが|おそれいりますが|Excusez-moi de vous solliciter|恐れ入りますが、ご確認をお願いいたします。|かしこまりました|Introduis poliment une demande qui implique un effort.
いたしかねます|いたしかねます|Je ne pourrai malheureusement pas le faire|本日中の対応はいたしかねます。|いたします|Le suffixe かねる exprime une difficulté qui vaut ici refus poli.
お待たせいたしました|おまたせいたしました|Merci d’avoir patienté|大変お待たせいたしました。|お待ちしております|La première formule reconnaît le délai imposé. La seconde indique que tu attends.
申します|もうします|Je me présente par mon nom|田中と申します。|おっしゃいます|と申します est la formule humble de présentation.
お越しになります|おこしになります|Le client viendra|明日、先方の社長がお越しになります。|参ります|Pour la venue du dirigeant du client, emploie le registre honorifique.
おります|おります|Notre directeur se trouve au bureau|部長の佐藤は社内におります。|いらっしゃいます|Face au client, ton directeur appartient à ton groupe. Reste humble.
#
市場規模|しじょうきぼ|Taille de marché|市場規模を需要側から推計します。
仮説検証|かせつけんしょう|Validation des hypothèses|仮説検証のために顧客に話を聞きます。
論点|ろんてん|Question clé à trancher|本日の論点は三つあります。
経営戦略|けいえいせんりゃく|Stratégie d’entreprise|経営戦略を見直す時期です。
競争優位性|きょうそうゆういせい|Avantage concurrentiel|競争優位性の源泉は何ですか。
参入障壁|さんにゅうしょうへき|Barrière à l’entrée|初期投資が参入障壁となっています。
市場占有率|しじょうせんゆうりつ|Part de marché|市場占有率は２割に達しました。
成長余地|せいちょうよち|Potentiel de croissance|法人向け事業には成長余地があります。
事業計画|じぎょうけいかく|Plan d’affaires|事業計画の前提を確認します。
前提条件|ぜんていじょうけん|Hypothèses de départ|前提条件をそろえて比較します。
感度分析|かんどぶんせき|Analyse de sensibilité|単価を変えて感度分析を行います。
示唆|しさ|Enseignement à tirer|調査結果から得られた示唆を共有します。
実行可能性|じっこうかのうせい|Faisabilité|各案の実行可能性を評価します。
意思決定|いしけってい|Prise de décision|経営陣の意思決定を支援します。
相乗効果|そうじょうこうか|Synergies|統合による相乗効果を試算しました。
顧客基盤|こきゃくきばん|Base de clientèle|既存の顧客基盤を活用します。
中期経営計画|ちゅうきけいえいけいかく|Plan stratégique à moyen terme|中期経営計画を策定します。
差別化|さべつか|Différenciation|品質で差別化を図ります。
撤退|てったい|Retrait d’un marché|不採算事業からの撤退を検討します。
年平均成長率|ねんへいきんせいちょうりつ|Taux de croissance annuel composé|年平均成長率は５％と見込んでいます。
#
解約率|かいやくりつ|Taux de résiliation|解約率が前月より低下しました。
通信事業者|つうしんじぎょうしゃ|Opérateur télécom|通信事業者３社を比較します。
基地局|きちきょく|Station de base|地方で基地局を増設します。
光回線|ひかりかいせん|Ligne fibre optique|光回線の契約数が伸びています。
加入者数|かにゅうしゃすう|Nombre d’abonnés|加入者数は横ばいです。
普及率|ふきゅうりつ|Taux de pénétration|世帯普及率は８割を超えました。
周波数帯|しゅうはすうたい|Bande de fréquences|新たな周波数帯を利用します。
通信速度|つうしんそくど|Débit de transmission|混雑時は通信速度が低下します。
設備投資|せつびとうし|Investissements en équipements|基地局への設備投資を抑えます。
稼働率|かどうりつ|Taux d’utilisation|データセンターの稼働率が上昇しました。
消費電力|しょうひでんりょく|Puissance électrique consommée|冷却設備の消費電力を削減します。
回線卸売|かいせんおろしうり|Vente en gros de lignes|回線卸売の条件を見直します。
契約者当たり平均収入|けいやくしゃあたりへいきんしゅうにゅう|Revenu moyen par abonné|契約者当たり平均収入が伸びています。
共同利用|きょうどうりよう|Mutualisation|鉄塔の共同利用を進めます。
通信障害|つうしんしょうがい|Incident réseau|通信障害の原因を調査中です。
冗長化|じょうちょうか|Mise en redondance|電源の冗長化が必要です。
遅延|ちえん|Latence|通信の遅延を最小限に抑えます。
受電容量|じゅでんようりょう|Capacité électrique de raccordement|受電容量が拡張の制約となります。
法人向け|ほうじんむけ|Destiné aux entreprises|法人向けサービスを強化します。
純増数|じゅんぞうすう|Ajouts nets|契約の純増数が減少しました。
#
動画配信|どうがはいしん|Diffusion de vidéos en ligne|動画配信市場は拡大しています。
広告収入|こうこくしゅうにゅう|Recettes publicitaires|広告収入が落ち込みました。
視聴率|しちょうりつ|Taux d’audience|番組の視聴率が上がりました。
定額制|ていがくせい|Tarification forfaitaire|定額制に移行します。
課金|かきん|Facturation|利用量に応じて課金します。
継続率|けいぞくりつ|Taux de rétention|初月の継続率が課題です。
顧客獲得費用|こきゃくかくとくひよう|Coût d’acquisition client|顧客獲得費用が増加しました。
配信権|はいしんけん|Droits de diffusion en ligne|試合の配信権を取得しました。
利用者数|りようしゃすう|Nombre d’utilisateurs|月間利用者数を公表しました。
生成ＡＩ|せいせいえーあい|IA générative|生成ＡＩで業務を効率化します。
業務効率化|ぎょうむこうりつか|Optimisation des opérations|業務効率化を進めています。
情報漏洩|じょうほうろうえい|Fuite de données|情報漏洩を防ぐ仕組みが必要です。
#
買収|ばいしゅう|Acquisition d’une entreprise|買収の目的を明確にします。
企業価値|きぎょうかち|Valeur d’entreprise|企業価値を算定します。
営業利益|えいぎょうりえき|Résultat opérationnel|営業利益は前年の２倍です。
粗利益|あらりえき|Marge brute en valeur|粗利益を売上高で割ります。
固定費|こていひ|Coûts fixes|固定費を削減します。
変動費|へんどうひ|Coûts variables|変動費は販売量に応じて変わります。
損益分岐点|そんえきぶんきてん|Seuil de rentabilité|来年には損益分岐点を超える見込みです。
資金調達|しきんちょうたつ|Levée de fonds, financement|資金調達の手段を検討します。
投資回収期間|とうしかいしゅうきかん|Délai de retour sur investissement|投資回収期間は５年です。
有利子負債|ゆうりしふさい|Dette financière portant intérêt|有利子負債を圧縮します。
運転資本|うんてんしほん|Fonds de roulement|運転資本の変動を分析します。
出資比率|しゅっしひりつ|Part du capital détenue|出資比率を引き上げます。`
    .split("\n#\n")
    .flatMap((s, t) => s.split("\n").map((r) => ({ t, a: r.split("|") })))
    .map((o, i) => ({ ...o, i }));
