# Qu’avons-nous promis ?

[📚 Guide de lecture](guide.md) · [English](../../governance/bounties/promise.md) · [🌐 15](../README.md)

**🟡 Deux exercices sur papier** · [繁體中文](../../社區規則/當初答應多少.md) · [Projet de contrat central](contract.md) · [Huit dénouements](balance.md)

## Le registre indique 5. Le reçu indique 5.

Ouvrez la [ligne d’origine](../../research/conditions/eight.csv#L8) de `S4`. Masquez le montant dû. Le reçu confirme la réception de 5. Le registre affecte 5 à ce travail. Le travail est-il intégralement payé ?

| Ce que dit la version précédente | Montant dû dans la copie | Montant reçu et affecté | Écart dans la copie | Écart par rapport à la version précédente |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

Dans la dernière ligne, une seule cellule change. Le reçu correspond toujours au paiement. C’est la promesse qui a changé.

Les [treize parts de la version précédente](../../research/conditions/agreed-shares.csv) proviennent des huit exemples de cette version enregistrée. La [comparaison](../../research/conditions/receipts.test.ts) vérifie la liste d’origine, y compris les parts absentes des deux feuilles ultérieures. Elle peut aussi détecter une modification du bénéficiaire ou de la source dans les deux copies. Le tableau initial était lui-même un exemple chiffré. Une copie de ses six premières colonnes ne prouve ni que quelqu’un a donné son accord, ni que de l’argent a circulé, ni qu’une modification a été autorisée.

## La boîte contient 30. Qui peut réclamer cette somme ?

Commencez un exercice distinct avec un fonds de 100. Choisissez une lettre. Repérez le même numéro d’ordre dans les [instructions](../../governance/bounties/examples/orders.csv), les [mouvements](../../governance/bounties/examples/movements.csv) et le [relevé des statuts de ce cas](../../governance/bounties/examples/snapshots.csv). Vérifiez la ligne correspondante dans le [récapitulatif](../../governance/bounties/settlement-examples.csv). Consultez toujours le statut avant de considérer qu’une somme a été reçue.

| Cas | Montant détenu | Réception incertaine | Montant confirmé comme reçu par la personne qui a résolu le problème | De quoi d’autre faut-il tenir compte ? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | Aucune trace d’un envoi des 30 restants. |
| C | 0 | 30 | 70 | Il manque encore un justificatif de réception. |
| D | 30 | 0 | 70 | La dernière tentative a échoué. Les 30 figurent de nouveau dans le solde détenu ici. |
| F | 30 | 0 | 70 | La décision précédente a été annulée. Le reçu d’origine reste valable. |

B, D et F affichent les mêmes totaux. Seul [l’historique du cas](balance.md) permet de savoir quelle décision a changé. Omettre le dernier mouvement d’un cas terminé peut aussi donner les chiffres de B.

Le [contrôle sur papier](../../research/outcomes/box.test.ts) couvre les huit cas. Il compare la version des conditions, le réseau, l’actif, la provenance, la destination, le montant, l’autorité compétente et l’identifiant du mouvement. Pour les remboursements, il rattache les 80 et les 20 à leurs dépôts respectifs. Dans cet exemple, seul le fonds effectue les paiements. Un autre composant peut consulter la trace du paiement sans le répéter.

## Qu’est-ce qui manque encore ?

Les deux exercices s’appuient sur des relevés fictifs créés ensemble. Le nouveau tableau décrit des instructions possibles. Il ne contient ni signature ni preuve de consentement. Pour une comparaison réelle, il faudrait disposer de l’accord initial enregistré avant le début des travaux, de ses révisions et des approbations correspondantes, d’une évaluation datée du résultat et de l’admissibilité, ainsi que d’un relevé indépendant de tous les mouvements couvrant le même périmètre. Conservez les documents privés hors de Git.

❓ Si deux versions divergent, qui peut établir laquelle s’appliquait à cette date ? D’ici là, de quelle aide la personne qui attend peut-elle encore bénéficier ? [Essayez l’exercice sur les communs.](access.md)

## 🟡 Deux horloges et deux étapes

**À quel moment les éléments de preuve ont-ils changé ?** Placez le même reçu tantôt avant le réexamen, tantôt après. Dans chaque ligne, le total reçu atteint 100.

| Ordre des événements | Ce que le reçu prouve | Ce que change le réexamen |
| --- | --- | --- |
| Réception de 70, puis de 30, puis invalidation du résultat | Total reçu de 100 | La décision a changé par la suite. Conservez les deux dates. |
| Réception de 70, invalidation du résultat, puis réception de 30 | Total reçu de 100 | Dans cet exemple, les 30 restants ont été envoyés malgré le changement de décision. Conservez aussi ce reçu. |

Cela suppose que le paiement et le reçu datent de la même étape. Si seul le reçu est arrivé en retard, il faut connaître les heures d’autorisation et d’envoi avant de tirer la même conclusion. Une contestation ultérieure ne révèle pas ce que savait la personne au moment de l’envoi.

**Où l’argent s’est-il arrêté ?** Une personne qui soutient le projet envoie 20 à un intermédiaire. Celui-ci envoie 20 au fonds. Seule la somme reçue par le fonds s’ajoute aux 80 de départ. Le fonds détient maintenant 100. Pour attribuer la contribution à cette personne, il faut aussi une preuve reliant les deux mouvements. L’égalité des montants ne suffit pas à établir ce lien.

| Ce que le fonds a effectivement constaté | Total reçu par le fonds | Ce qu’il faut vérifier |
| --- | ---: | --- |
| Aucun versement confirmé après les 80 de départ | 80 | L’intermédiaire a-t-il envoyé la somme ? |
| Deux copies du justificatif d’un même versement confirmé de 20 | 100 | Comptez le mouvement une seule fois. |
| Deux versements distincts de 20 dont la réception est confirmée | 120 | Conservez les deux. Quelle somme relève de cet accord ? |

Les [contrôles supplémentaires](../../research/outcomes/box.test.ts) confrontent aux relevés de trésorerie des historiques fictifs de réexamen, des autorisations à usage unique et le plafond initial de 100. Ils signalent une proposition de paiement fondée sur une décision annulée ainsi que la réutilisation d’une autorisation. Ils examinent séparément les deux étapes du transfert. Ces exercices supposent un seul fonds, une seule part et l’absence de frais. Ils ne permettent ni de vérifier l’origine d’un relevé, ni de montrer comment se comporte un service réel, ni de décider du traitement d’un dépôt supplémentaire.
