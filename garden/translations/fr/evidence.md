# Que nous manque-t-il pour expliquer une récolte de 12 fruits ?

[📚 Guide de lecture](guide.md) · [English](../../research/outcomes/evidence.md) · [🌐 15](../README.md)

↪ [Le verger se porte-t-il mieux qu’hier ?](cycle.md)

**🟡 Exercice sur papier** · [繁體中文](../../research/outcomes/還少什麼證據.md) · [Douze fruits](harvest.md) · [Modèle hydraulique](water.md)

> Nous avons planté, installé un tuyau et apporté de l’eau à la main. Nous avons cueilli 12 fruits. Combien en aurions-nous cueillis sans le tuyau ?

**Nous n’avons pas fait l’essai.** Essayez de répondre à partir des seules informations ci-dessus. Même la personne qui a cultivé les fruits pourrait ne pas savoir répondre. Un simulateur permet d’explorer les possibilités. Pour vérifier une affirmation au sujet d’un verger précis, cherchez des relevés comparables, une parcelle où faire un essai sans risque ou un exemple enregistré qui permette de reproduire l’essai. Faute de tels éléments, laissez la comparaison en suspens.

## Qu’est-ce qui nous aiderait à répondre ?

| Observation | Question qui reste ouverte |
| --- | --- |
| Les trois actions réunies ont donné 12 fruits | Après la plantation, combien de fruits obtiendrait-on avec chacune des deux méthodes d’approvisionnement en eau prise isolément ? |
| Après la plantation, l’arrosage au tuyau seul a également donné 12 fruits | Le transport à la main permettrait-il aussi d’alimenter la parcelle en eau ? |
| Un essai comparatif avec la seule eau apportée à la main a donné 6 fruits | Les deux méthodes fonctionneraient-elles encore si la vanne dont elles dépendent toutes deux tombait en panne ? |

<details>
<summary>Que peut-on déduire du calcul ?</summary>

🟡 Supposons qu’il n’y ait pas de récolte sans plantation, que la plantation seule ne donne aucun fruit et que la récolte maximale soit de 12 fruits. Après la plantation, chaque méthode d’approvisionnement en eau utilisée seule donne un nombre entier inconnu de fruits compris entre 0 et 12. Pour chacune des trois actions, calculez le nombre de fruits qu’elle ajoute en moyenne sur les six ordres possibles d’intervention.

| Essais connus | Paires de rendements possibles | Plantation | Arrosage au tuyau | Transport à la main |
| --- | ---: | ---: | ---: | ---: |
| Seule l’équipe au complet a fait l’objet d’un essai | 169 | 4–8 | 0–6 | 0–6 |
| La récolte est de 12 fruits aussi bien avec l’équipe au complet qu’avec la plantation et le tuyau seuls | 13 | 6–8 | 2–6 | 0–2 |
| On sait aussi que la plantation et le transport à la main donnent ensemble 6 fruits | 1 | 7 | 4 | 1 |

Chaque colonne indique un intervalle distinct. Il est impossible de retenir simultanément toutes les valeurs maximales. Chaque répartition donne un total de 12. Les intervalles dépendent des hypothèses retenues et peuvent changer si l’on modifie ces hypothèses. Rien ici n’impose de choisir le milieu de l’intervalle, le minimum ou le cas le plus favorable.

</details>

## Tenons à nouveau compte des horaires

Posons une autre question. L’eau est-elle arrivée au moins une fois ? Ici, la nuit se divise en six unités de temps. Chaque intervalle inclut son début et exclut sa fin. Utilisez des relevés fiables et comparables, effectués au même point de sortie, la même nuit et avec la même référence horaire.

| Relevés | Que peut-on dire ? |
| --- | --- |
| Point de sortie à sec de 0 à 3 et de 4 à 6 | Il manque les observations de 3 à 4. On ignore si l’eau est arrivée. |
| Point de sortie à sec de 0 à 3 et de 3 à 6 | Les relevés couvrent toute la nuit. L’eau n’est pas arrivée. |
| Aux relevés couvrant les deux moitiés de la nuit s’ajoute une observation d’eau entre 2 et 4 | Les relevés se contredisent. Conservez-les tous les trois. |
| Point de sortie à sec de 1 à 3, présence d’eau signalée entre 2 et 3, puis entre 3 et 4 | Remettez en question la première observation d’eau. La seconde reste un élément en faveur de l’arrivée d’eau. |

Sans indication horaire, le [modèle d’origine](../../research/outcomes/orchard.ts) ne peut pas combiner des relevés partiels. L’[exemple horodaté](../../research/outcomes/window.ts) vérifie quelle période ils couvrent à eux tous. Une contradiction demande toujours un examen, même si une autre observation reste valable.

