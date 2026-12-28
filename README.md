# 🌿 Flōra

Application familiale de cuisine et de bien-être : recettes illustrées, menus de la semaine, placard, liste de courses et journal.

- Gratuite, sans compte ni abonnement.
- Les données restent sur l'appareil. Au scan d'un produit, seul le numéro du code-barres est envoyé à [Open Food Facts](https://world.openfoodfacts.org) (base sous licence ODbL, photos CC BY-SA).
- Fonctionne hors ligne une fois ouverte.
- HTML, CSS et JavaScript, sans dépendance.

Les informations de l'application ne remplacent pas un avis médical.

## Fichiers utilisés

| Fichier | Rôle |
|---|---|
| `index.html` | Pages de l'application |
| `app.js` | Fonctionnement général |
| `flora-courses.js` | Liste de courses d'après l'agenda |
| `flora-scan.js` | Ajout au placard par code-barres |
| `flora-prises.js` | Suivi des prises en un clic (l'ordonnance reste sur l'appareil) |
| `flora-travail.js` | Jours travaillés, repos, congés et arrêts |
| `flora-zbar.js` | Lecteur de codes de secours, [zbar-wasm](https://github.com/undecaf/zbar-wasm) (LGPL-2.1+) |
| `flora_recettes.js` | Recettes |
| `flora-illustrations.js` | Illustrations des recettes |
| `flora-ghibli-anim.js` | Paysage animé de l'accueil |
| `style.css`, `flora_modals.css`, `flora-ghibli.css` | Apparence |
| `sw.js`, `manifest.json`, `icon.svg` | Installation et hors ligne |

Données personnelles (journal, menus) : à importer depuis l'application, jamais à déposer ici.
