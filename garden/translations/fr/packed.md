# Un horaire de train et un programme informatique

[📚 Guide de lecture](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [Les trois entrées C, D et E](other.md) · [Huit observations enregistrées](../../integrations/engine-words.csv)

Comment terminer l’expression `运行时间` ? [Un document ferroviaire](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) emploie `運行時間` pour parler d’un trajet prévu à l’horaire. [Un manuel de programmation](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) emploie `執行時間` pour indiquer le temps que prend l’exécution d’un programme. Ce sont des exemples d’usage. Ils ne constituent pas un vote en faveur d’un dictionnaire.

## Changez une réponse et gardez tous les résultats tels quels

Pour la partie 14, nous n’avons pas la phrase qui donnerait le contexte. Dans la colonne de droite, nous essayons la formulation du document ferroviaire à la place de la réponse d’OpenCC. Nous avons ainsi créé nous-mêmes un second corrigé.

| Entrées visibles | OpenCC | Formulation ferroviaire pour la partie 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Lisez les deux colonnes de haut en bas. À gauche, avec la seule entrée C, les 24 résultats correspondent au corrigé. À droite, on obtient les 24 correspondances aussi bien avec CD qu’avec CDE. Le programme a produit exactement le même texte pour les deux colonnes. Seule la question que nous avons posée à propos de ce texte a changé.

Nous avons ensuite soumis au programme deux textes supplémentaires, `列车在同区间排定之运行时间` et `程式的运行时间`, adaptés des exemples ci-dessus. Nous avons vérifié uniquement la fin de chaque texte. Sur les huit réglages, quatre ont donné la formulation du document ferroviaire et deux celle du manuel de programmation. Aucun n’a donné les deux à la fois. Ces deux vérifications sont distinctes des 24 précédentes.

## Quelle copie avons-nous vérifiée ?

Nous avons suivi le code depuis [le constructeur par défaut](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) jusqu’au [module qui charge les données](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225). Dans la table des expressions de Taïwan fournie avec le programme, les 1 277 clés de recherche et le premier choix proposé pour chacune correspondaient au contenu du fichier texte. [Un autre test](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) renvoie à un fichier différent qui porte le même nom. Sa table contient 849 clés et aucune des trois entrées.

❓ Nous avons cherché des exemples sur les trains ou la durée dans les 11 fichiers Rust situés directement dans le dossier [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests). Nous n’avons retrouvé ni la suite exacte de caractères `車運行` ni la suite `運行時間`, que ce soit en chinois simplifié ou en chinois traditionnel. [Deux tests de ce dossier](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) portent sur d’autres mots. Nous pouvons vérifier quelles entrées accompagnent cette version du code source. Nous ignorons encore si tel ou tel lecteur les a utilisées ou en a tiré profit.

Les [lignes enregistrées](../../integrations/engine-words.csv) proviennent d’OpenCC `1.1.7+ds1-1ubuntu0.1` sur notre ordinateur. Nous avons changé uniquement la table des expressions de Taïwan dans `s2twp`. Les parties sont dans l’ordre initial et chaque Y indique une correspondance avec le corrigé. Nous avons converti séparément le début de chaque texte. Les deux dernières colonnes conservent la fin qui suit ce début converti. Les [tests hors ligne](../../integrations/packed.test.ts) lisent ces observations. La [comparaison facultative](../../integrations/packed.ts) lit quatre fichiers de données publiques choisis à l’avance et vérifie les 24 parties avec notre petit programme de comparaison. Aucune des deux commandes ne relance le moteur de conversion local ni le logiciel de l’autre projet.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
