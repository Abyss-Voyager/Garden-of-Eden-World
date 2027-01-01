# Que faire si un nouveau test invalide le premier résultat ?

[📚 Guide de lecture](guide.md) · [English](../../governance/bounties/balance-check.md) · [🌐 15](../README.md)

↪ [Qu’avons-nous promis ?](promise.md)

**🟡 Exercice sur papier · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Version initiale](contract.md) · [Six vérifications](matrix.md)

[Essayez de rapprocher les reçus](receipts.md) · Les totaux ci-dessous ne permettent de repérer ni un changement de bénéficiaire ni la réutilisation d’un reçu dans un autre registre.

> **Il reste 30 dans la boîte. Une meilleure réponse arrive. Peut-on promettre 100 de plus ?** Il manque 70. Trouver une meilleure réponse ne remet pas d’argent dans la boîte.

Cette page précise les limites de deux affirmations de la version 0.1. Le calcul simplifié du solde suppose que l’issue de chaque transfert est connue. L’exemple de remboursement suppose qu’aucun versement n’a encore été effectué. Aucun des deux exemples ne dit quoi faire lorsqu’une contestation aboutit. Cet exercice n’entraîne aucun mouvement de fonds.

## 🟡 Suivez le parcours de l’argent

Chaque ligne montre où se trouvent les **mêmes 100 unités** à un moment donné, pour un seul actif et une seule prime. On suppose qu’il n’y a ni frais ni sommes récupérées. Partez de la ligne où 70 ont été versés. Essayez chaque scénario séparément. N’additionnez jamais les lignes.

| Cas | Montant encore dans la boîte | Transfert à l’issue incertaine | Montant reçu à titre individuel | Montant reçu par les communs | Montant restitué aux financeurs |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · Réception de 80 et de 20 | 100 | 0 | 0 | 0 | 0 |
| B · Réception de 70 | 30 | 0 | 70 | 0 | 0 |
| C · Envoi des 30 restants, issue incertaine | 0 | 30 | 70 | 0 | 0 |
| D · Échec confirmé, les 30 sont de nouveau comptabilisés dans la boîte | 30 | 0 | 70 | 0 | 0 |
| E · Réception des 30 restants confirmée | 0 | 0 | 100 | 0 | 0 |
| F · Après B, le premier résultat est invalidé | 30 | 0 | 70 | 0 | 0 |
| G · En partant de A, personne ne remplit les critères avant la clôture et rien ne reste en suspens | 0 | 0 | 0 | 0 | 100 |
| H · En partant de A, les communs ont reçu la part validée d’un contributeur dont l’absence de carte est confirmée | 0 | 0 | 0 | 100 | 0 |

Pour chaque ligne, additionnez les cinq colonnes. Chaque unité ne doit figurer que dans une seule colonne. En C, le zéro signifie qu’il n’y a pas d’**autre** somme à répartir. Il ne dit rien du solde affiché à cet instant par le portefeuille. Attendez des preuves avant de réessayer ou de rembourser. L’absence de reçu ne prouve à elle seule ni l’échec ni la réussite du transfert. D et E sont deux issues possibles de C.

Faites un rapprochement distinct pour chaque prime, chaque réseau et chaque actif. Même si 70 sont en attente dans le même portefeuille au titre d’une autre prime, ils ne peuvent pas combler cet écart. Vérifiez le montant et la destination de chaque transfert. Si des fonds sont récupérés par la suite, vérifiez cet encaissement et consignez-le à part en le reliant au paiement initial.

## 🟡 Mêmes chiffres, droits différents

| Qu’est-ce qui a changé après B ? | Quelles conclusions peut-on tirer ? | Quelles questions restent en suspens ? |
| --- | --- | --- |
| La personne qui a trouvé la solution remplit toujours les critères et le résultat reste valide | Il reste 30 à verser. Avant d’autoriser le paiement, vérifiez si un transfert est encore en suspens. | Qui peut débloquer cette somme ? |
| Les preuves à l’appui du premier résultat ne tiennent plus | Les 70 ont bien été reçus. Rattachez la correction au constat initial. Gardez les 30 restants en attente le temps de l’examen. | Quelqu’un a-t-il droit aux 30 ? Si oui, qui ? |
| Une autre solution réussit le test | Une nouvelle demande de 100 ne pourrait être couverte par les 30 restants. Il manquerait 70. Consignez cette demande séparément des récompenses déjà financées. | Il reste à trancher la question des conditions initiales, d’une éventuelle récupération des fonds, des pertes et de tout nouveau financement. |
| Un portefeuille a été perdu | La perte d’accès ne suffit pas à prouver que la personne n’a pas de carte. En cas de doute, gardez sa part en attente. | Quelle date sert à déterminer l’admissibilité ? Comment rétablir l’accès ? |

**Distinguez les fonds disponibles, les droits à paiement et le pouvoir de décision.** Les 70 restent inscrits au registre même si la première solution perd la reconnaissance qui lui avait été accordée. Un droit à paiement peut exister même si les fonds sont insuffisants. Cet exercice n’annule aucun droit, n’autorise aucun second paiement, n’impose aucun remboursement et ne répartit pas les 30 restants entre les financeurs. Personne ne touche aux communs protégés.

## 🟡 Chaque objection a-t-elle une incidence sur ce paiement ?

Imaginez une autre tâche pour laquelle les mêmes 30 restent à verser. Le test porte sur la promesse d’acheminer l’eau au plus tard à l’aube **si le courant est disponible**. Chacun peut présenter des preuves, même un nouvel arrivant sans jetons.

| Preuves | Effet sur ce test | Montant supplémentaire bloqué à la suite de ce signalement |
| --- | --- | ---: |
| Aucune arrivée d’eau de toute la nuit, alors que le courant était disponible et les conditions convenues réunies | Réexaminez le test d’arrivée d’eau. Gardez le solde impayé en suspens pendant l’examen. | 30 |
| Aucune arrivée d’eau pendant une coupure de courant, en dehors des conditions convenues | Notez qu’il reste à étudier la résistance aux pannes. Ce constat ne contredit pas la promesse, qui portait sur des conditions plus restreintes. | 0 |
| Copie d’un signalement ayant déjà reçu une réponse, sans élément nouveau | Rattachez cette copie à la décision précédente. Refaites la vérification si une condition ou une observation a changé. | 0 |

L’absence de nouveau blocage ne débloque aucun fonds. Les blocages antérieurs restent en vigueur. Si la pertinence du signalement est elle-même incertaine, précisez quelle affirmation est contestée et demandez un examen. Notez qui attend, depuis quand, quelles preuves manquent et quand le dossier sera réexaminé. Le seul écoulement du temps ne permet pas de juger les preuves.

❓ Qui décide si le signalement est pertinent ? Qui peut contester cette décision et dans quel délai faut-il répondre ? Comment une personne sans ressources peut-elle participer en attendant ? Quels risques reviennent au sponsor, à la personne qui a trouvé la solution ou à un tiers qui accepte de les assumer ? Ces questions restent ouvertes.

[Vérifier les chiffres](../../governance/bounties/settlement-examples.csv) · [Proposer un autre cas](CONTRIBUTING.md)
