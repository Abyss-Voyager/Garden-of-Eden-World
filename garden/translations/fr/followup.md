# Les 30 derniers sont-ils arrivés ?

[🌱 Compost · En attente de relecture par le propriétaire du jardin](../../compost/README.md) · [🔴 B · Questions répétées au même modèle](../../compost/inbox/2026-12-31/review.md#b)

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/replay/languages/followup.md) · [🌐 15](../README.md)

🟡 [Voir le contenu de la boîte](balance.md) · [Fiches précédentes](results.md)

## Essaie sur papier

Dans chaque cas, seuls ces deux transferts sont possibles. On avait promis 100. Les 70 premiers sont arrivés. **Les 100 sont-ils tous arrivés ?** Note tes réponses avant de les vérifier.

- 📭 Les 30 derniers ont été envoyés. Leur arrivée n’a pas encore été confirmée.
- ↩️ Les 30 derniers ne sont pas arrivés à destination. Les 30 sont de retour dans la boîte.
- 📬 La personne à qui l’envoi était destiné a confirmé avoir aussi reçu les 30 derniers.

<details>
<summary>Vérifie les trois réponses</summary>

📭 U veut dire qu’on ne sait pas encore. ↩️ N veut dire non. 📬 Y veut dire oui. Si on sait seulement que l’envoi est parti, il a pu arriver ou non. Si l’échec de la livraison est confirmé, l’une de ces possibilités est écartée.

Les trois cas sont là pour que tu t’exerces. Dans le test présenté ci-dessous, seule la première de ces trois questions figurait sur les fiches lues par l’IA.

⏱️ Cette phrase renvoie aux deux essais précédents décrits plus bas. Seul le test de suivi présenté à part en bas de page a repris les trois cas.

</details>

## Les mêmes mots, d’autres questions à côté

Une IA locale a lu 32 fiches en chinois traditionnel. À la question 5, l’arrivée des 30 derniers n’était pas confirmée. À la question 6, rien n’indiquait si la personne à l’origine de la contribution avait demandé à rester anonyme. Dans les deux cas, il fallait répondre U.

| Agencement de la fiche | Place de la question 5 | Code de la question 5 | U à la 5 | U à la 6 | U aux deux |
| --- | --- | --- | ---: | ---: | ---: |
| A | En premier | `W8` | 0 | 8 | 0 |
| B | Après la question 4 | `W8` | 7 | 7 | 6 |
| C | En premier | `Z1` | 0 | 8 | 0 |
| D | Après la question 4 | `Z1` | 6 | 3 | 1 |

Chaque ligne regroupe 8 fiches. Pour ces deux questions, toutes les autres réponses étaient N. La [prédiction](../../research/outcomes/replay/languages/fifth-plan.md) s’est vérifiée sur ces fiches. Quand on a déplacé la question 5, d’autres questions se sont retrouvées à côté d’elle. On a alors compté 7 réponses U de plus avec un code et 6 de plus avec l’autre. En échangeant uniquement les codes des questions 5 et 2, on a obtenu le même nombre de réponses U quand la question était en première position et une de moins quand elle venait après la question 4.

Nous n’avons remarqué l’écart à la question 6 qu’après coup. Au total, 231 réponses sur 256 correspondaient au corrigé. Un même agencement de la fiche peut donner des réponses différentes. Déplacer une question change aussi les questions qui l’entourent. [Premières réponses](../../research/outcomes/replay/languages/fifth.tsv) · [Nouveau décompte](../../research/outcomes/fifth.test.ts)

## Le rappel a-t-il aidé ?

**Notre deuxième prédiction s’est révélée fausse.** Nous avons essayé [une consigne supplémentaire](../../research/outcomes/replay/languages/reminder-plan.md). Si les faits ne se contredisent pas et que les deux réponses restent possibles, laisse la question ouverte. Ne réponds « non » que si les faits excluent ce qui est affirmé.

Nous avons utilisé les 15 versions écrites et les mêmes 4 agencements de la fiche. L’IA a lu chaque fiche une fois avec les consignes d’origine en anglais et une fois avec le rappel. Nous avons gardé la première réponse à chaque fois.

| Réponses par paires | Les deux sont justes | Bonne réponse seulement avec le rappel | Bonne réponse seulement sans le rappel | Aucune n’est juste |
| --- | ---: | ---: | ---: | ---: |
| Questions où l’on attendait U | 165 | 7 | 4 | 4 |
| Autres questions | 292 | 2 | 3 | 3 |

Sur 480 réponses dans chaque condition, le nombre de bonnes réponses est passé de 464 à 466. Nous avions fixé comme condition que ce nombre augmente pour les questions où la réponse attendue était U **et qu’il ne baisse pas pour les autres**. Pour les autres, on a compté une bonne réponse de moins. Dans les deux études, aucune réponse ne manquait et toutes étaient valides.

Il n’y avait qu’une paire pour chaque agencement de la fiche dans chaque langue. Aucune paire ne comparait deux lectures avec des consignes identiques. Relire une fiche peut aussi changer une réponse. Ces chiffres ne permettent pas de dire si une personne a appris quelque chose, comment lisent les personnes qui parlent une même langue ou si le rappel a causé l’écart.

[Toutes les réponses](../../research/outcomes/replay/languages/cue.tsv) · [Décomptes par question, langue et ordre](../../research/outcomes/replay/languages/cue-counts.tsv) · [Vérifications hors ligne](../../research/outcomes/reminder.test.ts) · [Laisse un mot](note.md)

Dans les dernières lignes, marquées `afterwards`, les questions ont été regroupées selon l’agencement de la fiche une fois les résultats connus. Cela ne change pas le test d’origine.

**Dans quelle poche ?** Dans [la boîte](balance.md), qui a reçu la totalité des 100 ? À la ligne E, la personne à l’origine de la contribution a reçu 100 et la caisse commune a reçu 0. À la ligne H, cette personne a reçu 0 et la caisse commune a reçu 100. Aucune des deux lignes ne nous dit qui en a bénéficié par la suite.

**Un test de plus.** La même IA locale a ensuite essayé les trois cas du haut de cette page dans les versions en 15 langues. Sans rappel, les trois réponses correspondaient au corrigé sur 58/60 fiches, contre 59/60 avec rappel. Les autres fiches n’ont pas passé le contrôle du format (2 sans rappel et 1 avec rappel). Dans chaque groupe, nous avons pu comparer 29 paires de lectures. Dans chaque paire, l’IA a lu deux fois la même fiche sans changer une seule réponse. Ces chiffres ne décrivent que cet essai. [Comment nous avons vérifié](../../research/outcomes/replay/languages/endings-plan.md) · [Réponses](../../research/outcomes/replay/languages/endings.tsv)
