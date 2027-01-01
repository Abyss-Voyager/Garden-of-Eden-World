# Que peut-on prouver sur les contributions et les dépendances ?

[📚 Guide de lecture](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [Retracer la correction d’un mot dans un cas réel](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

Un tableau des contributions peut faire apparaître du travail qu’un décompte limité au code laisse de côté. Un fichier de verrouillage des versions peut indiquer les paquets dont le projet a besoin. Une ligne peut mentionner plusieurs rôles. Un lien entre deux paquets ne permet pas de savoir ce qui s’est passé à l’exécution du logiciel.

🟡 [Cinq composants pour une seule prime](components.md) · Une proposition associant Drips Wave, Drips, EAS, Allo et UMA · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## Une révision, deux observations

Le premier exemple lit trois fichiers d’[All Contributors CLI à la révision 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). Le manifeste indique la version **7.2.2**.

| Éléments de preuve | Constat pour cette révision |
| --- | --- |
| [Tableau des contributions reconnues](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 106 lignes. 81 mentionnent `code`. Les 25 autres l’omettent. |
| [Dépendances requises](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) et [fichier de verrouillage de pnpm](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | On recense les instantanés de 6 dépendances directes et de 26 dépendances indirectes. En comptant la racine, le graphe comporte 33 nœuds et 41 arcs. |

Suivez [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Les deux chemins passant respectivement par [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) et [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) mènent à `strip-ansi@7.2.0`. L’exemple vérifie les deux chemins et ne compte l’instantané commun qu’une seule fois.

## Exécuter en local

À la racine du dépôt, exécutez les commandes avec Bun. Les essais ont été réalisés avec la version 1.3.14. Aucun paquet à installer. Les jeux de données sont synthétiques. Les tests s’exécutent hors ligne.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Remplacez les données d’essai par des fichiers locaux ou utilisez `-` pour un seul flux d’entrée. Chaque commande affiche un rapport de synthèse au format JSON. Le programme de lecture local n’accepte aucune URL, n’écrit aucun fichier et n’exécute jamais les scripts des paquets. Gardez les données privées hors du système de gestion de versions. Dans certains contextes, même de petits effectifs peuvent révéler des informations.

- **All Contributors.** Lisez `.all-contributorsrc` au format JSON. Comptez chaque [mot-clé standard](https://allcontributors.org/en/project/specification/emoji-key/) une seule fois par ligne. Regroupez les libellés personnalisés sous `other` et ne comptez ce groupe qu’une fois par ligne. Une ligne peut mentionner plusieurs rôles. L’absence de `code` indique seulement que le tableau ne le mentionne pas. Toute liste de rôles mal formée interrompt la production du rapport.
- **pnpm.** Lisez `package.json` et le [fichier de verrouillage v9](https://pnpm.io/lockfile-format). Ignorez le [document d’amorçage](https://pnpm.io/lockfile) facultatif. Vérifiez la concordance des noms et des contraintes de version des dépendances requises dans l’unique importateur racine, contrôlez les versions résolues et suivez uniquement `dependencies`. Excluez les branches de développement et les branches facultatives. Ce lecteur accepte les instantanés simples du registre avec des versions stables à trois composantes. À la racine, les versions peuvent être exactes ou précédées d’un accent circonflexe ou d’un tilde. Sur un chemin de dépendances requises, la production du rapport s’arrête en cas de cible manquante, de déclarations contradictoires, d’alias, de liens vers un espace de travail, de dépendances paires ou de paquets intégrés. La seule concordance des fichiers locaux ne prouve pas qu’ils ont la même provenance.
- **Rapports sur le graphe.** Comptez chaque paire orientée valide une seule fois. Traitez la racine à part. Un chemin direct prime sur les chemins plus longs. `roots + direct + indirect + unlinkedOrUnknown = nodes`. Si `incomplete` vaut vrai, les données fournies présentent des lacunes ou des contradictions. Les décomptes décrivent toujours les liens observés. Ces lecteurs ne valident pas l’intégralité du schéma de la source et ne prouvent ni l’installation ni l’utilisation des paquets.

## Vérifications facultatives à partir de sources publiques

Chaque commande charge en mémoire uniquement les sources HTTPS prédéfinies, sans transmettre d’informations d’authentification. Elle refuse les redirections et vérifie les chiffres attendus. Aucune donnée d’entrée locale n’est envoyée. Si le téléchargement échoue ou si le résultat a changé, la commande se termine avec un code de sortie non nul, sans recourir à une autre version.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Exemple indépendant avec CycloneDX.** La [démonstration de Laravel en PHP](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) compte 62 composants en plus de la racine, 1 dépendance directe, 61 dépendances indirectes et 113 arcs. Le [lecteur JSON 1.2](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) utilise `metadata.component` comme racine, des valeurs uniques de `bom-ref` pour établir les liens et uniquement `dependencies` pour les arcs. Une ligne qui ne contient qu’une référence indique un nœud sans dépendances. Si la ligne manque, les dépendances sortantes restent inconnues. Les références en double restent en suspens.

**Exemple avec l’ancienne interface de deps.dev.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) identifie les nœuds par leur indice, à partir de la racine. L’exemple **7.2.0** comporte 34 nœuds, 33 clés distinctes de la forme système/nom/version, 6 dépendances directes, 27 dépendances indirectes et 44 arcs. Lors de la vérification, les requêtes pour 7.2.1 et 7.2.2 ont renvoyé le code HTTP 404. Google annonce la fermeture de ce point d’accès pour le 20 mai 2027. Les données JSON v3 enregistrées restent lisibles hors ligne.
