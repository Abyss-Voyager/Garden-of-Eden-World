# La réponse change-t-elle selon la langue ?

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/replay/languages/README.md) · [🌐 15](../README.md)

↪ [Huit questions. Que pouvons-nous en déduire ?](quiz.md) · [La même question, deux réponses](results.md)

**🟡 Exercice de lecture** · [Exemple précédent](evidence.md) · [Langues](../README.md)

Lisez les [questions](../../research/outcomes/replay/languages/questions.tsv) avant d’ouvrir le [corrigé](../../research/outcomes/replay/languages/key.tsv). Choisissez une étiquette pour chaque cas.

| Étiquette | Éléments de preuve |
| --- | --- |
| Y | Ils étayent l’affirmation |
| N | Ils contredisent l’affirmation |
| U | Ils ne suffisent pas pour conclure |
| C | Les documents se contredisent |

## Protocole de la deuxième vérification

Pour le [premier exercice](../../research/outcomes/replay/questions.tsv), le corrigé et les réponses ont été publiés dans la même révision. Cette révision seule ne permet pas de savoir si le corrigé a été enregistré avant les réponses. Ici, les questions et le corrigé sont enregistrés dans une révision distincte, avant les réponses.

Utilisez les mêmes huit cas fictifs dans les 15 versions de lecture. Le chinois est présenté dans deux systèmes d’écriture. Demandez une première série d’étiquettes par version, avec les mêmes consignes en anglais. Faites varier l’ordre des questions et leurs codes. Fournissez les questions et les quatre étiquettes sans dévoiler le corrigé. Enregistrez la première réponse. Laissez visibles les réponses manquantes ou mal formatées. Après la dernière réponse, comparez les étiquettes au corrigé. Signalez les omissions et les écarts pour chaque question. Ne comptez jamais une deuxième tentative comme la première.

Selon notre prédiction, les mêmes éléments de preuve devraient donner la même étiquette dans chaque version. Tout écart justifie de vérifier la formulation, l’ordre et l’interprétation. Une concordance dans un exercice de cette taille ne garantit ni la qualité de la traduction, ni la neutralité, ni l’équité des tarifs de rémunération. Les cas sont fictifs et ne font intervenir ni personnes réelles ni argent réel.

## Résultats des 15 premières fiches

[Premières réponses, écarts compris](../../research/outcomes/replay/languages/first-responses.tsv) · [Vérifier les lignes](../../research/outcomes/languages.test.ts) · [Comparaison suivante](order.md)

Un seul modèle local, Qwen3.8 Flash Next, a répondu une fois pour chaque version. Les huit questions étaient accompagnées des [mêmes consignes en anglais](order.md), mais leur ordre et leurs codes variaient. Le fichier des questions et le corrigé figurent dans [une révision antérieure](../../EDITION.md#key). Nous avons envoyé les consignes et les questions sans joindre le corrigé. La révision établit l’ordre d’enregistrement des fichiers. Elle ne permet pas de savoir ce qu’un lecteur avait déjà vu.

| Question | Corrigé | Première réponse | Pourquoi c’est important |
| --- | --- | --- | --- |
| 4 · Allemand | N | Y | Le total de 60 + 70 est le même que celui de 30 + 100. Les montants reçus par les deux personnes sont pourtant tous deux incorrects. |
| 5 · Chinois traditionnel | U | N | Les 30 restants sont peut-être arrivés. Il manque une observation pour le savoir. |
| 5 · Thaï | U | N | Ignorer si un transfert a eu lieu ne justifie pas non plus de le refaire. |

Les réponses concordaient avec le corrigé pour la question 4 dans 14 versions sur 15 et pour la question 5 dans 13 sur 15. Pour chacune des questions 1, 2, 3, 6, 7 et 8, elles concordaient dans 15 versions sur 15. Les 120 étiquettes étaient lisibles, avec 117 concordances et 3 écarts. La prédiction ne s’est pas vérifiée. La formulation, l’ordre et les codes ayant varié ensemble, cette première série ne permet pas d’en déterminer la cause. Ces réponses proviennent du modèle. Il n’y a eu ni évaluation humaine indépendante ni paiement.
