# Douze fruits et un nom qu’on risque d’oublier

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/harvest.md) · [🌐 15](../README.md)

↪ [Deux vérifications à faire sur papier](desk.md)

**🟡 Exercice sur papier** · [繁體中文](../../research/outcomes/十二顆果實.md) · [Lire la préface](preface.md) · [Mathématiques](mathematics.md) · [Économie](economy.md)

🟡 [Et si l’on n’avait observé que la récolte de l’équipe au complet ?](evidence.md) Pour les combinaisons qui n’ont pas été testées, laissez la question ouverte.

> Dans dix ans, nous pourrons encore montrer ce qui a été réparé. Pourrons-nous retrouver la personne qui a fait la réparation ?

## Commencez par l’eau

Dans ce premier exemple, tout le monde a une carte. Une personne plante, une autre achemine l’eau par un tuyau et une troisième la transporte à la main. Il faut toujours planter. Quelle récolte chaque combinaison de ces actions permettrait-elle d’obtenir ? Prenez les mêmes 12 fruits pour chaque scénario.

| Eau disponible après la plantation | Plantation | Arrosage au tuyau | Transport à la main |
| --- | ---: | ---: | ---: |
| Seul le tuyau fonctionne | 6 | 6 | 0 |
| Chacune des deux méthodes suffit à alimenter tout le verger | 8 | 2 | 2 |
| Sans les deux méthodes réunies, on n’obtient aucun fruit | 4 | 4 | 4 |
| Le tuyau suffit. Avec la seule eau transportée à la main, on peut obtenir 6 fruits. | 7 | 4 | 1 |

Nous avons essayé les six ordres possibles et calculé ce que chaque action ajoutait en moyenne à la récolte. Dans la dernière ligne, le transport à la main n’ajoute 6 fruits que dans un seul cas. On plante d’abord, on apporte de l’eau à la main, puis on installe le tuyau. En moyenne, le transport à la main apporte 1 fruit. Cet [exercice sur la valeur de Shapley](mathematics.md) suppose que les autres solutions envisagées fonctionnent vraiment. Ni un compte supplémentaire ni des frais de calcul plus élevés ne prouvent qu’il existe une autre solution viable.

❓ À la deuxième ligne, la solution de secours se voit attribuer 2 fruits. Les deux personnes qui plantent et arrosent au tuyau pourraient à elles seules produire les 12 fruits. Auraient-elles aussi le droit d’emporter toute la récolte ailleurs ? La capacité de produire les fruits et le droit de les réclamer sont deux questions distinctes.

## Passons à deux parcelles distinctes

Sur une parcelle, la plantation et la pluie donnent 4 fruits. Tout le mérite y revient à la personne qui a planté. Sur l’autre, la plantation et l’arrosage au tuyau donnent ensemble 8 fruits, répartis à parts égales entre les deux personnes. Toute l’eau transportée à la main se perd en chemin. Les récoltes de ces deux parcelles distinctes peuvent s’additionner. Au total, la plantation reçoit 8 fruits, l’arrosage au tuyau 4 et le transport à la main 0.

| Quels faits peuvent être vérifiés ? | Parts individuelles | Communs | Statut de la carte inconnu | Attribution du travail à établir |
| --- | ---: | ---: | ---: | ---: |
| Contributions établies pour les deux parcelles, deux personnes admissibles | 12 | 0 | 0 | 0 |
| Absence de carte confirmée pour la personne chargée du tuyau | 8 | 4 | 0 | 0 |
| Personne chargée du tuyau identifiée, statut de sa carte inconnu | 8 | 0 | 4 | 0 |
| On ne sait qui a fait le travail que pour la parcelle arrosée par la pluie | 4 | 0 | 0 | 8 |

Dans chaque scénario, la personne qui a planté sur la parcelle arrosée par la pluie possède une carte vérifiée. Chaque ligne donne un total de 12. **Il s’agit de propositions de répartition.** Si les personnes ont reçu 8 fruits et que les 4 destinés aux communs sont en transit, la part attribuée aux communs est de 4, la quantité dont la réception est confirmée est de 0 et le transfert en attente de confirmation porte sur 4 fruits. Ne comptez chaque fruit qu’une fois. Comparez [trois livraisons](../../research/outcomes/fruit-receipts.csv). Si les 4 fruits restants vont à la personne qui a planté, le total est toujours de 12. Cette personne reçoit 4 fruits de trop et il en manque 4 aux communs. [Suivez la trace du reçu](receipts.md).

## Dix ans plus tard

| Quelles traces reste-t-il ? | Que peut-on encore prouver ? |
| --- | --- |
| Un test daté et une référence à une version précise | L’effet de la réparation dans ces conditions. Vérifiez séparément l’usage qui en a été fait par la suite. |
| Seuls subsistent le nom de l’action et une déclaration d’absence de carte | On pourra peut-être retrouver le travail effectué. Ces seuls éléments ne permettent ni d’identifier la personne ni d’affirmer qu’elle a choisi l’anonymat. |
| Quelqu’un affirme plus tard être l’auteur du travail | Consignez cette revendication comme telle. Vérifiez quelles preuves indépendantes existent et ce que la personne souhaite rendre public. |

Quand il est confirmé qu’une personne n’a pas de carte, le Jardin considère sa part comme une contribution aux communs. Cela indique où va la part. Pour conclure que la personne a voulu renoncer à toute reconnaissance, il faut d’autres preuves. L’absence de compte ou la perte d’un portefeuille ne tranche pas ces questions. Une revendication ultérieure ne permet pas de reprendre automatiquement une part déjà versée aux communs.

🟡 Essayez de conserver une référence publique au travail et au test, sans coordonnées personnelles ni reçus privés. Si l’on ne peut pas établir qui a fait le travail, dites-le. Si le lien permettait d’identifier une personne qui souhaite rester anonyme, ne le rendez pas public. Conserver une référence ne garantit pas que les preuves auxquelles elle renvoie resteront accessibles.

❓ Comment permettre à quelqu’un de revenir de son plein gré dans dix ans et de prouver sa contribution sans figurer dans un classement public ? Faut-il confier la conservation des preuves nécessaires à quelqu’un ? Si oui, à qui ?

[Refaire le calcul](../../research/outcomes/harvest.test.ts) · [Qu’est-ce qui compte comme résultat ?](outcomes.md)

```sh
bun test ./research/outcomes/harvest.test.ts
```
