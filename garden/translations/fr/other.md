# Un autre verger, une courte expression

[📚 Guide de lecture](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [Un horaire de train et un programme informatique](packed.md)

🟡 [Les deux entrées sur les trains](two.md) · [Retrouvez l’enregistrement d’origine](desk.md)

Dans un dictionnaire, nous avons essayé une courte expression en guise de remplacement. Cette même expression figure bel et bien dans [un autre dictionnaire](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). Peut-on retrouver ce qui a changé pour le lecteur ?

## Cachez deux lignes avec le doigt

Utilisez chaque fois les mêmes [24 parties d’un test d’OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202). Dans une copie de l’autre dictionnaire, choisissez lesquelles des trois entrées afficher, sans rien changer d’autre. C conserve [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). D conserve `運行時間`. E remplace `運行時` par `執行時期`. [Les deux dernières se chevauchent](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Entrées visibles | Correspondances sur 24 | Résultat de la partie 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Commencez avec CDE. Masquez uniquement D. Le total reste à 23, mais le résultat change. Recommencez et masquez uniquement E. Le résultat reste le même. Si vous masquez les deux, le résultat de la partie 14 correspond à la réponse de référence `執行時間`. Le total atteint 24.

Cette fois, commencez avec les trois entrées masquées. Affichez uniquement D. La partie 5, celle qui parle d’un train (`火车运行时间`), correspond maintenant au corrigé. La partie 14 (`运行时间`) ne correspond plus au corrigé. Le total reste à 14. De quelle phrase le lecteur avait-il besoin ?

## Que peut-on retracer ?

Toutes les dates se rapportent à décembre 2026 et sont indiquées en UTC. Le 20, l’entrée `列車運行` apparaît dans [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde), puis dans [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). Le 26, [une proposition sur les trains](https://github.com/BYVoid/OpenCC/pull/1564) a été déposée dans OpenCC. Plus tard dans la journée, [opencc-fmmseg a remplacé l’entrée la plus longue](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) par C et a ajouté D. Le 27, OpenCC [a intégré une autre entrée](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), `火車運行`.

Les dates seules ne nous disent pas qui a emprunté l’idée à qui. Une [deuxième vérification d’un registre](desk.md) montre comment cette idée a servi ici. Pour établir qu’un autre groupe en a bénéficié, cherchez quelle était sa tâche, ce qui s’est passé avant et après et ce qui a changé d’autre. ❓ Ces éléments nous manquent encore pour ces lecteurs.

[Notre petite comparaison](../../integrations/other-garden.ts) et une vérification locale avec OpenCC 1.1.7 ont donné les mêmes résultats pour les huit lignes. Lors de la vérification locale, nous avons conservé les réglages de `s2twp` tels qu’ils étaient à l’installation et remplacé uniquement la table des expressions de Taïwan. Nous n’avons pas exécuté le logiciel de l’autre projet. Ce test mesure la concordance avec un seul corrigé. Un autre corrigé pourrait inverser le résultat de la comparaison.

[Exemples hors ligne](../../integrations/other-garden.test.ts) · [Vérifiez les deux fichiers de données publics](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
