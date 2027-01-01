# Comment cinq projets open source pourraient-ils soutenir une même prime ?

[📚 Guide de lecture](guide.md) · [English](../../governance/bounties/integrations.md) · [🌐 15](../README.md)

[繁體中文](../../社區規則/懸賞整合討論.md) · [Primes et jetons de gouvernance](bounty.md) · [Gouvernance des six arbres](matrix.md) · [Exemple de registre](ledger.md)

[Contrat central](contract.md) · Une seule autorité de paiement par prime.

**🟡 Proposition d’intégration 0.1** · Les liens renvoient aux fichiers de code source publics qui ont été examinés. Aucun service n’est connecté, aucun portefeuille n’a été activé et aucune prime n’a été versée.

> Un demandeur propose 80 jetons. Une autre personne en ajoute 20. On ne peut pas distribuer plus de 100 jetons, même si chaque système enregistre le dépôt.

## Donner un seul rôle à chaque composant

| Composant | Que pourrait-il fournir ? | Que reste-t-il au Jardin à gérer ? |
| --- | --- | --- |
| 🎯 [Drips Wave · Tâches](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Dépôt, numéro du ticket, lien vers la demande de fusion et état d’avancement | Rattachez les tickets connexes au même résultat. Fermer un ticket ou gagner des points sur la plateforme ne suffit pas à faire reconnaître une contribution par le Jardin. |
| 💧 [Drips · Financement et répartition](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Provenance, actif, montant effectivement reçu et justificatif de la contribution | Suivez le transfert effectif jusqu’au fonds de la prime. Comptabilisez séparément les promesses et les fonds encore en transit. |
| 📜 [EAS · Attestations](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | Une déclaration signée concernant une version précise, avec des références aux déclarations antérieures | Conservez les preuves, les conditions et les contre-exemples. Une signature identifie son auteur. Le résultat doit encore être vérifié. |
| ⚖️ [UMA · Contestations](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | Une affirmation précise, un délai pour la contester et une décision | Décidez quelles affirmations peuvent être soumises à un arbitrage externe. L’absence de contestation dans le délai prévu ne prouve pas la validité scientifique du résultat. Gardez un espace où la communauté peut présenter des preuves contraires. |
| 🍎 [Allo · Fonds dédié à la prime](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Dépôts, inscription des bénéficiaires, répartition des fonds et paiements | Appuyez-vous sur l’[interface de stratégie](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161) pour concevoir la mise sous séquestre, les remboursements, le blocage des fonds et la détection des doubles paiements. Dans cet exemple, seul ce fonds rémunère les personnes qui ont résolu le problème. |

Les [programmes officiels de Wave](https://docs.drips.network/wave/maintainers/participating-in-a-wave/) exigent une candidature pour un dépôt public et disposent de leurs propres points et récompenses. Le [guide de développement](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) décrit aussi un service qui nécessite une autorisation d’accès. Commencez les essais privés avec des tickets fictifs. Une personne autorisée à consulter GitHub pourrait fournir des relevés par la suite. Pour relier les composants, il faut préciser les correspondances entre les données, les droits d’accès et la méthode de rapprochement des comptes.

**Vérifiez d’abord l’actif.** [Drips exclut les jetons](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464) qui limitent la détention ou les transferts, taxent les transferts ou réajustent automatiquement les soldes. 🟡 Utilisez la carte d’identité non transférable uniquement pour vérifier l’admissibilité. Si le jeton de gouvernance limite lui aussi les transferts, limitez ce mode de financement à une simulation et n’intégrez pas Drips au transfert.

## 🟡 Suivre pas à pas un paiement manquant

1. **Publication.** La prime `B-01` est régie par les conditions `v1`. Chacun des deux cas de test totalise 130. L’outil doit distinguer les paiements corrects du cas où une personne a reçu 30 de trop et l’autre 30 de moins que prévu. Le montant de 130 fait partie des données de test. La prime est de 100 jetons.
2. **Financement.** Le fonds reçoit 80 jetons du demandeur. Drips signale une contribution de 20. Attendez de vérifier que le fonds a bien reçu la contribution dans le même actif. Reliez les deux justificatifs et ne comptez les 20 qu’une fois. Supposons qu’il n’y ait aucuns frais.
3. **Soumission.** Trois tickets concernent le même correctif. Un test reproductible étaye un seul résultat, `O-01`. Consignez dans EAS la version du test, le résultat et le signataire. Il ne suffit pas de modifier un titre, de changer de compte ou d’ajouter une signature pour créer un résultat supplémentaire.
4. **Examen.** Un évaluateur signale une fausse alerte sur des paiements corrects. Conservez l’objection, bloquez la part concernée et refaites le test initial. En cas de besoin, ne soumettez à UMA que les litiges pouvant être tranchés sans ambiguïté. Laissez les autres conflits en suspens tant qu’ils ne sont pas résolus.
5. **Règlement.** Supposons que l’unique bénéficiaire approuvé détienne une carte d’identité non transférable répondant aux critères et qu’il ait droit à 100 jetons. Après un paiement confirmé de 70, il reste 30 à verser. Si le même reçu de 70 revient une deuxième fois, le montant restant dû est toujours de 30. En cas de doute sur un paiement, rapprochez les écritures avant de décider de réessayer.

🟡 Rapprochez les tickets et les résultats à l’aide de l’identifiant de la prime et de la version des conditions. Rattachez les droits de chaque personne à un résultat et à un identifiant de part. Joignez des reçus distincts pour les dépôts, les paiements, les restitutions et les échanges. Si une transaction comporte plusieurs transferts, identifiez le réseau et le transfert précis.

## 🟡 Ce que la cryptographie peut apporter

| Étape | Quels sont les risques ? | Mesure de protection proposée |
| --- | --- | --- |
| Identité | Un imposteur réclame la récompense | Associez un compte GitHub authentifié à une [connexion par portefeuille](https://eips.ethereum.org/EIPS/eip-4361). Vérifiez le défi à usage unique, le domaine et la période de validité. Prenez en charge [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) pour les portefeuilles intelligents. Le contrôle d’un portefeuille ne suffit pas à prouver que chaque personne ne détient qu’une seule carte. |
| Offre | Les conditions changent après le début du travail | Fixez l’identifiant de la prime, les tests, l’échéance, l’actif et le montant engagé. [Normalisez le format des données](https://www.rfc-editor.org/rfc/rfc8785), calculez une empreinte et faites-la signer par le financeur. Conservez l’accord initial lors de la publication d’une nouvelle version. |
| Soumission | Notifications falsifiées ou données de test remplacées | Vérifiez les [signatures des webhooks GitHub](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) et ne traitez chaque envoi qu’une fois. Conservez les empreintes de la révision, des données d’entrée, de la procédure de test et des résultats pour qu’une autre personne puisse reproduire le test. |
| Évaluations et litiges | Évaluations falsifiées ou contre-exemples manquants | Demandez aux évaluateurs de signer leurs propres conclusions. Rattachez les nouvelles preuves, les révocations et les contre-exemples au dossier initial. En plus des signatures, vérifiez les pouvoirs du signataire, la validité des éléments fournis et les litiges en cours. |
| Demandes de paiement | Une autorisation réutilisée ou un bénéficiaire remplacé | Utilisez des [signatures de données typées EIP-712](https://eips.ethereum.org/EIPS/eip-712) pour préciser le réseau, le contrat, la prime, le résultat, l’identifiant de la part, le bénéficiaire, l’actif, le montant et l’échéance. Vérifiez séparément l’identifiant d’autorisation à usage unique et le cumul des paiements. Enregistrez l’utilisation de l’autorisation et le paiement en une seule opération indivisible. |
| Échange | Utiliser le même jeton pour obtenir à la fois des U et du temps de calcul | Reliez chaque échange à la réservation correspondante, à la preuve de livraison et à l’enregistrement de la destruction des jetons. Ne réglez l’échange qu’une fois, après vérification de la livraison. Pour établir que le service de calcul a bien été fourni, il faut toujours des justificatifs d’utilisation vérifiables. |

**Deux types de doublons exigent des contrôles différents.** Un identifiant et un registre permettent de repérer un reçu présenté deux fois. Si une solution a changé de nom, il faut comparer les problèmes, les correctifs et leurs effets. Des empreintes différentes peuvent décrire une même contribution.

Gardez les données personnelles, les tables de correspondance des identités, les clés et les reçus bruts hors du dépôt et des chaînes publiques. N’envisagez de publier que des données dont la diffusion est autorisée et qui ne permettent pas d’identifier les personnes.

## ❓ Avant de connecter quoi que ce soit

- Qui peut déterminer si des résultats sont équivalents et autoriser des paiements ? Comment gérer les conflits d’intérêts et la perte d’un portefeuille ?
- Quels litiges peut-on soumettre à UMA ? Qui verse les dépôts de garantie et paie les frais ? Comment un nouvel arrivant sans jetons peut-il présenter un contre-exemple ?
- Quels réseaux, actifs et droits d’accès sont compatibles avec les différents composants ? Comment vérifier les versions, les frais, les licences du code source, les remboursements et les échecs partiels ?

## 🟡 Quatre cas fictifs à essayer avant de connecter les services

| Cas | Résultat attendu |
| --- | --- |
| Quelqu’un remplace `v1` par `v2` après le début des travaux | La signature initiale couvre les conditions d’origine. La modification ne peut pas se substituer à l’accord à l’insu des parties. |
| Le même reçu de 70 arrive deux fois | Ne comptez les 70 qu’une fois. Il reste 30 à verser. |
| À l’échéance, un contre-exemple reste en suspens | Bloquez le montant contesté. Empêchez le paiement et le remboursement simultanés. |
| Sur ses 100 jetons, la personne qui a résolu le problème en échange 30 contre 15 U, mais ne reçoit jamais le temps de calcul réservé en contrepartie de 20 jetons | Ne brûlez que 30 jetons. La personne en conserve 70. |
