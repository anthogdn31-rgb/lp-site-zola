# Borne Portes ouvertes — Lycée professionnel Émile Zola (Hennebont)

Application tactile 100 % locale : aucune connexion Internet, aucune redirection.
Les pages officielles du lycée sont proposées sous forme de **QR codes** à scanner
avec un téléphone ; la borne, elle, n’ouvre jamais de site web.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `index.html` | page de la borne (à ouvrir dans Chromium) |
| `css/borne.css` | design (couleurs, tailles, animations) |
| `js/app.js` | fonctionnement (recherche, filtres, fiches, parcours, quiz, veille) |
| `js/qrcode.js` | générateur de QR codes hors ligne |
| `data/contenus.js` | **tous les textes** : formations, lycée, parcours, quiz |
| `images/` | logo, illustrations des formations, visuel d’accueil |
| `fonts/` | police Inter (licence libre OFL, voir `fonts/LICENCE-Inter-OFL.txt`) |
| `install-borne.sh` | installation automatique sur Raspberry Pi |

## Installation sur le Raspberry Pi

1. Copier le dossier sur le Raspberry Pi (clé USB), par exemple dans `~/Téléchargements/borne-zola`.
2. Ouvrir un terminal dans ce dossier et lancer : `bash install-borne.sh`
3. Redémarrer : `sudo reboot`

Le script copie l’application dans `~/borne-zola`, installe Chromium si besoin
(seule étape qui demande Internet, une seule fois), lance la borne en plein écran
au démarrage, la relance si elle se ferme, et désactive la mise en veille de l’écran.

Pour sortir du mode borne pendant la maintenance : brancher un clavier et faire `Alt+F4`
(la borne se relance au bout de 2 secondes ; pour l’arrêter, fermer aussi le terminal
ou redémarrer après avoir retiré la ligne du démarrage automatique).

## Tester sur un ordinateur

Double-cliquer sur `index.html` (Chrome, Chromium ou Edge récents). Touche `Échap` :
fermer une fiche, un panneau ou le clavier. `index.html?veille` ouvre directement
l’écran de veille.

## Modifier un contenu

Tout se trouve dans `data/contenus.js` (éditeur de texte simple : Mousepad, Geany, VS Code).

- Modifier le texte entre les apostrophes `'…'`. Dans un texte, utiliser l’apostrophe
  typographique `’` (comme dans tout le fichier), jamais `'`.
- Une liste s’écrit `['élément 1', 'élément 2']` : ne pas oublier les virgules.
- Une section vide (`[]` ou `null`) est **masquée** pour les visiteurs.
- Après modification : enregistrer, puis redémarrer la borne (ou `F5` avec un clavier).
- **Vérifier** : ouvrir `index.html?controle` dans un navigateur. Ce rapport liste
  les sections à compléter, les points à vérifier, l’état des images et des QR codes,
  les polices et l’absence de connexion réseau. Il n’est pas accessible depuis la borne.

Si la page reste blanche après une modification, une virgule ou une apostrophe manque :
le rapport `?controle` ne s’affiche pas non plus. Revenir à la version précédente du fichier.

### Changer une image ou ajouter une vraie photo

- Illustration d’une formation : remplacer le fichier dans `images/formations/`
  (même nom, format 3:2, par exemple 960×640) ou changer le champ `image`.
- **Photo du lycée dans le bandeau d’accueil** : déposer la photo (paysage, environ
  1920×800) dans `images/`, puis renseigner `photoAccueil: 'images/accueil.jpg'`
  dans la partie `lycee`. Elle s’affiche sous le dégradé violet, comme sur l’aperçu.
- Galerie du lycée : remplir `galerie` (exemple dans le fichier).
- Logo : `images/logo-lycee.png` a été découpé dans une capture d’écran ; le remplacer
  par le logo officiel en haute définition (fichier carré, fond transparent).

### Liens officiels

Champ `lienOfficiel` de chaque formation et `lienOfficiel` du lycée : le QR code est
recalculé automatiquement. Le rapport `?controle` confirme qu’il est valide.

## Pourquoi il n’y a pas d’éditeur dans la borne

L’application de départ n’en contenait pas. Un éditeur protégé par un simple mot de
passe en JavaScript ne serait pas une vraie sécurité (n’importe qui peut lire le code),
et le mode `--incognito` de la borne effacerait les modifications à chaque redémarrage.
La modification passe donc par `data/contenus.js`, hors de portée des visiteurs.

## Réglages utiles

- Délais d’inactivité : `meta.inactivite` dans `data/contenus.js`
  (avertissement à 80 s, retour à l’écran de veille à 90 s).
- Raspberry Pi un peu lent : ajouter `--force-prefers-reduced-motion` aux options
  de Chromium dans `~/borne-zola/lancer-borne.sh` (animations réduites).
- Clavier système qui s’ouvre tout seul (squeekboard) : la borne a son propre
  clavier ; désactiver le clavier système dans *Préférences > Raspberry Pi Configuration*.
