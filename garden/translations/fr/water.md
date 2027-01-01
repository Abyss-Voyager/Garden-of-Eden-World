# Ressources

[📚 Guide de lecture](guide.md) · [English](../../trees/resources/README.md) · [🌐 15](../README.md)

[Jardin](README.md) · [繁體中文](../zh-Hant/README.md) · [Philosophie](causes.md)

## Qu’est-ce qui peut changer un résultat ?

🟡 Dans un verger fictif, l’eau doit arriver au point de sortie indiqué au plus tard à l’aube. Supposons qu’une pompe en état de marche ait besoin d’électricité pour fonctionner. Un réservoir surélevé plein peut à lui seul alimenter le point de sortie. Les deux circuits passent par la même vanne. Un capteur précis ou un témoin indépendant peut indiquer si l’eau est arrivée dans le délai prévu.

Chaque ligne représente un essai distinct. Dans ce modèle, tout moyen d’observation actif couvre l’intégralité de la période. Au cours de chaque essai, seul l’élément indiqué dans la colonne du milieu change.

| Conditions fixes | Changement | Que peut-on vérifier ? |
| --- | --- | --- |
| Réservoir vide, vanne ouverte, courant disponible, capteur seul | Mettre la pompe en marche | Le point de sortie était à sec. L’eau arrive. |
| Réservoir plein, vanne ouverte, courant disponible, capteur seul | Mettre la pompe en marche | L’eau arrive dans les deux cas. |
| Réservoir vide, vanne ouverte, pas de courant, capteur seul | Mettre la pompe en marche | Le point de sortie reste à sec dans les deux cas. |
| Réservoir plein, pompe sous tension et en marche, capteur seul | Fermer la vanne commune aux deux circuits | L’eau arrivait. Le point de sortie est maintenant à sec. |
| Réservoir vide, vanne ouverte, pompe sous tension et en marche, aucun témoin | Retirer le capteur | On observait l’arrivée d’eau. On ne peut plus dire si l’eau arrive. |
| Réservoir vide, vanne ouverte, pompe sous tension et en marche, aucun capteur | Faire appel à un témoin | On ignorait si l’eau arrivait. On constate qu’elle arrive, sans changement de débit. |

**Vérification distincte des preuves.** En dehors du modèle, constater brièvement que le point de sortie est à sec ne permet pas de savoir si l’eau est arrivée. Une observation fiable de la présence d’eau pendant la période suffit à établir au moins une arrivée. Si un autre relevé indique qu’aucune eau n’est arrivée pendant toute cette même période, les deux constats se contredisent. Les exemples proposés dans [les tests](../../research/outcomes/orchard.test.ts) rendent cette contradiction visible. Ce cas supplémentaire ne fait pas partie des 64 configurations du modèle.

🟡 [Ajoutez les horaires](evidence.md) pour voir dans quels cas deux relevés d’absence d’eau peuvent couvrir toute la nuit.

## Reproduire l’expérience de pensée

Le [modèle](../../research/outcomes/orchard.ts) explore les 64 configurations possibles de six interrupteurs à deux positions. Il regroupe par paires les cas qui ne diffèrent que par un interrupteur, soit 32 comparaisons par interrupteur. Les résultats découlent des hypothèses. On ignore à quelle fréquence chaque situation se présente dans un verger réel.

Avec Bun, exécutez ces commandes à la racine du projet. Elles lisent des exemples locaux et n’ont besoin d’aucun paquet externe.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

L’[exemple logiciel](software.md) utilise deux ressources distinctes. Une liste de contributions renseigne sur les rôles consignés. Un graphe de dépendances décrit les liens entre paquets. Pour vérifier si le logiciel se comporte différemment, il faut tester la fonction concernée dans des conditions comparables.

❓ Les deux circuits de ce modèle dépendent de la même vanne. Quelle observation montrerait qu’un circuit présenté comme une solution de secours partage un point de défaillance avec le circuit principal ?

[Qu’est-ce qui compte comme résultat ?](outcomes.md) · [繁中原稿](../../六棵樹/資源樹/README.md)
