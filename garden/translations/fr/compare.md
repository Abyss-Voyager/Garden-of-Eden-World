# Ce qu’un total peut cacher

[📚 Guide de lecture](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [Intervertir deux lignes peut-il changer la part de quelqu’un ?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [La première comparaison](recount.md) · [Sources de l’étude](catalog.md)

**Un ticket de moins et plus d’argent. Une seule ligne manquante peut-elle expliquer ces deux écarts ?**

## 1 · Compter séparément les tickets et les offres

La colonne des montants additionne les offres. « Payé » est l’étiquette que l’équipe de recherche attribue à un ticket. Ce tableau ne contient aucun reçu de paiement.

| Relevés de Bountysource | Tickets | Primes | Montant proposé en USD |
| --- | ---: | ---: | ---: |
| Fermés et payés | 1 508 | 2 402 | 218 624 |
| Ouverts au moment de la vérification | 1 308 | 2 125 | 146 435 |
| Fermés et impayés | 692 | ? | 41 856 |
| Somme des trois groupes | 3 508 | ? | 406 915 |
| Article, tableau 2 | 3 509 | 5 445 | 406 425 |

<details>
<summary>Peut-on faire concorder les deux totaux ?</summary>

Nous avons compté les tickets distincts du [fichier de données](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) en regroupant `I_B_cnt` et `I_B_total_value` selon `Label`. Ce décompte ne couvre que les deux premières lignes. La troisième provient de la [figure 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) et de la [section 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

Par rapport au [tableau 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5), les trois groupes totalisent **un ticket de moins et 490 dollars de plus**. Ajouter un seul ticket d’un montant positif ou nul ne peut pas corriger les deux totaux. Il nous manque le détail des lignes du groupe absent et le rapprochement entre les versions. Un même ticket peut faire l’objet d’une deuxième prime.

</details>

## 2 · L’arrondi pourrait-il expliquer un excédent de 0,04 ?

Les [303 propositions affichées](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) totalisent 500 000,04 OP. Le [budget](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) est de 500 000 OP. On compte 220 montants nuls, 8 au plafond de 25 000 et 75 autres montants positifs. Par défaut, la [fonction de répartition](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) arrondit le montant de chaque ligne à deux décimales. Le [code qui l’appelle](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) conserve ce réglage.

🟡 Imaginez trois listes différentes juste avant l’arrondi. Partez des montants affichés. Parmi les 75 montants, ne modifiez que les premiers dans l’ordre du fichier. Chaque liste fictive totalise 500 000 avant arrondi.

| Ce qu’il faut soustraire | Après arrondi | Lignes qui diffèrent des montants affichés |
| --- | ---: | ---: |
| 0,001 sur chacun des 40 montants | 500 000,04 | 0 |
| 0,004 sur chacun des 10 montants | 500 000,04 | 0 |
| 0,01 sur chacun des 4 montants | 500 000,00 | 4 |

Deux listes fictives reproduisent toutes les lignes affichées. C’est une explication possible. Les [fichiers servant à l’affichage](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241) ne permettent pas à eux seuls de connaître les montants antérieurs, l’exécution précise qui les a produits ou les sommes effectivement reçues.

🟡 **Et si le total était différent avant l’arrondi ?** Dans les trois premiers essais, on soustrait délibérément un total de 0,04. Faites maintenant varier chacun des 75 montants à la hausse ou à la baisse de 0,004 au maximum, par pas d’un millième. Gardez toutes les autres lignes inchangées. Le même affichage est compatible avec **601 totaux différents**, de 499 999,740 à 500 000,340 inclus. Par exemple, si l’on ajoute 0,004 à 10 des 75 montants, on obtient 500 000,08 avant arrondi. Nous avons vérifié chaque total dans cet intervalle restreint. Cela ne nous dit pas quelles listes la procédure de répartition pourrait réellement produire.

## 3 · Est-ce bien le même ménage qui remplissait les trois critères à la fois ?

🟡 Dans un deuxième verger, on vérifie l’accès à l’eau, le respect des horaires et la qualité de l’eau. Les secteurs est et ouest comptent le même nombre de parcelles.

| Lieu | Accès | Respect des horaires | Qualité | Minimum de la ligne |
| --- | ---: | ---: | ---: | ---: |
| Est | 90% | 60% | 90% | 60% |
| Ouest | 60% | 90% | 90% | 60% |
| Moyennes calculées d’abord par colonne | 75% | 75% | 90% | 75% |

Prenez d’abord la valeur la plus basse de chaque ligne, puis calculez la moyenne des deux résultats. Vous obtenez **60%**. Calculez d’abord la moyenne de chaque colonne, puis retenez la plus basse. Vous obtenez **75%**. Aucun des deux résultats n’indique quelles parcelles remplissaient les trois critères à la fois.

Dans le [tableau 2 d’une autre étude sur l’eau potable](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/), 25 enquêtes sur 27 renseignaient les trois critères. Deux omettaient la disponibilité. Pour chacune de ces 25 lignes, le minimum national dépassait l’estimation calculée au niveau des ménages. Les écarts entre les estimations publiées allaient de 0,9 à 20 points de pourcentage. Dans 9 lignes, même la taille de l’échantillon différait entre les deux estimations.

Nous avons comparé les valeurs publiées. [L’étude](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) utilise des pondérations d’enquête. Nous n’avons ni recalculé ses estimations combinées, ni testé la signification statistique des écarts, ni déduit qui avait accès à l’eau dans [l’enquête distincte menée en Inde](recount.md).

## Refaites les vérifications

La lecture du code de répartition permet de situer l’étape de l’arrondi. La vérification publique ci-dessous utilise les résultats et les paramètres publiés. Elle n’exécute pas le code de répartition. Les tests hors ligne utilisent des lignes fictives et des chiffres tirés de l’article.

Depuis la racine du projet, exécutez `bun test ./research/conditions/cross-check.test.ts` pour les [exemples hors ligne](../../research/conditions/cross-check.test.ts). La [vérification publique](../../research/conditions/cross-check.ts) facultative lit quatre fichiers en ligne. Elle contrôle les versions de référence des trois fichiers d’entrée et les chiffres retenus dans le tableau de l’enquête. Les chiffres tirés de l’article sur les primes restent à vérifier sur la page d’origine.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ Si vous pouviez demander un seul document supplémentaire, préféreriez-vous la liste des tickets, les montants avant arrondi ou les observations pour chaque parcelle ? Quelle question ce document permettrait-il de trancher ?
