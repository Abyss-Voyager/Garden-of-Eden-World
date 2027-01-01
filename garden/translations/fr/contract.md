# Un contrat intelligent central pour le Jardin

[📚 Guide de lecture](guide.md) · [English](../../governance/core-contract.md) · [🌐 15](../README.md)

↪ [Qu’avons-nous promis ?](promise.md) · [Deux heures de calcul réservées. Combien pouvez-vous en utiliser ?](compute.md) · [Un seul outil. Combien de problèmes a-t-il résolus ?](one.md)

[🟡 La formule courte suppose que tous les virements ont un statut connu. Un autre exemple traite les fonds en transit.](balance.md)

**🟡 Version soumise à discussion 0.1** · [繁體中文](../../社區規則/伊甸園核心智能合約草案.md) · [Prime](bounty.md) · [Six arbres](matrix.md) · [Registre](ledger.md)

> **Une personne a déjà reçu 70 jetons sur 100. Quel montant peut-on lui verser ensuite ?** Au maximum 30. Si le solde est contesté, ne versez rien de plus tant que le litige n’est pas réglé.

Imaginez une boîte munie d’une serrure et d’un carnet de reçus. La boîte sait compter ce qu’elle contient. Il faut tout de même que quelqu’un vérifie si l’eau est arrivée au verger. Ce document présente un fonctionnement possible. Aucun contrat, portefeuille, jeton ou paiement n’a été activé.

## Qui fait quoi ?

| Où | Responsabilité | Ce qui ne peut pas déclencher un paiement à lui seul |
| --- | --- | --- |
| GitHub | Décrivez le problème, publiez les tests d’acceptation et conservez la version soumise. | L’ouverture de tickets, l’envoi de modifications ou la fusion de code. |
| Communauté et IA | Avant le début des travaux, la communauté fixe le niveau de preuve requis, la manière de mesurer les avantages obtenus et la méthode de répartition. L’IA aide à comparer les résultats et à relever les objections formulées par les six arbres. | Un vote, une note attribuée par l’IA, l’accord d’un responsable ou une signature sans preuve à l’appui. |
| Contrat central | Vérifiez les conditions convenues, l’autorisation, les fonds disponibles, l’admissibilité et les parts restant à payer. Enregistrez les mouvements de fonds effectifs. | Une promesse de versement, une deuxième copie d’un reçu ou la fin d’un compte à rebours. |

