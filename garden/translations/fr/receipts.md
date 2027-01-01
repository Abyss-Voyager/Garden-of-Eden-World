# Un seul reçu peut-il prouver que deux promesses ont été tenues ?

[📚 Guide de lecture](guide.md) · [English](../../governance/bounties/receipt-check.md) · [🌐 15](../README.md)

↪ [Deux vérifications à faire sur papier](desk.md)

**🟡 Exercice de rapprochement** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Prime](balance.md) · [Registre du projet](ledger.md)

> Un projet doit 30 à la personne qui a dessiné une carte. Elle a aussi droit à 30 au titre d’une prime. Le paiement est coché dans les deux registres, mais cette personne n’a qu’un seul reçu de 30. **Où sont les 30 restants ?**

Examinez trois petits tableaux. Ces exemples utilisent une nouvelle unité fictive. Le registre du projet et la prime mentionnés plus haut relèvent d’exercices distincts. Tous les paiements et toutes les identités sont fictifs.

| Tableau à consulter | Question |
| --- | --- |
| [Promesses](../../governance/bounties/examples/obligations.csv) | De quel registre et de quelle part s’agit-il ? Quels étaient le fonds, le réseau, l’actif, le bénéficiaire et le montant convenus ? |
| [Transferts](../../governance/bounties/examples/transfers.csv) | Quel transfert a bien été reçu ? Dans cet exemple, on identifie chaque transfert par le réseau, la transaction et sa position dans cette transaction. |
| [Rapprochements proposés](../../governance/bounties/examples/matches.csv) | Quelle portion de chaque transfert est comptabilisée dans chaque registre ? Examinez ensemble toutes les lignes portant la même lettre. |

## 🟡 Commencez par B, puis essayez C

| Cas | Ce que disent les deux écritures | Ce que les reçus permettent de confirmer |
| --- | --- | --- |
| A | Le projet et la prime couvrent chacun 30 | Deux transferts, chacun issu du fonds prévu, pour un total de 60. |
| B | Les deux registres comptent les mêmes 30 | Tous deux renvoient aux seuls 30 versés sur les fonds verrouillés de la prime. Aucun ne fait état d’un paiement provenant du projet. |
| C | Deux tâches du projet se voient attribuer respectivement 10 et 20 sur le même versement de 30 | Le total est exact. Le fonds autorisé et le bénéficiaire sont les mêmes pour les deux parts. On suppose ici que cette répartition a été autorisée. |
| D | Les deux écritures indiquent 30, mais les bénéficiaires ont été intervertis | Le total général et même le total par personne restent exacts. Les deux références de paiement renvoient pourtant aux mauvaises personnes. |
| Q | Le même montant de 5 est compté deux fois pour une part de 10 | Le total est exact. Il faut tout de même examiner cette double affectation. |

Comptez chaque transfert une seule fois, tous registres confondus. Comparez le total affecté au montant effectivement reçu, puis comparez le montant affecté à chaque part au montant convenu. Dans cet exercice, regroupez en une seule écriture les montants provenant du même transfert et affectés à la même part. Faites apparaître tout paiement partiel. Distinguez l’actif, le réseau, le fonds d’origine, le bénéficiaire prévu et le bénéficiaire réel. La concordance des montants ne prouve pas que le paiement était autorisé.

<details>
<summary>Essayez les autres lettres</summary>

- E et F illustrent deux distinctions à faire. Une même transaction peut contenir deux transferts. Deux réseaux peuvent utiliser le même libellé de transaction.
- Le cas G reste en suspens. H utilise un autre actif. I associe deux reçus distincts à une seule part.
- En J, le montant affecté à une part dépasse le montant convenu. En K, le total affecté dépasse le montant du reçu. En L, une partie de la somme due reste à verser.
- En M, une affectation est répétée intégralement. N utilise un autre réseau. En O, il manque un reçu. P utilise le mauvais fonds.

- R intervertit deux primes libellées dans le même actif. Le total de chaque reçu reste exact, mais l’argent provient du mauvais fonds. S garde les deux fonds distincts.
- En T, une part de 10 est couverte par une fraction d’un reçu de 30. Le montant affecté correspond bien à celui de la part. En consultant la liste distincte des reçus, on constate que 20 restent inexpliqués.
- En U, les fonds d’une prime sont affectés deux fois et un deuxième reçu reste inutilisé. En V, chacun des deux rapports semble correct pris isolément. En les rapprochant, on découvre que les mêmes 30 ont été comptés deux fois.

**Vérifiez dans les deux sens.** Partez d’abord des promesses, puis d’une liste de transferts obtenue de façon indépendante et couvrant le même périmètre. Les deux vérifications peuvent donner des résultats différents. Tout reliquat demande une explication. Il n’autorise pas l’attribution d’une nouvelle récompense.

Même si tout concorde, le rapprochement ne porte que sur les lignes présentées. Si un registre a été omis ou si le même transfert apparaît sous un autre identifiant, consultez des relevés indépendants avant de vous fier au résultat. En l’absence d’identifiant fiable, laissez le rapprochement en suspens.

</details>

## 🟡 Intervertissez maintenant les noms dans l’exemple précédent

Laissez les [écritures d’origine](../../governance/developer-rewards/ledger/entries.csv) intactes. Imaginez que vous intervertissiez uniquement les bénéficiaires des écritures `L11` et `L12`.

| Bénéficiaire | Montant dû | Paiement d’origine | Après l’échange |
| --- | ---: | ---: | --- |
| Personne qui a repéré le problème | 30 | 30 | 70 reçus, 40 en trop |
| Personne qui a amélioré la carte | 100 | 70 | 30 reçus, 70 manquants |

L’écart net reste de 30. Il manque désormais 70 à une personne et l’autre a reçu 40 de trop. Le trop-perçu de l’une ne règle pas la somme due à l’autre. Ces deux écritures font état de paiements d’un montant total de 100. Le [test distinct de l’outil](bounty.md) compare deux répartitions dont le total est chaque fois de 130.

Les [vérifications hors ligne](../../research/outcomes/ledger.test.ts) lisent les écritures fictives et simulent l’échange en mémoire. Elles ne peuvent pas prouver qu’un transfert a réellement eu lieu. Elles ne font appel à aucun portefeuille, aucune clé, aucun réseau ni aucun service de paiement.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ Quelles sources indépendantes permettraient de repérer un registre manquant sans divulguer l’identité des personnes dans le registre partagé ?