**Une observation, deux versions.** Supposons que les relevés indiquent que le point de sortie était à sec de 2 à 4. Une première version situe une observation d’eau entre 1 et 4. Une version ultérieure situe la même observation entre 2 et 5. Prise isolément, chaque version est plausible. Pour que les deux soient exactes, l’événement doit se situer entre 2 et 4, précisément quand le point de sortie était à sec. S’il s’agissait de deux observations distinctes, l’une aurait pu avoir lieu avant cette période et l’autre après.

🟡 Dans [la comparaison](../../research/outcomes/versions.test.ts), conservez les deux versions. Vérifiez qu’elles se rapportent au même événement et signalez les changements à examiner avant de vous appuyer sur l’observation pour proposer une répartition. Élargir l’intervalle ne suffit pas à régler une contestation antérieure. Sans le relevé précédent, le test ne permet pas de détecter cet élargissement.

## Gardez l’ancien reçu

🟡 Dans un autre exemple, la plantation et l’arrosage au tuyau donnent ensemble 8 fruits. Pour obtenir 4 fruits supplémentaires, il faut aussi planter. Supposons qu’une seule arrivée d’eau suffise pour ces 4 fruits. L’eau peut provenir d’un réservoir d’eau de pluie ou du tuyau. La personne qui a planté a une carte. Il est confirmé que la personne chargée du tuyau n’en a pas. Les mêmes [reçus](../../research/outcomes/fruit-receipts.csv) indiquent que la personne qui a planté a reçu 8 fruits et les communs 4.

| Que nous apprend sur les 4 autres fruits un essai mené dans les mêmes conditions, mais avec le tuyau fermé ? | Que peut-on en déduire avec ces hypothèses ? |
| --- | --- |
| L’eau arrive du réservoir | La répartition proposée de 8 et 4 correspond aux deux reçus. |
| L’eau n’arrive pas de toute la nuit | Les deux parcelles ont besoin du tuyau. Avec une répartition de 6 et 6, la personne qui a planté aurait reçu 2 fruits de trop et il en manquerait 2 aux communs. |
| L’observation décisive manque ou est contestée | Laissez la répartition proposée en suspens. Conservez les reçus des versements effectifs. |

La deuxième ligne change l’explication de la récolte. Elle n’annule aucun transfert antérieur. ❓ Qui assume le manque à gagner si des preuves plus solides apparaissent par la suite ?

## Un petit exercice de lecture à l’aveugle

Choisissez un formulaire dans [le tableau des questions](../../research/outcomes/replay/questions.tsv). Évaluez chaque affirmation séparément. Notez Y si les éléments la confirment, N s’ils l’infirment, U s’ils sont insuffisants et C s’ils se contredisent. Tenez les observations indiquées pour acquises.

<details>
<summary>Voir les résultats</summary>

Lors de quatre sessions distinctes, une IA a examiné à chaque fois 20 énoncés sans avoir accès au corrigé. Le formulaire A a servi de point de départ. Dans le formulaire B, les passages en anglais sont passés en chinois traditionnel et inversement. Le formulaire C a interverti les mentions « nouvel arrivant » et « responsable du projet ». Le formulaire D les a supprimées. Les codes et l’ordre des énoncés ont également changé.

Toutes les [premières réponses](../../research/outcomes/replay/first-responses.tsv) concordaient avec le [corrigé préparé à l’avance](../../research/outcomes/replay/key.tsv). Les trois fiches ne présentant que les résultats de l’équipe au complet ne permettaient toujours pas de connaître la récolte sans le tuyau. L’ajout d’une seule parcelle qui ne recevait plus d’eau a suffi à réfuter l’affirmation selon laquelle toutes les parcelles auparavant desservies l’étaient encore.

Les sessions utilisaient des modèles de la même famille. Certains énoncés reprenaient délibérément la même question. Ces 80 évaluations ne permettent pas de connaître la fréquence des erreurs commises par de véritables évaluateurs ni de juger si une politique de récompense est équitable.

Le premier corrigé et les réponses ont été enregistrés ensemble dans Git. À lui seul, l’historique Git ne permet pas de savoir ce qui a été rédigé en premier. Dans un [deuxième exercice](sheets.md), les questions et le corrigé sont enregistrés séparément avant le recueil des réponses.

</details>

[Comparer les récoltes possibles](../../research/outcomes/alternatives.test.ts) · [Vérifier les intervalles de temps](../../research/outcomes/window.test.ts) · [Vérifier à nouveau les réponses enregistrées](../../research/outcomes/replay.test.ts)

```sh
bun test ./research/outcomes
```