Un [contrat Ethereum](https://ethereum.org/en/developers/docs/smart-contracts/) a besoin d’une transaction pour s’exécuter. Il faut lui transmettre les [données externes](https://ethereum.org/en/developers/docs/oracles/). La personne qui soumet une évaluation présente une affirmation que le contrat peut confronter à ses règles. La signature en identifie la source. Les autres doivent toujours pouvoir reproduire le test.

**Si cent envois de code produisent un seul résultat utile et vérifié, ce résultat n’est inscrit qu’une fois.** Plusieurs personnes peuvent y avoir contribué. Leurs frais de calcul ne changent rien au mérite qui leur revient. Une tentative infructueuse ne peut étayer un constat distinct que si elle répond à une autre question au moyen d’un test qui lui est propre.

## 🟡 Une prime, deux issues possibles

Un demandeur dépose 80 jetons et une autre personne ajoute 20 jetons du même actif. Supposons qu’il n’y ait aucuns frais. Il faut repérer un paiement versé à la mauvaise personne dans un [registre de test](bounty.md). **Le montant de 130 fait partie des données de test. La prime est de 100.**

| Étape | Ce qui change | Montant encore détenu |
| --- | --- | ---: |
| Ouvrir `B-01` selon les conditions `v1` | Fixez les conditions et l’échéance. Seuls 80 jetons ont été reçus. Les 20 promis sont inscrits à part. | 80 |
| Compléter le financement | Les 20 jetons arrivent. Rattachez les deux relevés de transfert à cet unique dépôt. | 100 |
| Examen | Trois tickets décrivent un seul correctif. Testez les cas de paiements corrects et incorrects. Conservez les objections avec les preuves. | 100 |
| A · Accepter `O-01` | Dans cet exemple, la totalité de la prime revient à une seule personne admissible qui a résolu le problème. Inscrivez 100 jetons à lui verser. | 100 |
| A · Effectuer un paiement partiel | Confirmez la réception de 70 jetons. Une seconde présentation du même reçu ne change rien. | 30 |
| A · Contestation | Bloquez les 30 jetons contestés, même après l’échéance. Les 30 derniers jetons ne pourront être versés qu’une fois la contestation levée et à condition que la demande reste valable. | 30 → 0 |
| B · Autre scénario, aucun résultat ne remplit les critères | Repartez de la ligne de l’examen. À l’échéance, il n’y a ni résultat accepté, ni examen en attente ou en cours, ni contestation ouverte, ni paiement incertain. Remboursez aux deux financeurs d’origine leurs dépôts respectifs de 80 et 20 jetons. | 100 → 0 |

A et B sont deux scénarios distincts. Dès qu’une part est réservée pour un résultat accepté, l’échéance ne suffit plus à déclencher son remboursement. Un transfert confirmé reste inscrit au registre même si de nouvelles preuves apparaissent par la suite.

## 🟡 Huit tâches pour une même boîte

| Tâche | Ce qu’il faut vérifier |
| --- | --- |
| 1 · Verrouiller | Identifiez la prime, les conditions, l’actif, le réseau et les financeurs. Ne comptez chaque dépôt effectif qu’une fois. Désignez une seule autorité de paiement pour chaque fonds. |
| 2 · Vérifier l’admissibilité | Toute récompense individuelle exige une carte d’identité non transférable (SBT). Si le statut est inconnu, gardez la part en attente. S’il est confirmé que le bénéficiaire n’a pas de carte, sa part revient aux communs protégés. Le responsable du projet ne peut pas la retirer. |
| 3 · Tenir les comptes | Distinguez les engagements, les montants dus, les fonds en transit et les encaissements confirmés. Reliez chaque transfert à sa provenance et à sa destination. |
| 4 · Répartir | Appliquez la méthode publiée aux contributions acceptées. Le total des parts ne doit pas dépasser les fonds disponibles. Changer le nom d’une contribution ou apporter une nouvelle preuve ne donne pas droit à une autre part pour le même travail. |
| 5 · Payer | Ne versez à la destination convenue que le solde autorisé, incontesté et encore dû. Si le transfert échoue, ce solde reste dû. Si la réception des fonds est incertaine, réservez la somme et rapprochez les écritures avant toute nouvelle tentative. |
| 6 · Empêcher les demandes de paiement en double | Vérifiez le solde restant dû pour chaque part et l’autorisation à usage unique. Effectuez et enregistrez le paiement en une seule opération. Même un total exact peut cacher un versement à la mauvaise personne. |
| 7 · Rembourser | Appuyez-vous sur les écritures des dépôts initiaux. N’utilisez jamais les mêmes unités à la fois pour un paiement et pour un remboursement. Vérifiez séparément la concordance de chaque remboursement avec les écritures. |
| 8 · Retirer les jetons de la circulation en cas d’échange volontaire | Réservez séparément les unités choisies. Ne brûlez que les jetons correspondant à une livraison confirmée dans le cadre d’une offre financée à part. Le paiement d’une prime ne fait que transférer des jetons existants. |

**Pour chaque prime et chaque actif**, le montant reçu est égal à la somme des fonds encore détenus, des versements individuels confirmés, des transferts vers les communs et des remboursements. Les sommes encore dues font partie des fonds détenus jusqu’à leur règlement. Vérifiez à la fois les montants par bénéficiaire et le total. N’ajoutez pas les sommes dues au solde de trésorerie.

<details>
<summary>Que doit pouvoir reproduire la prochaine personne chargée de l’examen ?</summary>

Conservez la révision du code source, les tests, les données d’entrée, les résultats, les contre-exemples et les liens entre les soumissions équivalentes. Rattachez l’évaluation à la prime, à la version et à l’empreinte des conditions, au résultat, aux parts des contributeurs, à l’autorité chargée de l’examen et à l’état du litige. Vérifiez que l’évaluation reste valable avant le règlement. Toute décision qui en remplace une autre renvoie à la précédente.

Une autorisation précise le réseau, le contrat, la prime, les conditions, le résultat, la part, le bénéficiaire, l’actif, le montant, l’échéance et l’identifiant unique de l’autorisation. Un reçu identifie le réseau, la transaction et le transfert concerné. Deux transferts au sein d’une même transaction peuvent être distincts. Deux solutions portant des noms différents peuvent être équivalentes. Pour établir cette équivalence, il faut des preuves et un examen en dehors du contrat.

Gardez les tables de correspondance des identités, les secrets et les reçus privés hors de Git et des données publiques de la blockchain. Utilisez ici des identifiants fictifs. Une version future pourrait utiliser un portefeuille ordinaire. La seule possession d’un portefeuille ne suffit pas à établir qu’il correspond à une personne unique.

[Cinq intégrations possibles](components.md) présentent d’autres moyens de fournir des preuves ou de régler une prime. Si un fonds Allo est choisi pour effectuer le paiement, le contrat central consigne le règlement et ne peut pas verser la même somme une seconde fois. Aucune de ces cinq intégrations n’est nécessaire pour cet exercice théorique.

</details>

## 🟡 Que faut-il traiter séparément ?

- Le responsable du projet peut décider de l’emploi des fonds du projet qui ne sont soumis à aucune restriction. Le [registre du projet](ledger.md) distingue un don volontaire d’une somme déjà due. Le responsable ne peut ni s’approprier les primes verrouillées ni puiser dans les communs.
- Émettre des jetons de gouvernance pour les premiers travaux vérifiés demanderait une décision distincte. En l’absence de résultat utile, les efforts seuls ne donnent lieu à aucune émission. L’arrivée ultérieure d’un sponsor ne crée pas automatiquement une deuxième récompense.
- La personne qui a résolu le problème reçoit 100 jetons. Dans un [exemple d’échange](bounty.md) distinct, elle en garde 50 et propose d’en échanger 30 contre 15 U et 20 contre deux heures de calcul sur GPU. Ici, U désigne l’USDT. Si seuls les 15 U sont livrés et que l’annulation de la réservation du matériel est confirmée, brûlez 30 jetons et gardez-en 70. Tant que le sort d’une commande reste incertain, les jetons correspondants restent réservés. Cet exemple n’implique ni prix fixe, ni garantie d’échange, ni prélèvement sur les communs.

## ❓ Avant d’envisager la mise en œuvre

Qui peut certifier les résultats et le statut des cartes, contester une décision, régler les conflits ou suspendre un paiement ? Combien de temps les fonds peuvent-ils rester bloqués ? Que faire si un portefeuille est perdu ou si une erreur est découverte après le paiement ? Quelle blockchain, quels actifs, quels frais, quelles règles d’arrondi, quelles limites d’émission, quelles garanties et quels pouvoirs de mise à jour la communauté accepterait-elle ?

[Soumettez un contre-exemple dans votre langue](CONTRIBUTING.md)
