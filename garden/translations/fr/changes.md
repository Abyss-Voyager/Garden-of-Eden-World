# Quatre modifications, quatre correspondances perdues

[🌱 Compost · En attente de relecture par le propriétaire du jardin](../../compost/README.md) · [🔴 A · Même test réutilisé](../../compost/inbox/2026-12-31/review.md#a)

[📚 Guide de lecture](guide.md) · [English](../../integrations/changes.md) · [🌐 15](../README.md)

**🟡 Une comparaison locale** · [繁體中文](../../integrations/答對更多以後.md) · [Le train](two.md) · [Lire les lignes](../../integrations/examples/changes.csv)

**Avant les modifications, 65 réponses concordaient avec le résultat attendu. Après, on en comptait 90. Toutes les concordances initiales ont-elles été conservées ?**

Ici, « avant » désigne `base`, la première configuration mixte. L’installation d’origine sans modification donnait 31 correspondances. Nous comparons les trois points de départ ci-dessous.

<details>
<summary>Examinez les lignes 3, 17, 60 et 113</summary>

Ces quatre réponses concordaient avec le résultat attendu avant les modifications et ont cessé de concorder ensuite. Pour 29 autres, c’est l’inverse. Le total a augmenté de 25. Repérez les quatre numéros dans la première colonne, `eligible_row`. Une ligne représente un cas de test dans cette comparaison. Elle ne renseigne pas sur le nombre de personnes qui utilisent l’expression en question.

| Parmi les 116 autres cas | Concordance après | Écart après |
| --- | ---: | ---: |
| Concordance avant | 61 | 4 |
| Écart avant | 29 | 22 |

Parmi les 22 réponses qui ne concordent toujours pas, cinq ont changé. Les 17 autres sont identiques aux réponses précédentes.

</details>

## La même modification peut-elle aider et nuire à la fois ?

Prenez une phrase en chinois. Déterminez d’abord comment la découper en mots (`S`). Recherchez ensuite les expressions (`P`). Ces deux étapes font appel au même fichier à deux endroits différents. Essayez de modifier les données d’une seule étape à la fois.

| Correspondances sur 116 | Recherche d’expressions, version initiale | Recherche d’expressions, version plus récente |
| --- | ---: | ---: |
| Découpage en mots, version initiale | 65 | 78 |
| Découpage en mots, version plus récente | 64 | 85 |

Modifier uniquement le découpage fait perdre une correspondance. Associée à la nouvelle recherche d’expressions, cette même modification en fait gagner sept. Les deux effets gardent le même sens lorsqu’on fait varier les deux autres paramètres, à savoir la conversion des caractères (`C`) et les variantes régionales (`V`). Les quatre modifications réunies donnent 90 correspondances.

🟡 Essayez tous les ordres possibles pour appliquer les quatre modifications. Sur les 24 ordres, les gains moyens sont respectivement de 3, 18, 1,5 et 2,5 correspondances dans l’ordre `S P C V`. Si vous modifiez le fichier commun en une seule fois pour les deux étapes, il reste six ordres possibles. Les moyennes passent alors à 21, 1,5 et 2,5. Les deux méthodes donnent ici un total de 25. Il faut distinguer un fichier, une étape et une personne. Ces chiffres n’attribuent à personne ni paiement ni rang.

## Ce que nous avons vérifié

Nous avons retenu les 117 cas pour lesquels un résultat `s2twp` était fourni, parmi les 323 du [fichier de test dans sa version de référence](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json). Nous avons mis de côté la question du train à l’origine de cette étude. La réponse concordait dans les 16 combinaisons. C’est la ligne 88 sur 117 et la ligne 268 de la liste complète. Les deux numérotations commencent à 1.

[Refaites le décompte des observations enregistrées](../../integrations/changes.test.ts) avec `bun test ./integrations/changes.test.ts`. Seuls les chiffres sont vérifiés. Pour `base`, les quatre étapes utilisent les anciens fichiers. Chaque colonne suivante indique les modifications activées. Les étiquettes comparent le résultat obtenu à la réponse fournie et au résultat de référence.

| Étiquette | Signification |
| --- | --- |
| `pass` | Concordance maintenue |
| `loss` | Concordance perdue |
| `gain` | Nouvelle concordance |
| `miss` | Texte inchangé, écart persistant |
| `other` | Texte modifié, écart persistant |

<details>
<summary>Comment les résultats ont été obtenus</summary>

Nous avons conservé le moteur OpenCC 1.1.7 installé et [l’ordre de conversion initial](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json). Nous avons comparé les fichiers texte de la [version 1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) et de [la révision plus récente](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). Nous avons fait varier `STPhrases` pour le découpage et pour la recherche d’expressions. Aux autres étapes, nous avons fait varier `STCharacters` et `TWVariants`. Nous avons toujours conservé la version la plus récente de `TWPhrases`, y compris les deux entrées désignant le train.

Pour chacune des 16 combinaisons, utilisez les lignes des dictionnaires en UTF-8, en ignorant les lignes vides et les commentaires commençant par `#`. Convertissez chaque entrée en entier et comparez le résultat à la chaîne attendue, caractère par caractère. Respectez l’ordre des cas dans le fichier. La [liste des entrées](../../integrations/examples/dictionary-inputs.csv) indique les versions et les empreintes des fichiers. Lors d’une deuxième vérification, nous avons remplacé les anciens fichiers texte par les dictionnaires installés. Les deux configurations ont donné des résultats identiques dans les 1 872 comparaisons.

Le mélange des versions est délibéré. La [configuration plus récente](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) comporte des dictionnaires supplémentaires et des étapes de traitement différentes. Nous n’avons ni exécuté cette version ni évalué la qualité linguistique en général. Une correspondance avec le texte fourni ne prouve pas que la formulation est correcte.

</details>

❓ Laquelle des quatre correspondances perdues vous ferait changer de décision ? Donnez un exemple où l’ancienne formulation a son importance.

## Que s’est-il passé lorsque nous avons remis les anciennes entrées ?

🟡 **Notre prédiction ne s’est pas vérifiée.** Après avoir constaté les quatre pertes, nous avons enregistré un [plan](../../integrations/examples/return-plan.json) dans `615dfee`. Nous pensions rétablir les quatre correspondances sans en perdre une seule des 90 obtenues. Nous avons repris les mêmes questions.

Partez de `SPCV`. Conservez toutes les entrées de la version plus récente. Ajoutez soit une seule clé manquante (`二极管` à la ligne 3), soit les 713 clés manquantes du fichier antérieur `STPhrases`, avec leurs valeurs d’origine. Ne modifiez que les étapes retenues. Comparez [les six essais](../../integrations/examples/return-data.csv) aux 90 correspondances en laissant de côté le cas du train comme auparavant. La réponse à ce cas est restée conforme dans chaque essai.

| Essai | Correspondances sur 116 | Lignes devenues conformes | Lignes qui ne sont plus conformes |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

Le dernier essai a rétabli les quatre correspondances. Il a également fait perdre trois des correspondances acquises précédemment. Le seul score final ferait apparaître un gain d’une correspondance. S’en tenir aux quatre cas sélectionnés masquerait les trois pertes.

## Quel changement a protégé ce qui fonctionnait déjà ?

Revenons aux 16 combinaisons initiales. Aux lignes 67 et 80 aussi, la réponse a cessé de concorder à certaines étapes intermédiaires. Dans les deux cas, la concordance a été rétablie à la fin. Sur les mêmes 24 ordres, on peut suivre séparément deux évolutions. La première colonne de chiffres suit les 51 écarts initiaux. La seconde suit les 65 correspondances initiales. Chaque chiffre indique la variation moyenne du décompte au moment où l’on applique la modification concernée.

| Modification | Nouvelles correspondances | Pertes de correspondances initiales | Variation nette |
| --- | ---: | ---: | ---: |
| `S` | 5,5 | 2,5 | 3 |
| `P` | 18,5 | 0,5 | 18 |
| `C` | 2 | 0,5 | 1,5 |
| `V` | 3 | 0,5 | 2,5 |

## Ces quatre cas ont-ils échoué dans les tests du projet d’origine ?

Le point de départ compte. Avec ses propres dictionnaires, le [paquet installé en version 1.1.7](../../integrations/examples/installed.csv) a reproduit 31 des 116 réponses attendues de la version plus récente. Parmi les lignes 3, 17, 60 et 113, seule la ligne 3 concordait. La réponse sur le train ne concordait pas. Notre configuration mixte de référence, qui donnait 65 correspondances, utilisait déjà un dictionnaire régional plus récent.

Pour la révision plus récente, [les tests du projet d’origine](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541) indiquent une réussite pour `CommandLineConvertTest.ConvertFromJson`. Le [code de test](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) lit les chaînes attendues pour chaque configuration, lance le convertisseur avec `--include-tofu-risk-dictionaries`, compare chaque ligne et vérifie le nombre de lignes. Le fichier contient les quatre cas. Ces éléments indiquent que les quatre réponses concordaient lors de cet essai. Nous n’avons vu que le résultat d’ensemble, sans disposer des chaînes produites pour chaque cas ni relancer cette version compilée en local.

La [compilation](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) génère un dictionnaire supplémentaire à partir d’expressions régionales. La configuration plus récente l’utilise aux deux étapes. Plusieurs éléments ont changé. Le seul résultat des tests ne permet pas d’identifier la modification qui a rendu une réponse donnée conforme.

❓ Si un essai préserve davantage d’usages antérieurs et qu’un autre corrige davantage d’exemples à l’origine du test, pour quels usages nous manque-t-il encore un exemple fourni par un lecteur ?

## Un même résultat final, trois points de départ

Gardez le résultat de `all-SP` fixé à 91 correspondances. Masquez la première colonne et essayez de répondre à la question « Combien de correspondances avons-nous perdues ? »

| Point de départ | Gains | Pertes |
| --- | ---: | ---: |
| Installation d’origine, 31 correspondances | 60 | 0 |
| `base`, 65 correspondances | 26 | 0 |
| `SPCV`, 90 correspondances | 4 | 3 |

De son côté, `all-S` aboutit à 92 correspondances. Cette configuration conserve les 31 correspondances de l’installation d’origine et les 90 de `SPCV`. Elle ne retrouve pas celles des lignes 60 et 113 de `base`. Les tests du projet d’origine ont utilisé une option explicite. Ce que voit un lecteur avec les réglages par défaut d’une installation plus récente reste à vérifier séparément.
