# La même question, deux réponses

[🌱 Compost · En attente de relecture par le propriétaire du jardin](../../compost/README.md) · [🔴 B · Questions répétées au même modèle](../../compost/inbox/2026-12-31/review.md#b)

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/replay/languages/results.md) · [🌐 15](../README.md)

↪ [Les 30 derniers sont-ils arrivés ?](followup.md)

**🟡 Expérience de lecture menée en local** · [Essayez d’abord huit cas](quiz.md) · [繁體中文](../../research/outcomes/replay/languages/結果.md)

Les 30 restants ont été envoyés. Personne n’en a confirmé la réception. Les 100 ont-ils été reçus en totalité ?

Sur la fiche 154, le modèle a répondu **U** (on ne sait pas). Sur la fiche 158, il a répondu **N** (non). Ces deux fiches en chinois traditionnel étaient identiques, jusque dans les codes et l’ordre des questions. Les éléments disponibles justifient toujours la réponse **U**. Aucun fonds n’a été transféré.

## Ce que nous avons répété

Lors de la [première série](sheets.md), 117 réponses sur 120 concordaient avec le corrigé. Nous avons retenu les trois fiches présentant un écart et soumis chacune d’elles au modèle huit fois de plus. L’anglais a également servi de référence pour les décalages décrits ci-dessous. Gardez les résultats de la première série à part.

| Fiche d’origine reprise à l’identique | Question | Corrigé | Première réponse | Réponse identique à la première |
| --- | ---: | --- | --- | ---: |
| Chinois traditionnel | 5 | U | N | 8/8 |
| Allemand | 4 | N | Y | 8/8 |
| Thaï | 5 | U | N | 8/8 |

Lors des répétitions des fiches d’origine, ces trois questions totalisent 24 écarts avec le corrigé. Cinq autres écarts sont apparus ailleurs sur les mêmes fiches. Une réponse peut rester constante sans pour autant tenir compte des éléments disponibles.

## Ce qui a changé

Nous avons enregistré le [protocole](order.md), [l’ordre des fiches](../../research/outcomes/replay/languages/design.ts) et la [méthode de décompte](../../research/outcomes/replay/languages/analysis.ts) avant de recueillir les nouvelles réponses. Chaque bloc de décalages porte sur quatre versions et huit questions. Dans chaque version, on compare huit dispositions dans lesquelles les questions se déplacent avec leur code et huit autres dans lesquelles seuls les codes changent. Les deux types d’essais alternent selon le protocole.

| Lot | Fiches | Réponses conformes au corrigé | Écarts | Réponses manquantes | Réponses invalides |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fiches d’origine répétées | 24 | 163 | 29 | 0 | 0 |
| Bloc de décalages 1 | 64 | 478 | 34 | 0 | 0 |
| Bloc de décalages 2 | 64 | 484 | 28 | 0 | 0 |
| Bloc de décalages 3 | 64 | 486 | 26 | 0 | 0 |
| Toutes les nouvelles fiches | 216 | 1 611 | 117 | 0 | 0 |

Sur 216 réponses par question, les nombres d’écarts avec le corrigé pour les questions 1 à 8 étaient respectivement de **0, 1, 0, 51, 56, 9, 0, 0**. La question 4 vérifie qui a reçu quoi. La question 5 porte sur un transfert dont l’issue reste incertaine. La question 6 demande si la personne a choisi l’anonymat.

| Comparer les réponses à une même question dans une même version | Groupes présentant plusieurs réponses distinctes | Ce qui a été comparé |
| --- | ---: | --- |
| Requête intégralement identique | 29/504 | Chacune des 63 requêtes distinctes comporte 8 questions |
| Même fiche de départ dans un bloc | 1/96 | Deux exemplaires par question, par version et par bloc |
| Décaler les questions avec leurs codes | 10/96 | Huit positions par question, par version et par bloc |
| Décaler les codes | 12/96 | Huit codes par question, par version et par bloc |

Ces groupes se recoupent et n’offrent pas tous le même nombre d’occasions d’observer un changement. N’additionnez pas les lignes et ne classez pas les causes d’après ces proportions. Les 29 groupes où la réponse varie et les 29 écarts avec le corrigé sur les fiches d’origine répétées mesurent deux choses différentes.

La prédiction selon laquelle les réponses resteraient constantes ne s’est pas vérifiée. Sous un seul et même nom de modèle local, Qwen3.8 Flash Next, nous avons obtenu des réponses différentes même lorsque la fiche restait identique. Les paramètres d’échantillonnage et le fonctionnement du cache sont inconnus. Nous ignorons aussi si les réponses sont indépendantes. Ces observations ne permettent pas de savoir pourquoi une réponse a changé, comment des personnes interpréteraient la question ou qui devrait recevoir une récompense.

[Les 1 728 étiquettes enregistrées](../../research/outcomes/replay/languages/repeated.tsv) · [Questions](../../research/outcomes/replay/languages/questions.tsv) · [Corrigé](../../research/outcomes/replay/languages/key.tsv) · [Vérifications](../../research/outcomes/repeated.test.ts)
