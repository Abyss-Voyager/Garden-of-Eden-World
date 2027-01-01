# Primes et usages du jeton de gouvernance

[📚 Guide de lecture](guide.md) · [English](../../governance/bounties/README.md) · [🌐 15](../README.md)

↪ [Deux heures de calcul réservées. Combien pouvez-vous en utiliser ?](compute.md) · [Un seul outil. Combien de problèmes a-t-il résolus ?](one.md)

**Version soumise à discussion 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Gouvernance des six arbres](matrix.md) · [Récompenses pour les développeurs](work.md) · [Exemple de registre](ledger.md)

🟡 Proposition de l’IA ou exemple fictif · ❓ Question ouverte. Ce document n’émet aucun jeton, ne déploie aucun contrat et n’autorise aucun paiement.

[Comment Drips Wave, Drips, EAS, Allo et UMA pourraient fonctionner ensemble](components.md) · Avec des contrôles des signatures et des paiements.

[Contrat central](contract.md) · Essayez les deux scénarios, le dernier versement ou le remboursement.

> **Je peux offrir mes propres jetons de gouvernance en récompense pour un problème que je n’arrive pas à résoudre. Si vous le résolvez, vous pourrez à votre tour proposer ces jetons pour votre prochaine question.**

## 🎯 Quand peut-on dire qu’un problème est résolu ?

La communauté discute d’abord publiquement des critères d’acceptation, de la mesure de la valeur et du mode de répartition des récompenses. **Cent envois de code qui produisent un seul résultat vérifiable donnent lieu à une seule inscription au registre des contributions.** L’activité à elle seule ne rapporte aucun jeton. Les personnes qui résolvent les problèmes gèrent leurs propres frais de calcul. Dépenser plus ou moins ne change rien au mérite qui leur revient.

🟡 Prenez deux parts convenues dans l’[exemple de registre](ledger.md). Modifiez les paiements dans une copie pour voir si un outil sait repérer une erreur.

| Test | Part due à la personne qui a repéré le problème · 30 | Part due à la personne qui a amélioré la carte · 100 | Que devrait signaler l’outil ? |
| --- | ---: | ---: | --- |
| Paiements corrects | A reçu 30 | A reçu 100 | Total de 130. Les deux personnes ont reçu leur part. |
| Paiements mal répartis | A reçu 60 | A reçu 70 | Le total est encore de 130. Une personne a reçu 30 de trop et on doit encore 30 à l’autre. |

Une simple vérification du total ne permet pas de repérer l’erreur du deuxième cas. L’outil devrait signaler les deux écarts sans déclencher d’alerte dans le premier cas. Trois tickets décrivant le même correctif correspondent toujours à un seul résultat. Pour affirmer que l’outil détecte aussi un paiement enregistré deux fois, il faut un test distinct.

## 🟡 Comment fonctionne une prime

| Étape | Que deviennent les jetons et les preuves ? |
| --- | --- |
| 📣 Publication | Ouvrez un ticket GitHub en précisant le problème, des exemples de résultats acceptables, la version des règles, l’échéance et la récompense. Le demandeur verrouille ses propres jetons. D’autres personnes peuvent compléter la prime. Enregistrez chaque dépôt séparément. |
| 🧩 Tentative | Tout le monde peut relever le défi. Présentez une comparaison avant et après, des preuves reproductibles et le détail du travail de chacun. Les personnes qui cherchent une solution n’ont pas à financer la prime proposée par le demandeur. |
| 🔬 Examen | Refaites le test selon les conditions publiées au début des travaux. Vérifiez le résultat, recherchez les demandes en double, identifiez les contributeurs et vérifiez les parts ainsi que l’admissibilité de chacun. Tout le monde peut présenter un contre-exemple. La fusion du code ne suffit pas à débloquer les jetons. |
| ⚖️ Litige | Conservez les preuves contradictoires et bloquez le montant concerné pendant l’examen. L’échéance ne peut pas déclencher de remboursement tant qu’une demande est en suspens. |
| 🍎 Acceptation | Répartissez la prime verrouillée à la mesure des contributions. Les personnes qui ont résolu ensemble un même problème se partagent la prime. Pour chacune, consignez la part due, le montant déjà versé et le solde restant dû. En cas de versement complémentaire, ne payez que ce solde. |
| 🔓 Expiration | Si, à l’échéance, il n’y a ni résultat accepté, ni examen en cours, ni litige ouvert, restituez à chaque financeur la partie inutilisée de son dépôt. |

Les **jetons verrouillés** existent toujours, dans l’attente d’un examen, d’un déblocage ou d’une restitution. Les **jetons brûlés** sortent de la circulation. Le paiement de la prime transfère des jetons existants des financeurs aux personnes qui ont résolu le problème, sans créer de nouvelle récompense pour le même travail.

