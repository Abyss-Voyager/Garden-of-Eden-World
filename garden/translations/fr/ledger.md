# 👑 La générosité d’un responsable commence par la transparence des comptes

[📚 Guide de lecture](guide.md) · [English](../../governance/developer-rewards/ledger/README.md) · [🌐 15](../README.md)

↪ [Qu’avons-nous promis ?](promise.md)

[🟡 Quand un reçu peut-il justifier deux écritures ?](receipts.md)

[繁體中文](../../governance/developer-rewards/ledger/帳本.md) · [Consulter les écritures](../../governance/developer-rewards/ledger/entries.csv) · [Essayer le classeur en chinois traditionnel](../../governance/developer-rewards/伊甸園項目帳本.xlsx) · [Projet de récompenses pour les développeurs](work.md)

Le responsable du projet contrôle le portefeuille et choisit de montrer où est passé l’argent. Le montant qu’il a prélevé et celui qu’un contributeur attend encore figurent sur la même page.

**🟡 Exemple chiffré · Carte pour les nouveaux arrivants · Novembre 2026** · Unités fictives. Solde initial nul.

| Encaissements | Dépenses | Solde du portefeuille | Reste dû aux contributeurs |
| ---: | ---: | ---: | ---: |
| **1 000** | **400** | **600** | **30** |

## Où sont passées les mille unités reçues (1 000) ?

Un sponsor a versé 600 (L01) et des travaux de maintenance ont rapporté 400 (L08). Les 300 supplémentaires promis (L02) n’ont pas encore été reçus.

| Destination | Montant | Écriture |
| --- | ---: | --- |
| 🍎 Deux personnes qui ont identifié et corrigé un problème | 30 + 70 | L11, L12 |
| 👑 Responsable du projet | 40 | L16 |
| 🌳 Communs | 120 | L14 |
| 🛠️ Tests pour la prochaine version | 50 | L13 |
| Service de test et frais de paiement | 80 + 10 | L07, L09 |
| Encore dans le portefeuille | **600** | Le bénéfice reste inconnu |

## Comment les comptes peuvent-ils concorder avec le solde du portefeuille alors qu’on doit encore 30 à quelqu’un ?

Ouvrez les [écritures](../../governance/developer-rewards/ledger/entries.csv) et saisissez `A16` dans le [champ de recherche au-dessus du tableau](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data). Seules deux lignes restent affichées. L’une consigne l’accord, l’autre le paiement.

| Contribution | Part convenue | Paiement enregistré | Reste dû |
| --- | ---: | ---: | ---: |
| A repéré le problème | 30 (A15) | 30 (L11) | 0 |
| A amélioré la carte | 100 (A16) | 70 (L12) | **30** |

Le registre ne précise pas la raison de l’écart. Les 120 versés aux communs ne peuvent pas servir à régler les 30 manquants. Si le responsable partage de l’argent qu’il aurait pu garder, consignez ce don séparément. Dans cet exemple, aucun don de ce type n’a été enregistré ce mois-ci.

**Qui a bénéficié des communs ?** L’écriture L15 montre qu’une équipe a utilisé un ensemble de ressources partagées pour ses essais. Rien ne permet d’établir que les 120 de l’écriture L14 ont servi à financer ces ressources.

## 🟡 Ce qu’une blockchain pourrait apporter

Imaginez que vous examiniez sous trois angles le même paiement de 70 consigné à la ligne L12.

| Qui vérifie ? | Que peut-on vérifier ? |
| --- | --- |
| 📖 Un lecteur | L’écriture A16 consigne l’engagement de verser 100 pour l’amélioration de la carte. L’écriture L12 fait état d’un paiement de 70 au titre de cet accord. |
| 🔗 Un observateur du réseau | Pour un paiement sur la blockchain, utilisez le réseau et l’identifiant de la transaction pour vérifier le [statut du transfert](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), l’actif, le montant et l’adresse de réception. Si la transaction comporte plusieurs transferts, identifiez celui qui vous intéresse. |
| 🙋 Le destinataire | Le destinataire confirme de son côté que les 70 correspondent bien à cet accord ou signale un écart. En attendant sa réponse, laissez la confirmation en suspens. |

Même si le paiement figure dans les trois relevés, ne le comptez qu’une fois. Pour un paiement hors chaîne, vous pouvez vérifier le reçu. Un transfert à lui seul ne prouve pas que la répartition est équitable et ne révèle pas tous les revenus non déclarés.

🟡 Pour une future version publique, commencez par les totaux et les références dont la publication est autorisée. Conservez les données personnelles, les reçus bruts et les tables de correspondance des identités hors du dépôt. Ajoutez les corrections en renvoyant aux écritures d’origine.

❓ Quels détails tout le monde peut-il voir ? Lesquels devraient être vérifiés uniquement par les parties concernées ?

Cette page et le tableau résument les 19 écritures fictives de la version 0.2 du classeur. Modifier une copie téléchargée ne met pas cette page à jour. Aucun portefeuille n’est connecté, rien n’a été inscrit sur une blockchain et aucun paiement n’a été effectué.
