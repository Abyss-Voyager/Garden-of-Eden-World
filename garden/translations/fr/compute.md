# Deux heures de calcul réservées. Combien pouvez-vous en utiliser ?

[📚 Guide de lecture](guide.md) · [English](../../governance/bounties/compute.md) · [🌐 15](../README.md)

**🟡 Exercice sur papier** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Prime](bounty.md) · [Projet de contrat central](contract.md)

> Dans ces exemples, seule une annulation confirmée libère les jetons inutilisés. Si les 15 U ont été reçus et que la réservation du matériel reste en suspens, 50 jetons sont disponibles, 20 restent réservés et 30 ont été brûlés.

La personne qui a résolu le problème a déjà reçu 100 jetons pour un résultat vérifié. Cet exercice commence après ce paiement. Gardez-en 50. Réservez 30 jetons pour obtenir 15 U et 20 jetons pour disposer de 120 minutes de calcul sur un GPU précis. Ici, U désigne l’USDT. Le prestataire et le sponsor proposent leurs ressources séparément. Aucune des deux ressources ne provient des communs protégés. Cet exercice ne crée ni jetons ni commandes, ne fixe aucun prix et n’offre aucune garantie.

## Même solde, choix différents

| Cas | Que s’est-il passé ? | Jetons disponibles | Jetons réservés | Jetons brûlés |
| --- | --- | ---: | ---: | ---: |
| A | Les deux commandes ont été exécutées | 50 | 0 | 50 |
| B | Les U ont été reçus. La réservation du GPU a été annulée. | 70 | 0 | 30 |
| C | Les U ont été reçus. La réservation du GPU reste en suspens. | 50 | 20 | 30 |
| D | Les U ont été reçus. Seules 60 des 120 minutes prévues par une commande unique ont été observées. | 50 | 20 | 30 |
| E | Les U ont été reçus. Sur les deux heures commandées séparément, la première a été confirmée. La seconde reste en suspens. | 50 | 10 | 40 |
| F | Comme dans le cas E, avec annulation de la seconde heure | 60 | 0 | 40 |
| G | Les deux commandes ont été annulées | 100 | 0 | 0 |
| H | Les deux commandes restent en suspens | 50 | 50 | 0 |
| I | Les U ont été reçus. Les 120 minutes déclarées restent à vérifier. | 50 | 20 | 30 |

**Pourriez-vous proposer 70 jetons pour un nouveau problème ?** Comparez B et C. Dans les deux cas, les mêmes 70 jetons existent encore. Dans C, engager les 70 reviendrait à promettre deux fois les mêmes 20 jetons.

🟡 Consultez les [relevés de commandes](../../governance/bounties/examples/resource-orders.csv) lettre par lettre. Les cas D et E diffèrent dès le départ. Dans D, une commande unique porte sur 120 minutes. Dans E et F, deux commandes indépendantes portent chacune sur 60 minutes. Dans cet exemple, tant qu’une commande reste en suspens, la totalité des jetons correspondants reste réservée. Une annulation signifie que la libération des jetons est confirmée et que rien n’a été livré au titre de cette commande. Dans cet exercice, une livraison confirmée implique que les jetons correspondants ont été brûlés.

Dans les [contrôles hors ligne](../../research/outcomes/resource-orders.test.ts), les 100 jetons correspondent toujours à la somme des jetons disponibles, réservés et brûlés. Un point d’interrogation indique qu’il manque un relevé. Un tiret indique l’absence de reçu. Chaque cas est indépendant. Les contrôles supposent un seul reçu par commande exécutée. Ils ne vérifient pas l’utilisation réelle et ne déterminent pas qui peut confirmer une livraison.

## Quelle était la tâche à accomplir ?

🟡 **Pour une même heure, comparez le relevé de l’appareil et celui de l’exercice.** Faute de matériel, une personne qui vient d’arriver ne pouvait pas commencer un exercice. Le journal de l’appareil indique maintenant 60 minutes. Masquez la dernière colonne et essayez de distinguer les trois cas.

| Journal de l’appareil | Qu’est-ce qui a été promis ? | Qu’indique le relevé de l’apprenant ? |
| --- | --- | --- |
| 60 minutes | Terminer le premier exercice | Le même exercice va désormais jusqu’au bout et le résultat satisfait au contrôle convenu. |
| 60 minutes | Terminer le premier exercice | Il s’arrête encore à la même étape. |
| 60 minutes | Terminer le premier exercice | Aucun résultat n’a été enregistré. |

Les trois relevés conduisent à des conclusions différentes sur l’accomplissement de la tâche. Dans chacun des trois cas, le prestataire a pu tenir un engagement distinct, celui de donner accès au matériel. Reliez les deux relevés. Préservez la confidentialité des données de l’apprenant. Ne comptez qu’une fois un exercice réussi.

| Promesse | Qu’est-ce qui aiderait à vérifier la promesse ? |
| --- | --- |
| Résoudre un problème | Refaites le test qui avait échoué. Passer plus de temps sur une machine ne donne droit à aucun mérite supplémentaire. |
| Fournir une heure d’accès exclusif | Vérifiez l’appareil, le créneau, l’accès et les autres réservations. Une deuxième réservation exclusive pour le même appareil et le même créneau est incompatible avec la première. |
| Terminer une tâche convenue | Vérifiez le résultat demandé. La durée à elle seule ne suffit pas pour trancher. |

On peut aussi convenir de partager un seul appareil. Deux étiquettes sur cet appareil ne prouvent pas que deux heures d’accès exclusif ont été fournies. [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) explique pourquoi des demandes supplémentaires en temps partagé ne garantissent pas une augmentation proportionnelle de la puissance de calcul. [Slurm](https://slurm.schedmd.com/gres.html) décrit une configuration qui ne consigne pas l’utilisation du GPU pour les appareils MIG. Faute de relevé, l’utilisation peut rester inconnue. [Akash](https://akash.network/docs/learn/core-concepts/deployments/) distingue le contrat de location, l’envoi des spécifications de la charge de travail et le démarrage des conteneurs. Aucun de ces services n’a été connecté pour cet exercice.

❓ La promesse portait-elle sur l’accès au matériel, son utilisation effective ou l’achèvement d’une tâche ? Que faudrait-il compter si le travail s’arrêtait à mi-chemin ? Qui peut lever une réservation et à quel moment ? [Essayez l’atelier partagé.](access.md)
