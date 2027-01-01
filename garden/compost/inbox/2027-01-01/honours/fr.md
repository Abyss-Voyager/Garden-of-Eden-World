# 🌳 Une carte par personne, un horodatage par anneau

[🌐 15](README.md#languages) · [English](README.md) · [繁體中文](zh-Hant.md) · [🌱](../../../README.md)

🟡 Projet en discussion. Aucune carte émise, aucune inscription sur la chaîne, aucun paiement. Chacun peut retrouver sa page comme dans un album de classe.

![100 contributions reconnues, un registre signé et un seul horodatage](stamp.png)

👣 La personne qui tient le sceptre fixe le cycle. GitHub conserve les traces du travail. Au bilan, l’algorithme compare les résultats et les jardiniers repèrent les oublis. La personne qui tient le sceptre explique ses choix et signe le registre.

🕰️ On envoie uniquement l’empreinte numérique du registre signé. Avec les serveurs mutualisés gratuits d’[OpenTimestamps](https://opentimestamps.org/), le jardin paie 0 frais de transaction. Après confirmation sur Bitcoin, on vérifie la preuve .ots complète et on la sauvegarde avec l’original signé.

🌳 Inscrire chaque entrée séparément coûterait 100 transactions. Si un contrat doit vérifier une entrée, on commence sur un réseau de test. L’inscription de la racine d’un arbre de [Merkle](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) demande 1 transaction par anneau. Chacun garde son entrée et son chemin de preuve. La vérification peut entraîner des frais supplémentaires.

🪪 Une même carte liée au compte (SBT) permet de retrouver plusieurs anneaux. Bloquer les transferts ne garantit pas une carte unique par personne. On utilise des identifiants fictifs. Les données personnelles et les clés privées restent hors de Git et de la chaîne publique.

🍎 La reconnaissance ne déclenche aucun paiement. On aborde le partage en dernier, une fois le cycle terminé, l’impact social établi, la productivité suffisante et les gains réels confirmés.

**[A1 · A2 · A3](../contribution-ledger/pr-ledger.md#actions) · A1 a signalé la fuite, A2 a réparé la vanne et A3 a vérifié le résultat. Si A1 manque au registre, l’horodatage peut-il être valide ?**

<details>
<summary>🔍 Voir la réponse</summary>

Oui. Il prouve que cette version existait déjà. Il ne garantit ni l’exhaustivité du registre ni l’équité du choix. Si l’oubli est confirmé, on propose d’ajouter A1 dans l’anneau suivant avec un lien vers le signalement et de conserver l’original. Répéter le même rapport 100 fois donne toujours un seul résultat.

Si A1 figurait dans le registre et que sa ligne a été retirée après l’horodatage, le fichier modifié ne correspond plus à la preuve initiale.

</details>

[💬 Reconnaissance · Un horodatage par anneau](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues) · [📖 English](README.md#proof) · [📖 繁體中文](zh-Hant.md#proof)
