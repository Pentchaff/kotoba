# Kotoba

Application statique pour apprendre le japonais professionnel en français. Elle couvre les kanjis, le keigo, le conseil en stratégie et les secteurs télécoms, médias et tech.

## Lancer en local

Depuis la racine du dépôt, lancez la commande suivante avec Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Ouvrez [Kotoba en local](http://127.0.0.1:8000/). Le lecteur audio charge des fichiers avec `fetch` et nécessite un serveur HTTP ou HTTPS.

## Héberger

Copiez le contenu de la racine du dépôt chez un hébergeur statique en conservant la structure des dossiers. Il n’y a ni compilation, ni clé API, ni serveur applicatif. La page d’entrée est `index.html`. Les chemins relatifs permettent aussi un hébergement dans un sous-dossier.

Pour GitHub Pages, la source à sélectionner dans **Settings → Pages** est **Deploy from a branch**, branche **main**, dossier **/ (root)**. Ce réglage rend le site accessible au public.

## Modifier le site

| Fichiers | Contenu |
| --- | --- |
| `index.html`, `more.css` | Structure et styles. Le CSS principal est dans la balise `style` du HTML. |
| `icon.svg`, `icon-180.png`, `icon-192.png` | Icône daruma : onglet, iPhone et Android |
| `path.js`, `path.css` | Parcours, leçons, bilans, révisions, série, XP, quêtes et boutique |
| `path-data.js` | Programme des sections et phrases d’exemple du parcours |
| `app.js` | Exercices libres, lexique, mises en situation et sauvegarde locale |
| `more.js` | Kanjis, keigo, questions de lecture et révisions espacées |
| `data.js`, `biz.js` | Fiches initiales et vocabulaire métier |
| `kanjis.js`, `priority.js`, `glosses.js` | Lectures, priorités et sens des mots |
| `grammar.js` | Exercices de keigo et explications |
| `sentences.js` | Texte japonais, hiragana, traductions et index audio |
| `listen.js`, `voix/` | Lecteur et pistes MP3 regroupées par fichier |

Pour corriger une traduction, cherchez la phrase japonaise dans la section `sentences` de `sentences.js`. Les deux premières valeurs sont la lecture et la traduction. Conservez les champs d’attribution. Si le texte japonais change, vérifiez aussi les références dans les exercices et la section `tracks`. Chaque entrée audio indique le numéro de fichier, la position de départ en octets et la longueur en octets. Réencoder un fichier MP3 invalide ces positions.

Pour ajouter un mot, ajoutez une ligne à la fin de `biz.js` avec le thème existant, le mot japonais, sa lecture en hiragana et le sens français. Gardez l’ordre des anciennes entrées, car la progression utilise des indices. Une entrée sans enregistrement utilise la synthèse vocale du navigateur si une voix japonaise est disponible.

## Parcours

Une leçon de vocabulaire présente généralement 4 mots (kanji, lecture, sens, phrase), puis les demande sous plusieurs formes. Un mot raté revient jusqu’à la bonne réponse. « J’ai deviné » le remet aussi en jeu. Un bilan de 3 erreurs au plus ouvre l’unité suivante et peut être tenté d’avance.

Pour ajouter une unité, ajoutez-la à la fin d’une section dans `curriculum` (`path-data.js`). La progression est enregistrée par position : ne réordonnez pas les sections ni les unités existantes. Les mots absents de `curriculum` rejoignent les sections spécialisées selon leur thème.

## Progression

Les réponses et les favoris sont enregistrés dans le navigateur sous la clé `kotoba` de `localStorage`. Ils ne sont pas inclus dans ce dépôt. Un changement de domaine crée un espace de stockage distinct. Les modifications du dépôt ne mettent pas à jour le site d’origine.

## Sources et crédits

Les données et médias tiers conservent leurs licences respectives. Les indications de niveau JLPT et les fréquences sont estimatives. Certaines lectures et traductions sont automatiques.

- [KANJIDIC2 et JMdict](https://www.edrdg.org/edrdg/licence.html) de l’EDRDG, données adaptées sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Voir aussi [Kanji Data](https://github.com/davidluzgouveia/kanji-data) et [JmdictFurigana](https://github.com/Doublevil/JmdictFurigana).
- [Tatoeba](https://tatoeba.org/) pour les phrases et traductions attribuées dans l’application, sous [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/).
- Open JTalk et voix Mei du projet MMDAgent, Nagoya Institute of Technology, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Les enregistrements ont été synthétisés, normalisés et encodés au format MP3.
- [Crédits complémentaires](credits.txt) pour la voix et les modèles de traduction.

## Small talk intelligent

Depuis Parcours, ouvre « Small talk intelligent » pour t’entraîner à répondre, nuancer et relancer. La réponse orale est autoévaluée. Les choix « À reprendre » et « À l’aise » restent séparés des notes de vocabulaire. Les phrases sont lues par la synthèse vocale japonaise du navigateur lorsqu’elle est disponible.

Les 51 conversations sont réparties en neuf thèmes. Filtre les scènes à découvrir ou à reprendre. Après une leçon de quatre mots, une invitation permet de les réutiliser directement en situation.

Les scènes de `smalltalk.js` alimentent aussi le lexique et la dernière section du parcours. Ajoute les nouvelles scènes à la fin, par groupes de trois pour conserver les unités de douze mots. Chaque scène contient quatre mots inédits et leurs exemples. Conserve les anciens titres, utilisés pour la sauvegarde.

Lance `node tests/path.cjs` depuis la racine pour vérifier la couverture du vocabulaire, les doublons et les scènes.

## Keigo et kanjis dans le parcours

Depuis le parcours, « Keigo » ouvre les 12 unités de « Keigo en situation ». Chaque leçon compare cinq intentions pour une même action. Les 76 premières fiches restent dans « Keigo approfondi ». Les 180 suivantes sont rangées par groupes de cinq dans `grammar.js`. Leurs indices sont partagés avec les exercices libres. Conserver cet ordre.

« Kanjis » ouvre les unités de 12 caractères. Chaque leçon travaille jusqu’à quatre lectures essentielles dans des mots en contexte. La sélection reprend la première lecture, celles qui atteignent 10 % des occurrences du caractère et les exceptions de `priority.js`. Les autres restent accessibles en entraînement libre. Les révisions et le niveau de maîtrise sont partagés avec cet entraînement. Une lecture travaillée peut encore nécessiter des révisions.

Après une leçon, une séance facultative peut reprendre les caractères rencontrés si des lectures sont dues ou inédites. Les leçons de conversation conservent leur mise en situation orale. La construction de ces parcours se trouve dans `skills-path.js`. Lancer `node tests/path.cjs` pour vérifier leur couverture et simuler la reprise d’une sauvegarde.

## Positionnement et production écrite

Depuis le parcours, « Évaluer mon niveau » ouvre un diagnostic de douze questions et quatre examens de cinq extraits professionnels à compléter. Chaque examen est validé en interne à partir de quatre bonnes réponses. La correction compare la réponse aux termes attendus, aux lectures disponibles et aux variantes définies dans `coaching.js`. Elle ne juge pas une rédaction libre.

Un score de 3/3 dans un domaine accélère le passage à la saisie sans choix. Le niveau de chaque fiche affine ensuite le format des rappels et des bilans. Après une erreur, le prochain rappel est guidé. Les évaluations alimentent les révisions sans donner d’XP ni valider d’unité. Seule la dernière tentative terminée de chaque évaluation est conservée dans `state.coach.results`, sans enregistrer le texte saisi.

La vue Progression classe les mots et formules ayant déjà au moins une réussite. Les anciennes réussites comptent comme reconnaissance. Une réponse saisie sans aide permet de passer en production. Pour la maîtrise durable, deux productions doivent être espacées d’au moins sept jours, avec un niveau de révision de 3 ou plus et une échéance future. Les reprises guidées ne valident pas la production. Les résultats de lecture des kanjis restent séparés.
