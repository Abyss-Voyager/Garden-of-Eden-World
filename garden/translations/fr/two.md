# Deux correctifs, un train

[📚 Guide de lecture](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [Un autre verger, une courte expression](other.md)

**🟡 Soumettez les mêmes modifications à deux tests différents** · [繁體中文](../../integrations/兩行詞.md) · [Le premier correctif](phrases.md) · [Qui a écrit le test ?](credit.md)

Ces deux mots chinois désignent des trains. Le [premier correctif](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) préserve `列車運行` (A). Le [correctif suivant](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) préserve `火車運行` (B). Que se passe-t-il si l’on évalue les deux avec le premier test ?

| Entrées actives dans une copie | [Test initial de 13 segments](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [Test suivant de 24 segments](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | La phrase du deuxième test est-elle entièrement correcte ? |
| --- | ---: | ---: | --- |
| Aucune | 11 | 14 | ❌ |
| A seule | 13 | 16 | ❌ |
| B seule | 11 | 22 | ❌ |
| Les deux | 13 | 24 | ✅ |

Le premier test ne porte jamais sur B. Dans le test le plus long, seule l’entrée A corrige les segments 1 et 2. Seule l’entrée B corrige les segments 4 à 11. Les 14 autres étaient déjà corrects. Une petite variation du test change ce qu’on peut observer du travail accompli.

## Que comptons-nous ?

Commencez par ajouter A, puis B. Recommencez en inversant l’ordre. Pour chaque entrée, calculez la moyenne de ce qu’elle apporte dans les deux ordres.

| Question | Apport moyen de A | Apport moyen de B |
| --- | ---: | ---: |
| Combien de segments corrects en plus dans le premier test ? | 2 | 0 |
| Combien de segments corrects en plus dans le deuxième test ? | 2 | 8 |
| La phrase du deuxième test est-elle entièrement correcte, si une réussite vaut 1 ? | 1/2 | 1/2 |

Dans la dernière ligne, quel que soit l’ordre, c’est la deuxième entrée ajoutée qui rend la phrase entièrement correcte. Chaque entrée occupe cette position une fois. Multiplier les exemples d’une même expression peut augmenter son poids apparent. Les effets observés concernent un test dans des conditions précises. Ils ne permettent de déterminer ni la part d’une personne, ni le nombre de personnes aidées, ni le nombre de résultats distincts.

## En remontant plus loin dans le temps

Sur les mêmes 24 segments, [une version du dictionnaire datant d’octobre](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) en donnait 14 de corrects. Juste [avant A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786), on en comptait 14, puis 16 après A. Juste [avant B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138), on en comptait 16, puis 24 après B. Dans les deux essais à 14, les échecs portaient sur les mêmes segments. Il en allait de même pour les deux essais à 16. D’autres entrées ont changé entre les deux correctifs. Ces versions successives ne prouvent pas que les expressions n’avaient jamais été traitées correctement auparavant.

Le premier tableau repose uniquement sur le [dictionnaire après B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), dont certaines entrées ont été retirées en mémoire. Le cas où seule B est active est hypothétique. Nous avons aussi traité les 24 segments avec la version 1.1.7 d’OpenCC installée localement et les mêmes dictionnaires au format texte. Les réussites et les échecs concordaient. Le moteur et le petit [outil de comparaison](../../integrations/two-entries.ts) utilisent le même test et le même texte attendu.

<details>
<summary>Répéter la comparaison</summary>

La première commande utilise des cas témoins fictifs en local. La seconde vérifie sept fichiers de données publics dans des versions précises. Elle reproduit uniquement ce cas, dans un seul sens de conversion. Elle n’installe ni n’exécute le projet d’origine.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Avant de commencer, demandez-vous ce que la personne qui sollicite de l’aide doit pouvoir lire correctement. Qu’est-ce qui doit continuer à fonctionner après la modification ?

## 🟡 Et si une autre ligne pouvait remplir les deux fonctions ?

Sur une copie uniquement, ajoutez une entrée plus courte, C, qui s’écrit `車運行`. Elle ne figurait pas dans le dictionnaire testé. Nous avons inventé cette autre possibilité sans suggérer que le projet devrait l’adopter.

| Avec le deuxième test | A | B | C |
| --- | ---: | ---: | ---: |
| Partez des trois entrées actives. Combien de segments cessent d’être corrects si vous retirez une entrée ? | 0 | 0 | 0 |
| Nombre moyen de segments corrects supplémentaires pour les six ordres d’ajout possibles | 1 | 4 | 5 |
| Gain moyen si seule compte une phrase entièrement correcte | 1/6 | 1/6 | 4/6 |

L’entrée C à elle seule donne les 24 segments corrects. Il en va de même pour A et B réunies. Sur les six ordres possibles, C rend la phrase entièrement correcte quatre fois, A et B une fois chacune. Modifier l’éventail des solutions disponibles change ces chiffres alors que le texte final reste identique. C ne figurait pas dans le travail d’origine. L’inventer après coup ne donne aucun mérite au titre du travail passé.

Sur les 323 cas du [fichier le plus récent](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json), 117 donnent une réponse pour ce sens de conversion. Aucune des 116 autres entrées ne contient l’expression courte, ni en caractères traditionnels ni en caractères simplifiés. Pour chacune de ces 116 entrées, le moteur local a produit le même texte dans les huit combinaisons. Seuls 65 de ces textes correspondaient aux réponses fournies. Nous avons utilisé le moteur local en version 1.1.7 avec un dictionnaire régional plus récent, sans modifier les autres étapes du traitement. Nous n’avons pas déterminé la cause des 51 autres écarts.

Exécutez `bun run integrations/substitute.ts --fetch` pour tester les [huit combinaisons et la recherche littérale](../../integrations/substitute.ts). Cette commande utilise le petit outil de comparaison et deux fichiers publics. L’essai du moteur complet a fait l’objet d’une vérification locale distincte. Le [dernier exercice](../../integrations/two-entries.test.ts) montre pourquoi la réponse attendue pour un nouvel exemple doit être justifiée par des éléments propres à cet exemple.

[Quelles réponses ont changé quand nous avons remplacé d’autres dictionnaires ?](changes.md) Lors d’une comparaison sur ces mêmes 116 entrées, 29 résultats se sont mis à concorder avec les réponses attendues et quatre ont cessé de concorder.
