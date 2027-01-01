# Le train qui s’exécutait comme un programme

[📚 Guide de lecture](guide.md) · [English](../../integrations/word-check.md) · [🌐 15](../README.md)

↪ [Deux correctifs, un train](two.md)

**🟡 Essayez de ne changer qu’une chose** · [繁體中文](../../integrations/火車和程式.md) · [Comment contribuer](CONTRIBUTING.md)

> Pour traduire « le train circule », un outil emploie le verbe qui sert à dire « exécuter une instruction ». Corrigez la formulation pour le train. Peut-on toujours « exécuter un programme » ?

Le [correctif public d’OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) modifie une table d’expressions utilisée pour la conversion du chinois. Dans ce sens de conversion, l’ajout d’une seule entrée permet de traiter l’expression concernant le train comme un tout. Essayez la première ligne et prédisez ce qui se passera à la dernière.

| Entrée | Avant | Avec la nouvelle entrée |
| --- | --- | --- |
| 列车运行 · un train en circulation | 列車執行 | 列車運行 |
| 列车运行图 · un graphique de circulation des trains | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · un train qui exécute une tâche | 列車執行任務 | 列車執行任務 |
| 运行程序 · exécuter un programme | 執行程式 | 執行程式 |

**Qu’est-ce qui a changé ?** Consultez l’[ancien dictionnaire](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787), puis la [nouvelle entrée](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). Dans l’ancienne table, une partie de l’expression concernant le train pouvait être reconnue séparément. Une fois l’entrée ajoutée, l’expression la plus longue l’emporte. Un remplacement systématique modifierait aussi la troisième ligne.

## Un test en treize segments

Nous avons conservé [la même entrée de test et le même texte attendu](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) pour les trois exécutions. Comparez les treize segments séparés par des espaces.

| Quelle table ? | Segments conformes | Ligne entière |
| --- | ---: | --- |
| Version précédente | 11 sur 13 | Échec |
| Version corrigée | 13 sur 13 | Réussite |
| Même version corrigée, avec cette entrée désactivée en mémoire | 11 sur 13 | Échec |

Les deux premiers segments ont changé. Le moteur OpenCC 1.1.7 exécuté en local a donné les mêmes résultats pour la ligne entière et pour ses segments, en suivant les étapes de conversion habituelles avec la table des expressions de Taïwan fournie au format texte. Le [petit programme de lecture](../../integrations/word-check.ts) vérifie uniquement ce vocabulaire et ce sens de conversion. Pour cet exemple, il convertit dix caractères et retient l’expression correspondante la plus longue, en utilisant la première valeur de la liste.

Ce test vérifie l’effet d’une entrée précise dans un cas donné. La modification du dictionnaire utilisé dans le sens inverse, les autres expressions et versions, l’adoption effective du correctif et le montant d’une récompense sont des questions distinctes. Les treize segments d’un test ne constituent pas treize réalisations différentes.

<details>
<summary>Exécuter le petit programme de lecture</summary>

Exécutez les commandes suivantes avec Bun à la racine du projet. Aucun paquet supplémentaire n’est nécessaire. Les deux premières commandes s’exécutent hors ligne.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

La commande facultative suivante ne consulte que les deux révisions correspondantes de la table publique et un fichier de test. Elle vérifie les empreintes des fichiers avant de lire les données et n’exécute aucun code téléchargé. La vérification s’arrête si un fichier manque, si des données ont changé ou si un résultat est inattendu.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ Dans votre langue, pouvez-vous donner un exemple de phrase où un mot convient à une machine mais semble étrange pour un train ? Gardez un exemple à corriger et un autre qui doit rester inchangé.

## Qui a défini la réponse attendue ?

Le [ticket #1313](https://github.com/BYVoid/OpenCC/issues/1313) a été ouvert le 2026-06-14. Son texte actuel conteste la conversion de `列車運行` en `列車執行`. La mise à jour enregistrée le 2026-11-12 est antérieure au [correctif proposé](https://github.com/BYVoid/OpenCC/pull/1550) le 2026-12-18. Les deux comptes sont distincts. Cela ne permet d’établir ni qui les contrôlait ni à quelle date cette phrase a été écrite. L’expression figure aussi dans un document de [Taiwan Railways, mars 2024, point 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34). Cet exemple atteste son emploi dans un contexte précis.

| Qu’avait-on déjà consigné ? | Avant | Après |
| --- | ---: | ---: |
| [Dix segments d’origine](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| Premier segment ajouté, avec la formulation concernant le train déjà signalée | 0/1 | 1/1 |
| Deux autres segments ajoutés avec le correctif | 1/2 | 2/2 |

L’ancien test ne couvrait pas le cas du train. Le signalement avait décrit le problème. Les trois nouvelles paires précises d’entrées et de réponses attendues ont été fournies avec le correctif. Refaire le décompte sur l’ancienne version avec l’entrée désactivée revient à répéter la comparaison. Un test et sa réponse attendue peuvent concorder tout en étant tous deux erronés. [Comparez les deux fichiers de test](../../integrations/key-history.ts) avec `bun run integrations/key-history.ts --fetch`. Cet outil traite les deux tables et les deux fichiers de test comme des données à vérifier.
