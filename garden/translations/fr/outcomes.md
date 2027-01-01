# Qu’est-ce qui compte comme résultat ?

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/README.md) · [🌐 15](../README.md)

↪ [Gardez un indice pour demain](note.md) · [Qui a consigné ce qui devait rester inchangé ?](credit.md) · [Le verger se porte-t-il mieux qu’hier ?](cycle.md) · [Un seul outil. Combien de problèmes a-t-il résolus ?](one.md)

[繁體中文](../zh-Hant/README.md) · [Philosophie](causes.md) · [Ressources](water.md) · [Jardin](README.md)

🍎 [Suivre 12 fruits du champ jusqu’au registre](harvest.md) · Pourrons-nous encore retrouver la personne qui a contribué à la récolte dans dix ans ?

🟡 **Définition de travail. Un résultat décrit ce qu’une personne a accompli, préservé ou appris pour répondre à un besoin ou à une question précise. Il s’appuie sur des preuves que d’autres peuvent vérifier.**

Qu’est-ce qu’une personne peut désormais faire, conserver ou savoir ? Décrivez les personnes concernées sans révéler leur identité. Consignez le lieu ou la version, la période d’observation et les preuves. Une surprise peut faire naître une nouvelle question. Notez à quel moment elle s’est posée pour la première fois.

> La pompe a-t-elle terminé son cycle ? L’eau est-elle arrivée au verger au plus tard à l’aube ?

Le journal de la pompe peut répondre à la première question. Pour la seconde, une seule observation fiable de l’arrivée d’eau pendant la période convenue suffit à établir que l’eau est arrivée au moins une fois. Un point de sortie à sec à l’aube ne nous dit pas si de l’eau est arrivée plus tôt. Pour affirmer qu’il n’est pas arrivé d’eau, il faut des observations fiables couvrant toute la période.

Pour affirmer que **la pompe a fait la différence**, il nous faut des éléments sur ce qui se serait passé sans elle. Pour affirmer que **les deux jardins ont été alimentés en eau**, il faut vérifier chacun d’eux.

## Jusqu’où tient le raisonnement ?

D’une ligne à l’autre, la question posée ou les preuves disponibles changent. Le verger est fictif.

| Affirmation de départ | Qu’est-ce qui la remet en question ? | Qu’est-ce qui résiste à la vérification ? | Question suivante |
| --- | --- | --- | --- |
| Un travail terminé résout le problème. | La pompe a tourné alors que la vanne était fermée. | Le journal atteste le fonctionnement de la pompe. Pour vérifier l’arrivée d’eau, il faut un relevé au point de sortie. | Qu’a reçu le verger ? |
| Le verger a reçu de l’eau, donc la pompe était essentielle. | Un réservoir surélevé plein peut alimenter le même point de sortie. | L’arrivée d’eau est établie. Pour savoir si la pompe était indispensable, il faut tenir compte de l’autre source d’alimentation disponible. | Et si le réservoir est vide ? |
| Chaque ressource doit fonctionner à elle seule. | Quand le réservoir est vide, il faut à la fois la pompe et le courant pour acheminer l’eau. | La combinaison peut répondre au besoin. | Quel élément achemine l’eau ? Lequel permet de vérifier qu’elle est arrivée ? |
| S’il n’y a pas de relevé, c’est que l’eau n’est pas arrivée. | On ne disposait d’aucun des deux moyens d’observation. | On ignore si l’eau est arrivée. | Un essai infructueux pourrait-il encore nous apprendre quelque chose ? |
| Si l’eau n’arrive pas, on n’apprend rien. | Dans une configuration connue, le point de sortie reste à sec pendant tout l’essai. | L’essai montre que cette configuration ne suffit pas dans les conditions du test. L’eau n’est toujours pas arrivée comme prévu. | Qu’apporterait une deuxième vérification ? |
| Un deuxième rapport prouve que l’eau est arrivée une deuxième fois. | Quelqu’un copie la même observation. | Il n’y a qu’une seule affirmation concernant l’arrivée d’eau. Une vérification indépendante pourrait lever un désaccord à son sujet. | L’absence de changement peut-elle être une réussite ? |
| Un tuyau intact prouve que la protection a fonctionné. | Un tuyau sans protection pourrait lui aussi tenir. | Si, à conditions égales, le tuyau cède quand on retire le dispositif de protection, cela plaide en faveur de l’efficacité de ce dispositif dans ces conditions. | Et si le risque venait de l’intervention ? |
| La réouverture de la vanne a amélioré le service. | C’est la même personne qui l’avait fermée auparavant. | L’alimentation en eau a été rétablie. L’interruption antérieure reste consignée. | Qui d’autre a été touché ? |
| La parcelle à l’est reçoit de l’eau, donc tout va bien dans le verger. | La parcelle à l’ouest ne reçoit plus d’eau. | Signalez les deux effets. Reste à savoir si ce compromis est acceptable. | Un usage ultérieur peut-il répondre à une autre question ? |
| Un ancien correctif a résolu tous les problèmes survenus par la suite. | Un autre verger a une configuration différente. | Testez séparément cette utilisation ultérieure. Datez le test et reliez-le à l’observation initiale. | Quelles preuves modifieraient cette conclusion ? |

## Un exemple réel tiré d’un projet logiciel

Une personne chargée de la maintenance se demande si un rapport couvre toutes les lignes d’un tableau des contributions. Pour [une version précise](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc), le filtre sur `code` retient **81 lignes sur 106**. La lecture du tableau complet fait apparaître **25 lignes supplémentaires**. Le [programme de lecture et les consignes pour reproduire le test](software.md) permettent à d’autres de vérifier ce constat sans publier de noms.

Ce constat porte sur les lignes couvertes par le rapport. Rien ne prouve qu’une personne chargée de la maintenance ait modifié une décision ni que la source recense tous les contributeurs. Si la question initiale avait été « Combien de lignes mentionnent le code ? », le rapport filtré y aurait déjà répondu.

## Essayez de réfuter l’affirmation

[Lancez la simulation du verger fictif](water.md) ou modifiez les données d’entrée de l’[exemple local](../../integrations/examples/contributors.json). Essayez un tableau dont chaque ligne mentionne le code. Les deux rapports devraient alors couvrir autant de lignes. Le sens de l’observation dépend de la question posée.

🟡 Une brève note de terrain

- Qui avait besoin de quoi, où et pour quand ?
- Qu’a-t-on livré ou tenté de faire ? Que pouvait-on vérifier concrètement ?
- Quelle observation confirme ou contredit l’affirmation ? Que reste-t-il à éclaircir ?
- Si nous affirmons qu’un élément a produit ou empêché un effet, sur quelle comparaison nous appuyons-nous ?
- Qui d’autre a été touché ? Quelle preuve pourrait modifier la conclusion ?

❓ Si deux groupes s’accordent sur les faits mais pas sur leur caractère acceptable, que devrait vérifier la prochaine personne chargée de l’observation ?

[Ajoutez un exemple dans votre propre langue](CONTRIBUTING.md)