Une récompense individuelle exige une carte d’identité non transférable (SBT). S’il est confirmé qu’un contributeur n’a pas de carte, sa part revient aux [communs](shade.md). Même le responsable du projet ne peut pas retirer de fonds des communs. 🟡 Si l’admissibilité reste à établir, gardez la part en attente. Suivez séparément les paiements, la reconnaissance accordée et les ressources partagées.

## 🪙 À quoi d’autre le jeton de gouvernance pourrait-il servir ?

L’idée du jeton de gouvernance est née des communs. Les premiers contributeurs pourraient gagner des jetons pour des résultats vérifiés avant même l’arrivée d’un sponsor. Chacun décide de les garder ou non. Si les jetons changent de mains, le travail reste inscrit au nom de son auteur. Un jeton peut ne trouver aucun acheteur. Les revenus du projet ne garantissent aucun versement individuel.

| 🟡 Usage | Que pourrions-nous essayer ? |
| --- | --- |
| Primes | Offrez des jetons pour la résolution d’un problème ou associez-vous à d’autres pour financer la même prime. |
| Examen scientifique | Faites reproduire une expérience, évaluer l’utilité d’un jeu de données ou rechercher des contre-exemples. Réfuter une affirmation peut trancher une question. Reproduire un résultat établi ajoute des preuves au dossier existant. |
| Gouvernance | Proposez la prochaine initiative à soutenir. Le nombre de jetons détenus ne prouve pas qu’une affirmation est vraie. Les nouveaux arrivants peuvent la contester même sans détenir de jetons. |
| Lien avec une carte d’identité non transférable | Rattachez au contributeur les résultats reproductibles, leur portée et leurs effets ultérieurs. Voyez comment ces éléments pourraient aider à choisir les évaluateurs. Acheter un jeton ne confère pas l’expertise d’autrui. |
| Échange contre des U ou du temps de calcul | Si quelqu’un s’engage séparément à fournir des fonds ou du temps machine, les détenteurs pourraient garder leurs jetons ou en échanger une partie contre les ressources proposées. |

## 🟡 Essayez avec 100 jetons

Supposons qu’une personne munie d’une carte reçoive 100 jetons pour avoir résolu un problème. Un sponsor réserve à part une somme en U (des USDT dans cet exemple). Un prestataire propose du temps de calcul sur un modèle précis de GPU. Ces deux ressources proviennent de l’extérieur des communs. Les chiffres ci-dessous ne sont que des exemples. Ni les taux d’échange ni la disponibilité des ressources ne sont garantis.

| Choix | Jetons alloués | Ce que reçoit la personne qui a résolu le problème |
| --- | ---: | --- |
| Garder les jetons ou proposer une nouvelle prime | 50 | Conserver 50 jetons |
| Échanger 10 jetons contre 5 U | 30 | Recevoir 15 U |
| Échanger 10 jetons contre 1 heure de calcul sur GPU | 20 | Utiliser 2 heures de calcul sur GPU |

> Dans ces exemples, seule une annulation confirmée libère les jetons inutilisés. Si les 15 U ont été reçus et que la réservation du matériel reste en suspens, 50 jetons sont disponibles, 20 restent réservés et 30 ont été brûlés.

**Gardez 50 jetons et brûlez-en 50 après livraison.** Chaque jeton ne peut servir qu’une fois. Si la personne reçoit 15 U mais aucun temps de calcul, ne brûlez que 30 jetons et gardez-en 70. Si aucune des deux ressources n’est livrée, gardez les 100. Inscrivez séparément dans le registre les jetons, les U, les caractéristiques du matériel et son utilisation réelle.

## ❓ Questions ouvertes

- Quelles preuves suffisent ? Comment la communauté devrait-elle reconnaître les mérites respectifs des solutions concurrentes, de la découverte du problème et de la vérification indépendante ? Qui peut trancher un litige sans évaluer son propre travail ?
- Qui peut émettre des jetons et en quelle quantité ? Comment les droits de gouvernance s’acquièrent-ils, se transmettent-ils et prennent-ils fin ? Après un transfert, quel rôle les contributions passées, la détention de jetons ou d’autres conditions devraient-elles jouer dans l’attribution des récompenses futures ?
- Qui fournira les U et la puissance de calcul ? Comment la communauté devrait-elle fixer les conditions, gérer les livraisons partielles et vérifier que les mêmes ressources n’ont pas été promises deux fois ?

[Jardin d’Éden](README.md) · [Comment soumettre un contre-exemple](CONTRIBUTING.md)
