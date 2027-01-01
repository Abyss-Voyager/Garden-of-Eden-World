# Intervertir deux lignes peut-il changer la part de quelqu’un ?

[📚 Guide de lecture](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [Question précédente sur l’arrondi](compare.md) · [Laisser une note](note.md)

Les projets, les mois enregistrés et les actions restent les mêmes. Seules deux lignes échangent leur place. Avant de regarder la réponse, notez votre pronostic. **Sur les 303 montants, combien vont changer ?**

<details>
<summary>Vérifier votre pronostic</summary>

**75 montants ont changé.** Lors de cet essai, 2 ont augmenté et 73 ont diminué. L’écart le plus important était de 21,63 OP. Nous avons seulement interverti deux lignes qui concernaient le même développeur et le même outil. Elles correspondaient à des mois différents.

Conservez à la fois votre pronostic et ce que vous avez observé. Avec la seule seconde note, personne d’autre ne pourra savoir si vous avez changé d’avis.

De combien les montants ont-ils varié ? Pour les 75 montants qui ont changé, les hausses totalisent 21,93 OP et les baisses 21,99 OP après arrondi. Quand on lit tout le fichier d’activité en sens inverse, 75 montants changent aussi. Les hausses totalisent alors 3 117,33 OP et les baisses 3 117,39 OP. Dans les deux comparaisons, les mêmes 220 montants à zéro et les mêmes 8 montants qui avaient déjà atteint le plafond restent inchangés.

Les deux lignes ne diffèrent que dans la colonne du mois. En échangeant uniquement les mois, tu obtiens exactement le même fichier qu’en échangeant les lignes entières. Cela compte pour une seule observation. Nous avons lu le code du projet d’origine et appliqué notre propre [seconde méthode de calcul](../../research/conditions/second-approach.ts) aux lignes dans l’ordre initial, puis dans l’ordre inverse.

</details>

## D’où viennent les 0,04 supplémentaires ?

Dans cet exemple, les jetons se comptent en OP. Pour une session d’Optimism consacrée aux outils de développement, nous avons utilisé [cinq tables de données d’entrée](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) et [les paramètres](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). Nous avons comparé les projets par identifiant. Nos propres calculs ont donné [les montants affichés](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) pour **303 projets sur 303**, dont 220 avec un montant nul. Avant arrondi, le total calculé était de 500 000 OP avec une erreur inférieure à un millionième d’OP. En arrondissant chaque ligne à deux décimales, 44 montants ont augmenté et 31 ont diminué. La somme a atteint 500 000,04 OP.

Nous avons ainsi reproduit l’écart dans notre calcul. Le [fichier publié](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) sert à afficher les résultats. Il ne permet de prouver ni quelle exécution du calcul l’a produit, ni si quelqu’un a reçu un paiement.

## Les mêmes lignes dans un ordre différent

| Essai | En hausse | En baisse | Inchangés | Somme en OP |
| --- | ---: | ---: | ---: | ---: |
| Ordre initial | 0 | 0 | 303 | 500 000,04 |
| Intervertir uniquement les deux lignes citées plus haut | 2 | 73 | 228 | 499 999,98 |
| Inverser l’ordre de toutes les lignes d’activité | 39 | 36 | 228 | 499 999,98 |
| Trier par mois, du plus ancien au plus récent | 42 | 33 | 228 | 500 000,02 |
| Inverser l’ordre uniquement à l’intérieur de chaque groupe de lignes consécutives du même mois | 0 | 0 | 303 | 500 000,04 |
| Inverser uniquement l’ordre des lignes relatives aux paquets logiciels | 0 | 0 | 303 | 500 000,04 |

Comparez chaque ligne à celle de l’ordre initial. Deux essais donnent le même total de 499 999,98. Quand on inverse l’ordre de toutes les lignes d’activité, le plus grand écart atteint 459,11 OP. Les projets admissibles restent les mêmes dans tous ces essais.

**Pourquoi l’ordre compte-t-il ici ?** Imaginez un tuyau qui se divise en deux. La branche ouest a un poids de 1. Pour la branche est, deux valeurs ont été relevées, 1 et 3. Gardez la dernière. Le rapport des poids est alors de 3 à 1. Lisez les mêmes relevés dans l’ordre inverse et le rapport passe à 1 pour 1.

Le [calcul](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) utilise [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). Quand une liaison entre les mêmes points réapparaît dans le même sens, le [graphe](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html) met à jour son poids. Seuls les poids positifs entrent dans le graphe. Une ligne lue plus loin dans le fichier peut correspondre à une date antérieure. Comme [l’étape de répartition](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) distribue un budget fixe, un changement peut aussi toucher d’autres projets.

## Qu’est-ce qui ferait changer la conclusion ?

Après avoir inversé l’ordre de toutes les activités, nous avons fait un essai sur deux lignes. En suivant l’ordre du fichier, nous avons retenu la première combinaison développeur-outil pour laquelle la première et la dernière ligne de poids positif correspondaient à des mois différents. Nous avons interverti ces deux lignes seulement. Dans un essai distinct, nous avons uniquement fait passer le [seuil de tolérance pour arrêter le calcul](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) de `1e-8` à `1e-12`. Lors de ce dernier essai, 6 montants ont varié de 0,01 OP chacun.

Deux programmes distincts ont donné les mêmes résultats pour les montants d’origine et pour l’inversion de toutes les lignes d’activité. Tous deux s’appuyaient sur la même méthode de départ. L’essai sur deux lignes a été fait par la suite. Ces essais ne révèlent ni les intentions des personnes concernées ni l’ordre que souhaite la communauté.

❓ Quel ordre compte pour cette tâche ? Essayez d’inverser l’ordre des pages d’un registre sans toucher aux dates. Essayez ensuite de changer les dates elles-mêmes. [Voyez ce qui se passe s’il manque une page](missing.md).

[Exemples hors ligne](../../research/conditions/replay.test.ts) · [Reproduire le calcul, si vous le souhaitez](../../research/conditions/replay.ts) · [Comment les scores parviennent au système de répartition](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

Depuis le dossier racine du projet, `bun test ./research/conditions/replay.test.ts` utilise des données fictives. Avec Bun 1.3.14, `bun run research/conditions/replay.ts --fetch` télécharge 7 fichiers de données publiques fixés à l’avance, vérifie leurs empreintes numériques et affiche les totaux et les décomptes. Dans les champs dont le nom se termine par `Cents`, les montants sont exprimés en centièmes d’OP.
