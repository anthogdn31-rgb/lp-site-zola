# Dossier technique — Borne Portes ouvertes (version 2.1)

## 1. Direction artistique

**« Campus clair »**, d’après l’aperçu fourni : un site d’établissement lumineux et
rassurant pour les élèves *et* les parents, avec un violet profond comme couleur
d’identité.

- **Accueil** : grand bandeau en dégradé violet (texte blanc, deux boutons d’action),
  bande d’informations en surimpression (formations, public, avenir), puis la section
  « Nos filières » qui occupe exactement un écran quand on y arrive.
- **Cartes pastel** : fond blanc teinté de la couleur du domaine, vignette illustrée,
  badge de diplôme, catégorie, durée, description et bouton rond « Découvrir la formation ».
- **Illustrations isométriques** propres au projet (pas de photos inventées), cuites en
  WebP pour ne rien calculer sur le Raspberry Pi. Une vraie photo du lycée peut
  remplacer le visuel d’accueil sans toucher au code (`photoAccueil`).
- **Typographie** : Inter et Inter Display (embarquées, licence OFL).
- **Mouvement** : 150 à 350 ms, uniquement `transform` et `opacity` ; respect du
  réglage « réduire les animations ».

## 2. Système de design

| Jeton | Valeur | Usage |
|---|---|---|
| `--bg-0` | #F7F5FD | fond de page |
| `--bg-1` | #F3F0FC | fonds lavande, filtres |
| `--bg-2` | #FFFFFF | surfaces, cartes |
| `--primary` | #6A3FE0 | violet d’action, onglet actif, focus |
| `--primary-dark` | #4A22B8 | pastille date/heure, dégradés |
| `--hero-1` / `--hero-2` | #2E1A78 / #5531C8 | bandeau d’accueil, écran de veille |
| `--text` / `--text-2` / `--muted` | #1B1736 / #3F3A5C / #6E6A86 | textes |
| `--line` | #E6E1F5 | bordures |
| Domaines | Industrie #2F6FE4 · Numérique #0B93B8 · Arts graphiques #D9761E · Transport #7B4FE8 · Défense #1E9E68 | pastilles, schéma |

Taille de base proportionnelle à l’écran (16 px en 1920×1080, minimum 12 px), cibles
tactiles d’au moins 44 px, rayons 0,45 à 1,6 rem, focus visible au clavier.

## 3. Architecture

- Séparation **données / interface** : `data/contenus.js` (contenus sourcés) ;
  `js/app.js` (rendu et interactions) ; `css/borne.css` (design).
- Aucune dépendance externe, aucun `<a href>`, `window.open` neutralisé, politique de
  sécurité (CSP) qui interdit toute requête réseau.
- QR codes générés localement (`js/qrcode.js`, norme ISO 18004, niveau M).
- Grille adaptative : 1 à 3 résultats → cartes verticales centrées ; 4 → 2×2 ;
  5-6 → 3×2 ; 7-9 → 3×3 ; défilement si l’écran est trop petit. Chaque carte masque
  d’abord le sous-titre puis raccourcit la description si la place manque.
- Partenariats Armée de Terre et Marine nationale : héritent du programme de la
  formation de référence (champ `herite`).
- Protection borne : pas de zoom, de menu contextuel, de glisser, de retour arrière ;
  avertissement d’inactivité puis écran de veille qui remet tout à zéro.

## 4. Contenus

Tous les textes proviennent du site officiel (www.lpzola56.com), relus le 16/11/2026.
Corrections apportées par rapport à la version précédente : le label « Lycée des
métiers » n’est plus affiché (obtenu de 2009 à 2018, non renouvelé) ; suppression des
éléments non retrouvés (adresse postale BP, accès RN165, etc.). Les points à faire
valider par l’équipe sont listés dans `index.html?controle` (internat 96 ou 98 places,
anciens noms MEI / SN dans les conditions d’admission, MANAA / DN MADE, liste des
métiers CIEL).

## 5. Vérifications

### Réalisées ici (Chrome sur Linux, sans option particulière, en `file://`)

- 72 tests automatisés réussis : chargement, polices, images, filtres (niveau, domaine,
  combinés), recherche, clavier tactile, état vide et réinitialisation, ouverture des
  9 fiches, navigation précédente/suivante et liens internes, onglets, parcours et
  panneau de détail, quiz complet, rubriques du lycée, inactivité et veille,
  touche Échap, `window.open` bloqué.
- 0 erreur JavaScript, 0 violation CSP, 0 requête réseau.
- 10 QR codes sur 10 décodés (OpenCV) à partir de captures de l’écran.
- Captures vérifiées en 1920×1080, 1366×768, 1280×800, 1024×768, 1080×1920,
  768×1024 et 800×1280.

### À faire sur le Raspberry Pi avant les portes ouvertes

- [ ] Démarrage automatique en plein écran après `sudo reboot`.
- [ ] Fluidité des animations (sinon `--force-prefers-reduced-motion`).
- [ ] Tactile : défilement au doigt, appuis, pas de zoom à deux doigts.
- [ ] Clavier système (squeekboard) qui ne s’ouvre pas par-dessus la borne.
- [ ] Écran qui ne se met pas en veille ; horloge à l’heure (le Pi a besoin d’un
      accès réseau ou d’un module RTC pour garder l’heure).
- [ ] Scan des QR codes avec deux ou trois téléphones, à la distance réelle.
- [ ] Relecture de tous les contenus par l’équipe pédagogique.
- [ ] Test d’inactivité réel (90 s) et retour à l’accueil.
