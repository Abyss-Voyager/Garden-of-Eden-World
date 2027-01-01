# Deux vérifications à faire sur papier

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/desk.md) · [🌐 15](../README.md)

↪ [Une seule page manquante peut-elle changer la réponse ?](missing.md) · [Un autre verger, une courte expression](other.md)

🟡 Cas fictifs · [繁體中文](../../research/outcomes/核對兩張紙.md) · [Laisser un commentaire](note.md)

## 1. Cachez la liste B

Pour avoir apporté de l’eau, une personne a gagné 4 des [12 fruits](harvest.md). La liste A ne mentionne aucune carte à son nom. Personne n’a consulté la liste B. **Peut-on déjà verser ces 4 fruits au fonds commun ?**

<details>
<summary>Révélez la liste B</summary>

| Ce qu’indique B pour le même jour | Ce que nous apprennent les registres |
| --- | --- |
| Une carte valide au nom de cette personne | La liste A avait omis cette carte. |
| Aucune entrée trouvée | Cette personne ne figure sur aucune des deux listes. Pourrait-il y en avoir une troisième ? |
| Aucune réponse | Nous n’avons toujours que la liste A. |

Si A et B étaient les seules sources, toutes deux complètes et à jour, deux recherches sans résultat suffiraient à confirmer que cette personne n’avait pas de carte ce jour-là. Sans cette garantie, laissez les 4 fruits en attente pour cet exercice. Si l’absence de carte est confirmée, le projet de texte attribue les 4 fruits au fonds commun. Les registres ne disent rien d’un éventuel souhait d’anonymat.

❓ Qui pourrait confirmer ce que couvrent les listes et la date concernée sans publier de données personnelles ?

</details>

## 2. Intervertissez deux noms

Dans le [livre de comptes fictif](ledger.md), on a promis de verser 30 à une personne et 100 à une autre. Les paiements enregistrés sont de 30 et de 70. Imaginez que vous intervertissez uniquement les noms des bénéficiaires de ces paiements. Laissez les numéros de carte à leur place. **À qui doit-on encore de l’argent ?**

<details>
<summary>Comparez les deux lectures</summary>

| Critère de lecture | Personne qui a repéré le problème | Personne qui a amélioré le plan |
| --- | --- | --- |
| Numéro de carte et part promise | Montant exact | Il manque 30 |
| Noms intervertis | 40 de trop | Il manque 70 |

Dans les deux cas, le total des paiements enregistrés est inférieur de 30 au total promis. Les noms et les numéros de carte ne concordent pas. Demandez une confirmation indépendante avant de décider à quel registre vous fier.

Dans le [classeur 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx), comparez `F29` et `F31` avec `X29` et `X31`. Les formules vérifient que les champs réservés aux noms sont remplis et que les numéros de carte correspondent aux parts promises. Si vous intervertissez uniquement les numéros de carte, la vérification échoue. Nous avons lu les formules et simulé les permutations dans la mémoire de l’ordinateur. Nous n’avons ni lancé Excel ni transféré d’argent.

</details>

[Exemples avec des cartes](../../research/outcomes/harvest.test.ts) · [Vérifications du classeur](../../research/outcomes/workbook.test.ts) · [Comment comparer les reçus](receipts.md)

Le [guide d’introduction du W3C](https://www.w3.org/TR/owl2-primer/) explique pourquoi une affirmation peut être vraie même si elle ne figure pas dans les registres. Son [modèle de justificatifs](https://www.w3.org/TR/vc-data-model-2.0/) distingue la vérification d’un justificatif de celle des affirmations qu’il contient. La [spécification des listes de statuts](https://www.w3.org/TR/vc-bitstring-status-list/) traite à part le cas où la consultation échoue. Aucun de ces documents ne fixe les critères d’admissibilité du Jardin.

## Retrouver votre travail

🔖 Conservez le lien vers le [registre d’origine](../../governance/developer-rewards/ledger/逐筆帳.csv) daté du 2026-12-31 à Taipei. Cherchez `A16`. Le [test réalisé par la suite](../../research/outcomes/workbook.test.ts#L35-L45) lit ce même fichier et compare les 19 écritures. Nous l’avons exécuté ici. En l’absence de l’outil `unzip`, ce test est ignoré.

Intervertissez maintenant les noms dans les engagements et faites de même dans les paiements. Les deux colonnes concordent à nouveau, mais le solde de 30 à verser figure maintenant sous un autre nom. Le registre seul ne permet de savoir ni qui a reçu l’argent ni qui a effectué la modification.

Tant que vous disposez d’un droit d’accès, un [lien vers cette version](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) vous permet de retrouver votre travail et de voir à quoi il a servi ici. Ce lien ne prouve pas votre identité et ne garantit pas l’accès dans dix ans.
