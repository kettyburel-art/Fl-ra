# Flōra — guide de design

Une application familiale, calme et chaleureuse : une prairie à l'aquarelle, du papier crème, de l'encre brune. Elle est utilisée fatiguée, la nuit, ou les mains occupées en cuisine. Lisible d'abord, jolie ensuite, et une seule action importante par écran.

Les valeurs sont dans le code : couleurs de base dans `flora-ghibli.css`, boutons dans `flora-boutons.css`, tout le reste dans `flora-design.css` (chargé en dernier). **On utilise les noms, jamais une valeur écrite à la main.**

## Couleurs

| Nom | Jour | Nuit | Rôle |
|---|---|---|---|
| `--cream` | #fbf5e6 | #1b2236 | Fond des pages |
| `--white` | #fffdf7 | #26304b | Cartes, champs |
| `--cream-dark` | #f1e6cc | #232c45 | Zones en retrait, séparations |
| `--text-dark` | #3b3024 | #f3ecd9 | Titres et texte |
| `--text-mid` | #5e5040 | #d6ccb4 | Texte secondaire |
| `--text-light` | #6b5d4b | #b3ac99 | Légendes |
| `--accent` | #3f6a4c | #b9dc9a | Liens, repère du clavier |
| `--accent-fond` | #4a6b3a | #4a6b3a | Bouton principal, choix actif (texte `#fffdf3`) |
| `--green-pale` | #dcecc8 | #34503c | Mise en valeur douce |
| `--bt-bord` | #d8c39a | #56648f | Contour des boutons et des choix |
| `--trait-champ` | #9a855f | #7f8cb8 | Contour d'un champ à remplir |
| `--tuile` | #b4513a | #f0a48d | Supprimer, erreur |
| `--d-0` à `--d-9` | vert → tuile | idem | Échelle de douleur, et rien d'autre |

- Le vert est la seule couleur d'action. Le soleil, le ciel et la tuile appartiennent aux dessins.
- Contraste du texte : 4,5 au minimum. Attention, `--tuile` sur `--cream-dark` n'atteint que 4,05 : la poser sur `--white` ou `--cream`.
- Une couleur ne porte jamais seule une information : toujours un mot ou un chiffre avec.

## Texte

Titres en **Shippori Mincho** (700), le reste en **Zen Maru Gothic** (400 et 700).

| Nom | Taille | Usage |
|---|---|---|
| `--t-accueil` | 28 px | Bonjour, date du journal |
| `--t-page` | 24 px | Titre de page |
| `--t-rubrique` | 21 px | Titre de rubrique |
| `--t-fort` | 18 px | Nom d'un plat, consigne de cuisine |
| `--t-texte` | 16 px | Texte courant, champs |
| `--t-petit` | 15 px | Aides, boutons, texte secondaire |
| `--t-note` | 13 px | Légendes ; jamais plus petit dans une page |

On tutoie. Un bouton dit ce qui va se passer : « Mettre au menu », pas « Valider ».

## Espacement

Multiples de 4 : 4, 8, 12, 16, 24, 32. Bord de page : 18 px. Entre deux rubriques : 24 à 32 px. Largeur de lecture : 600 px au plus.

## Formes et ombres

| Nom | Valeur | Usage |
|---|---|---|
| `--r-petit` | 10 px | Vignettes |
| `--r-champ` | 14 px | Champs, lignes de liste |
| `--r-carte` | 18 px | Cartes |
| `--r-feuille` | 24 px | Grandes feuilles, fenêtres |
| `--r-plein` | 999 px | Boutons, puces |
| `--r-papier` | irrégulier | La feuille « découpée à la main » : une par écran |

Deux ombres seulement, brunes et légères : `--o-carte` et `--o-feuille`. Une dizaine d'ombres plus anciennes restent dans le code : les remplacer quand on touche à la page concernée.

## Composants

- **Bouton principal** (`btn-primary`) : vert, arrondi, liseré foncé dessous. Un seul par écran si possible.
- **Bouton second** (`btn-secondary`) : papier, contour vert. **Lien** (`btn-link`) : vert, sans contour.
- **Choix** (puces, onglets) : papier à contour brun ; choisi = vert plein, avec `aria-pressed` ou la classe `active`.
- **Zone à toucher** : 44 px au minimum.
- **Clavier** : contour `--accent` de 3 px, identique partout.
- **Carte** : `--white`, `--r-carte`, `--o-carte`. Pas de carte dans une carte.
- **Vide** : une phrase qui dit quoi faire, et le bouton pour le faire.

## Images et icônes

- Plats et décors : illustrations aquarelle de `flora-illustrations.js`. Pas de photo.
- Icônes : `floraIcone('nom')` ou `data-ico="nom"` (`flora-icones.js`), trait brun arrondi.
- Pas d'emoji dans une nouvelle page. Il en reste dans les étirements, les badges gagnés, les menus générés et quelques messages : à remplacer au fil de l'eau.

## À éviter

Dégradés décoratifs sur les cartes, violet, blanc pur, gris froid, ombres noires, texte de moins de 13 px, deux boutons verts côte à côte.
