# Quand l’ordre des questions ou leur code change

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/replay/languages/order-plan.md) · [🌐 15](../README.md)

↪ [La même question, deux réponses](results.md)

**🟡 Étude complémentaire décidée après [la première série](sheets.md)** · [Fiche de questions](../../research/outcomes/replay/languages/questions.tsv)

Dans la première série, les réponses du modèle ne concordaient pas avec le corrigé dans trois versions. Les écarts se concentraient sur les deux mêmes types de questions. Le texte, le code, la position et les questions voisines variaient simultanément. Étudions séparément deux de ces variations. Cela ne permet pas d’isoler l’effet d’une langue dans son ensemble.

## Protocole fixé avant la collecte des nouvelles réponses

Reprenez exactement les huit questions de chaque version, les mêmes consignes en anglais reproduites ci-dessous et le même identifiant de modèle local, Qwen3.8 Flash Next. Les trois versions présentant un écart ont été choisies après constatation des écarts. L’anglais sert de référence. Suivez l’ordre en, zh-Hant, de, th. Ne regroupez aucune de ces réponses avec celles de la première série.

> Classez chaque question fictive en vous fondant uniquement sur les éléments de preuve qu’elle présente. Traitez chaque question comme un cas distinct. Répondez Y si les éléments étayent l’affirmation de la question, N s’ils la contredisent, U s’ils ne suffisent pas à savoir ce qui s’est passé et C si les documents se contredisent à propos du même événement. Ne supposez jamais de faits qui ne sont pas mentionnés. Renvoyez uniquement un objet JSON dont les clés sont les codes des questions et dont chaque valeur est une chaîne de caractères contenant la seule lettre de l’étiquette choisie. Aucune explication ni aucun bloc de code.

1. Attribuez aux questions 1 à 8 les codes `B4 G2 W8 D5 Z1 K7 P9 S3` dans cet ordre. Formez des paires en associant le code de chaque question à son texte. Sans décalage, cette disposition sert de référence.
2. **Ordre seul**. Décalez les huit paires de 0 à 7 places vers la gauche, de façon circulaire. Chaque question garde son code et occupe tour à tour toutes les positions.
3. **Codes seuls**. Gardez les questions dans l’ordre de leur numéro. Décalez la liste des codes de 0 à 7 places vers la gauche, de façon circulaire. Chaque question reçoit tour à tour tous les codes et reste à sa place.
4. Pour chaque décalage, testez d’abord l’ordre puis les codes, en parcourant les quatre versions à chaque étape. Les deux essais sans décalage répètent délibérément la même requête une fois par version. Un écart peut donc survenir sans qu’on ait modifié l’ordre ou les codes. On obtient 64 requêtes et 512 étiquettes. Par version, les deux essais de référence comptent pour deux observations, mais pour une seule entrée distincte.
5. Envoyez une requête par fiche. Faites suivre les consignes d’un saut de ligne puis d’un objet JSON compact dont les clés suivent l’ordre indiqué. Ne joignez ni fichier, ni étiquette du corrigé, ni réponse antérieure. Conservez la première réponse à chaque requête. Comptez toute étiquette absente comme manquante. Classez les réponses impossibles à analyser et les étiquettes non conformes comme invalides. Signalez les séries incomplètes. Ne les remplacez jamais par un nouvel essai.

**Prédictions.** Pour chaque question, comparez les réponses au corrigé existant et entre elles. Signalez les écarts par question, les étiquettes manquantes ou invalides, tout changement quand seul l’ordre ou seuls les codes varient, ainsi que toute différence entre les essais de référence répétés. Si ces détails sont sans effet, la réponse devrait rester la même pour tous les décalages. Tout changement mérite un examen. Même en l’absence d’écart, la formulation et les autres causes non testées resteraient à examiner. Huit questions et un seul modèle ne suffisent ni à classer les langues ni à décider qui mérite une récompense.

## Ajout avant toute réponse à l’étude complémentaire

Les 15 premières versions présentaient huit dispositions différentes. Une même question pouvait occuper la même position et porter le même code dans deux versions, tout en recevant des réponses différentes. Nous allons d’abord soumettre à nouveau, à l’identique, les fiches d’origine qui présentaient un écart. Nous effectuerons ensuite la comparaison des 64 fiches trois fois au total. Conservez le protocole initial et présentez séparément les résultats du premier bloc.

| Lot | Fiches | Étiquettes | Qu’est-ce qui reste constant ? |
| --- | ---: | ---: | --- |
| Requêtes d’origine, huit séries dans l’ordre zh-Hant, de, th | 24 | 192 | Le texte, les consignes, le code et la position de chaque question d’origine |
| Comparaison initiale avec les 64 fiches ci-dessus | 64 | 512 | Un facteur à la fois |
| Deux répétitions supplémentaires de cette comparaison | 128 | 1 024 | Requêtes identiques à celles du premier bloc |

[L’ordre exact et les étiquettes](../../research/outcomes/replay/languages/design.ts) définissent 216 nouvelles requêtes et 1 728 cases à remplir. Une réponse vide compte comme manquante. Un JSON mal formé ou une clé en double invalide toute la fiche. Sur une fiche bien formée, un code absent correspond à une réponse manquante et une étiquette au mauvais format est invalide. Signalez ces cas séparément. Un écart avec le corrigé suppose une étiquette lisible. Dans chaque version, comparez les réponses à une même question en incluant les deux essais de référence. Distinguez les variations observées pour des requêtes identiques de celles observées entre requêtes différentes. Des entrées identiques ou des appels répétés au même modèle ne représentent pas des personnes indépendantes.

L’interface locale indique le nom du modèle. Nous n’avons pu vérifier ni la température d’échantillonnage, ni la graine aléatoire, ni le fonctionnement du cache. L’indépendance des réponses n’est pas garantie. Une réponse différente après un décalage ne prouve pas que ce décalage en soit la cause. Signalez tous les écarts, même s’ils infirment la prédiction. Conservez les trois écarts initiaux tels quels. Ces résultats n’entraînent aucune décision concernant des personnes ou des paiements.

**Ce que signifie « première ».** Lors de la première série, nous avons enregistré une tentative de l’agent local pour chacune des 15 fiches. Nous avons conservé le JSON renvoyé par l’interface locale. Le texte extérieur au JSON extrait n’est pas disponible. Pour la nouvelle comparaison, n’acceptez que le même identifiant d’agent et une seule tentative. Si l’interface ne peut fournir la réponse, consignez son erreur séparément. Comptez une réponse illisible comme invalide et une réponse vide sans erreur signalée comme manquante. Si l’exécution s’interrompt, conservez toutes les fiches disponibles.
