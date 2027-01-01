# Un seul outil. Combien de problèmes a-t-il résolus ?

[🌱 Compost · En attente de relecture par le propriétaire du jardin](../../compost/README.md) · [🔴 C · Cas de comparaison manquant](../../compost/inbox/2026-12-31/review.md#c)

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/one.md) · [🌐 15](../README.md)

↪ [Une seule page manquante peut-elle changer la réponse ?](missing.md)

🟡 [Relevez le défi avec une prime à la clé](bounty.md) · [Six arbres](matrix.md) · [Vérifiez le brouillon](contract.md)

**Trois rapports décrivent la même correction. Quelqu’un l’envoie encore et encore. Combien de résultats pouvez-vous démontrer ?**

<details>
<summary>Vérifiez vos réponses</summary>

Les rapports seuls ne suffisent pas. Si vous vérifiez que la correction a résolu un problème, comptez **1** résultat. Renvoyer la même preuve ajoute **0** résultat.

</details>

✏️ Gardez une ligne pour demain. Je m’attendais à ＿＿. J’ai vu ＿＿. L’indice qui m’a fait changer d’avis, c’est ＿＿.

[Gardez une note](note.md) · [Pouvez-vous dépenser les 70 jetons ?](reserved.md) · [🧭 Retour au guide](guide.md)

## Deux questions convenues à l’avance

💰 **Qui n’a pas reçu le bon montant ?** [Les deux montants promis](../../governance/developer-rewards/ledger/entries.csv) sont de 30 et de 100. Si un paiement est correct, laissez-le tel quel. Si les deux personnes reçoivent 60 et 70, signalez à la fois les 30 que l’une a reçus en trop et les 30 qui manquent à l’autre. Le total promis et le total versé s’élèvent chacun à 130.

🧾 **Le même reçu a-t-il été enregistré deux fois pour la même part ?** Suivez les [exemples sur papier](receipts.md). Marquez M et Q pour les réexaminer. Acceptez C, car le fractionnement a été autorisé. Acceptez E et F, car il s’agit de virements distincts qui portent le même code de transaction.

## Repérez ce qui a été perdu

| Essai | 💰 | 🧾 | Résultats démontrés |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T vérifie uniquement le total. P vérifie aussi le montant reçu par chaque personne. S donne l’alerte dès qu’un code de transaction se répète, ce qui provoque de fausses alertes pour C, E et F. R détecte les reçus attribués deux fois à la même part, mais ne vérifie que le total des montants. B réussit les deux séries de tests.

**Vous remplacez P par R. Avez-vous conservé le premier résultat ?**

<details>
<summary>Retournez pour voir la réponse</summary>

P et R démontrent chacun un résultat. Avec R, on gagne la vérification des reçus et on perd celle des montants par personne. Réunir les rapports de ces deux essais ne suffit pas à prouver qu’une seule version sait faire les deux. En passant de P à B, seule la vérification des reçus s’ajoute.

</details>

## Répétez la même correction

Indiquez qu’un rapport a été répété 100 fois. P démontre toujours un seul résultat et T reste à zéro. Nous avons seulement modifié le nombre de répétitions dans un test. Nous n’avons rien envoyé.

Masquez le résultat de l’un des exemples obligatoires de B. La question correspondante reste ouverte. Si vous présentez des observations contradictoires pour cet exemple au cours du même essai, la réponse reste contestée, même si le nombre de répétitions est très élevé. Laissez l’autre résultat visible.

[Essayez les vérifications](../../research/outcomes/ledger.test.ts) · [Découvrez la méthode de comptage](../../research/outcomes/one-result.ts)

Ces exemples supposent que la personne chargée de l’examen a déjà relié chaque rapport à une question, à une version et à un test. Ils se limitent à ces sept vérifications. ❓ Qui s’accorde à dire qu’une nouvelle question est vraiment différente ? Plusieurs personnes peuvent contribuer au même résultat. Ces décomptes ne déterminent pas la part de mérite de chacun et ne déclenchent aucun paiement.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Essayez de changer la question

Supposons que la même personne examine P, puis R, puis B. À chaque étape, comptez les questions distinctes pour lesquelles le test a été réussi au moins une fois jusque-là. Vous obtenez 1, puis 2, puis 2. Avec B, la vérification des montants par personne revient. Une période sans preuve n’a pas la même signification qu’un échec au test.

Essayez maintenant de changer la règle sur le papier. Demandez une alerte chaque fois qu’un code de transaction se répète. Sans rien changer aux réponses de T, P, S, R et B, vous obtenez les scores respectifs de 0, 1, 2, 0 et 1. S vérifie les montants par personne exactement comme P. Seule l’alerte concernant les reçus se fonde exclusivement sur le code de transaction.

**Notre propre test comporte un piège.** Dans les cinq exemples de reçus, un code se répète. Avec la nouvelle question, même une alarme qui sonne sans arrêt réussirait le test. Essayez l’[exemple I](../../governance/bounties/examples/matches.csv). Deux codes différents apparaissent. L’alarme devrait rester silencieuse.

Revenez à la question de départ. Dans Q, remplacez les deux écritures de 5 chacune par une de 6 et une de 4. Le total reste de 10. Un outil qui cherche des lignes identiques laisse désormais passer cette paire. Le même reçu reste pourtant attribué deux fois à la même part. Cherchez à comprendre pourquoi avant de conclure. Deux écritures de 6 chacune dépasseraient aussi le montant convenu de 10.
