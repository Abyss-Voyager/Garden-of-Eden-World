# Le versement est-il correct ? Le solde est-il nul ?

[🌱 Compost · En attente de relecture par le propriétaire du jardin](../../compost/README.md) · [🟠 D · Cas sélectionnés uniquement](../../compost/inbox/2026-12-31/review.md#d)

[📚 Guide de lecture](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 Revérifiez les exemples** · [繁體中文](../../research/conditions/重算.md) · [Étude principale](study.md) · [Sources](catalog.md)

Un versement de 5 est reçu sur un montant promis de 10. La bonne personne a reçu le montant prévu pour ce versement. Il reste 5 à payer. À quelle question répond la personne qui vérifie les comptes ?

## Masquez toutes les colonnes sauf une

Dans ces [huit petits exemples](../../research/conditions/eight.csv), ne laissez visibles que les colonnes « Cas » et « Transaction ». Dans chaque cas, signalez tout libellé de transaction qui apparaît deux fois, même si les deux lignes concernent des mouvements différents. Affichez le reste du tableau avant de juger de la fiabilité de ce raccourci. Chaque cas est indépendant et ne fait intervenir qu’un réseau et qu’une unité. Les deux affectations de S1 sont autorisées. Lorsque la transaction et la position sont toutes deux identiques, la répétition du montant du reçu renvoie au même mouvement.

| Exemple | Que s’est-il passé ? | Libellé répété ? |
| --- | --- | --- |
| S1 | Un seul bénéficiaire, répartition autorisée de 30 en 10 et 20 | Oui |
| S2 | Deux mouvements dans une seule transaction | Oui |
| S3 | Deux paiements indépendants | Non |
| S4 | Premier versement reçu, soit 5 sur 10 | Non |
| S5 | Deux registres comptabilisent chacun la totalité des 30 | Oui |
| S6 | La même affectation de 5 figure deux fois | Oui |
| S7 | Bénéficiaires intervertis sous deux libellés distincts | Non |
| S8 | Mauvais fonds | Non |

| Question posée | Fausses alertes parmi les cas acceptables | Cas passés inaperçus parmi ceux à examiner |
| --- | ---: | ---: |
| S1–S8 · Ce versement est-il enregistré correctement ? | 2/4 | 2/4 |
| Mêmes écritures · Faut-il encore vérifier la part, notamment si le montant versé est insuffisant ? | 2/3 | 3/5 |
| [Cas antérieurs A–V](../../governance/bounties/examples/matches.csv) · Utilisez les indicateurs de correspondance existants | 3/7 | 8/15 |

Entre les deux premières lignes, seul S4 change de catégorie. Dans [le test précédent](../../research/outcomes/ledger.test.ts), la part de L reste en suspens car elle n’a été versée qu’en partie. Les bénéficiaires sont intervertis sous un seul libellé dans D et sous deux libellés dans S7. Dans T, les données concordent, mais il reste 20 à affecter sur un reçu. Vérifiez ces soldes séparément. Ces exemples ont été choisis à dessein. Les proportions observées ne permettent pas d’estimer les taux d’erreur réels.

## Ce que les chiffres peuvent établir

| Vérification | Résultat | Limite |
| --- | --- | --- |
| Sur les mêmes 100 parcelles, chacun des trois tests donne un résultat positif pour 95 parcelles | De 85 à 95 parcelles réussissent les trois tests. Au plus 15 parcelles distinctes échouent à au moins un test. | Pour distinguer les cas, il faut savoir quelles parcelles ont échoué à chaque test. |
| [Traité de 1957, art. 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | Avec des pondérations de 2, 4, 4, 4, 1, 2 et un seuil de 12, le membre qui dispose d’une seule voix est décisif dans 0 des 720 ordres de vote possibles. Si l’on exige en plus le soutien de quatre membres, il devient décisif dans 12 cas sur 720. | Il s’agit des règles de vote en vigueur à l’époque. |
| [Inde, tableau 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | Les 35 minimums publiés concordent. Le critère le moins bien satisfait est la régularité dans 6 lignes, la qualité dans 19 et la quantité dans 10. Il n’y a aucun ex æquo. | Le décompte inclut la ligne correspondant au pays entier. [Les mesures](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) ne permettent pas de savoir quels ménages remplissent les trois conditions à la fois. |
| [Optimism, 303 propositions](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | Parmi les propositions sans lien avec un paquet logiciel, 37 affichent un montant positif et 210 un montant nul. Parmi celles qui ont de tels liens, 46 affichent un montant positif et 10 un montant nul. Le total atteint 500 000,04 pour un [budget de 500 000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). | Aucun reçu. La différence de 0,04 reste inexpliquée. |
| [Étiquettes de prime](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1 508 + 1 308 = 2 816 identifiants distincts. Ajoutez [les 692 de la figure 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) pour obtenir 3 508. | [Le tableau 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) indique 3 509. Cet écart ne suffit à déterminer ni sa cause ni l’identifiant manquant. |

<details>
<summary>Reproduire les décomptes</summary>

Exécutez les commandes avec Bun depuis la racine du dépôt. La première utilise les exemples locaux. La seconde vérifie les versions de référence des deux fichiers d’Optimism et du tableau des tickets avant d’en lire les données. Elle n’exécute aucun code téléchargé.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

Pour le tableau sur l’eau, enregistrez le rapport national indiqué en lien sous le nom `report.pdf` et utilisez l’outil d’extraction de texte de Poppler. Consultez la page 54 du PDF, qui porte le numéro 38 sur papier. Le [programme de lecture](../../research/conditions/recount.ts) vérifie les quatre colonnes de chiffres dans leur ordre d’origine. Si la mise en page diffère, consultez la source.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ Dans quels autres cas une étape correctement exécutée pourrait-elle laisser une partie de la promesse initiale en suspens ?

## Vérifiez le reçu avant de conclure qu’un solde reste impayé

🟡 Dans les deux exemples, le montant promis est de 10 et le registre en affecte 5. Comparez le registre à une deuxième feuille.

| Montant reçu et confirmé | Montant promis moins montant affecté | Montant reçu moins montant affecté |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

Le registre fait apparaître le même écart. Dans le second exemple, un nouveau transfert de 5 porterait à 15 le total reçu. Demandez à quelle créance se rapportent les 5 encore sans affectation. Une écriture partielle ne suffit pas pour savoir combien envoyer.

Pour chacun des huit exemples, la [deuxième feuille](../../research/conditions/receipts.csv) indique le mouvement, son état de confirmation et les usages autorisés. Les [tests](../../research/conditions/receipts.test.ts) comparent les feuilles, puis font varier un seul élément. Dans S6, si l’on compte les deux lignes identiques, les deux soldes sont nuls, mais l’alerte de doublon subsiste. Si l’on ne compte qu’une ligne, il reste 5 de chaque côté. Les deux interprétations laissent une question en suspens. Aucune n’autorise de paiement.

Une comparaison distincte des cas antérieurs A–V ne permet pas de trancher pour G et O, faute de confirmation ou de reçu. Si l’on considère L comme un versement acceptable, le même raccourci déclenche 3 fausses alertes sur 8 cas acceptables et laisse passer 5 des 12 cas à examiner. Les deux tableaux présentés ici sont fictifs et ont le même auteur. Une ligne supprimée des deux tableaux peut passer totalement inaperçue. Pour un contrôle réel, le relevé des sommes reçues devrait provenir d’une source indépendante couvrant le même périmètre.

[Vérifiez une colonne de plus.](compare.md) Un seul ticket manquant pourrait-il expliquer les deux totaux ? Des listes différentes peuvent-elles donner le même affichage ? Est-ce bien le même ménage qui remplissait toutes les conditions ?
