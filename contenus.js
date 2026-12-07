/* ==========================================================================
   BORNE PORTES OUVERTES — LYCÉE PROFESSIONNEL ÉMILE ZOLA (HENNEBONT)
   Fichier de CONTENUS : uniquement des données, aucune mise en page.

   Source de toutes les informations : site officiel du lycée
   https://www.lpzola56.com/ (pages indiquées dans « sources »),
   relu le 16 novembre 2026.

   POUR MODIFIER UN TEXTE
   1. Ouvrir ce fichier avec un éditeur de texte (Mousepad, Geany, VS Code…).
   2. Modifier le texte entre les apostrophes '…'. Pour écrire une apostrophe
      dans un texte, utiliser l’apostrophe typographique ’ (déjà utilisée ici).
   3. Enregistrer, puis relancer la borne (ou appuyer sur F5 avec un clavier).
   4. Ouvrir index.html?controle dans un navigateur pour vérifier les données.

   Une section laissée vide ([] ou null) n’est pas affichée aux visiteurs :
   elle apparaît seulement dans le rapport de contrôle (« à compléter »).
   ========================================================================== */

window.BORNE = {

  meta: {
    version: '2.1',
    miseAJour: '16 novembre 2026',
    siteOfficiel: 'https://www.lpzola56.com/',
    /* Inactivité (en secondes) : avertissement puis retour à l’écran de veille */
    inactivite: { avertissement: 80, veille: 90 }
  },

  /* Couleurs discrètes servant à repérer les domaines (pastilles, schéma) */
  domaines: [
    { id: 'industrie',       label: 'Industrie',       couleur: '#2F6FE4' },
    { id: 'numerique',       label: 'Numérique',       couleur: '#0B93B8' },
    { id: 'arts-graphiques', label: 'Arts graphiques', couleur: '#D9761E' },
    { id: 'transport',       label: 'Transport',       couleur: '#7B4FE8' },
    { id: 'defense',         label: 'Défense',         couleur: '#1E9E68' }
  ],

  niveaux: [
    { id: '3e',      label: '3e' },
    { id: 'CAP',     label: 'CAP' },
    { id: 'Bac Pro', label: 'Bac Pro' },
    { id: 'BTS',     label: 'BTS' }
  ],

  /* Mots proposés au-dessus du clavier tactile */
  suggestions: ['maintenance', 'cybersécurité', 'enseigne', 'transport', 'marine', 'armée', 'ascenseur', 'sérigraphie'],

  /* ------------------------------------------------------------------------
     FORMATIONS
     Champs : voir LISEZMOI.md (section « Modifier une formation »).
     « herite » : reprend les champs absents de la formation indiquée
     (utile pour les partenariats, qui suivent le même programme).
     ------------------------------------------------------------------------ */
  formations: [

    /* ---------------------------------------------------------------- 3PM */
    {
      id: '3pm',
      niveau: '3e',
      domaines: [],
      categorie: 'Orientation',
      couleur: '#0E9F9A',
      badge: '3e',
      duree: '1 an',
      titre: '3e Prépa-Métiers',
      sousTitre: 'Troisième préparatoire aux métiers',
      intitule: 'Classe de troisième préparatoire aux métiers',
      accroche: 'Une classe de 3e pour découvrir les métiers et construire son projet d’orientation.',
      image: 'images/formations/3e-prepa-metiers.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '1 an' },
        { icone: 'users', label: 'Pour qui', valeur: 'Élèves volontaires' },
        { icone: 'award', label: 'Diplôme', valeur: 'DNB ou CFG' },
        { icone: 'briefcase', label: 'Stages', valeur: 'Au moins 2 dans l’année' }
      ],
      presentation: [
        'La troisième préparatoire aux métiers est un dispositif destiné à des élèves volontaires. Elle accompagne chaque élève dans la construction de son projet personnel et le prépare à une orientation vers une formation professionnelle, au lycée ou par la voie de l’apprentissage.',
        'Elle s’inscrit dans le cadre de la personnalisation des parcours. Les élèves de 3e Prépa-Métiers sont des collégiens, accueillis au lycée professionnel.'
      ],
      profil: null,
      competences: [
        'Des horaires d’enseignement en partie annualisés et globalisés',
        'Des temps d’accompagnement personnalisé',
        'Des séquences de découverte professionnelle',
        'Une deuxième langue vivante conservée, pour ne pas limiter les vœux d’orientation à l’issue de la 3e',
        'Quatre heures par semaine consacrées aux enseignements complémentaires'
      ],
      activites: {
        intro: 'Stages, visites et rencontres permettent de découvrir des métiers concrets avant de choisir.',
        etapes: [
          { titre: 'Stages en entreprise', texte: 'Au moins deux stages d’une semaine dans l’année. D’autres stages peuvent être proposés individuellement, selon le projet d’orientation de chaque élève.' },
          { titre: 'Découverte des métiers', texte: 'Visites dans le cadre du projet professionnel : port de pêche et aire de réparation navale de Lorient, chantiers du bâtiment, magasin d’Hennebont, forum des travaux publics…' },
          { titre: 'Entretien d’orientation', texte: 'Un entretien individuel d’orientation est organisé, associant l’élève et ses parents.' }
        ]
      },
      poursuitesIntro: 'Les élèves présentent le diplôme national du brevet (DNB), voie générale ou professionnelle, ou le certificat de formation générale (CFG). Après la 3e, ils poursuivent :',
      poursuites: [
        { texte: 'En seconde professionnelle, pour préparer un Bac Pro', ici: true },
        { texte: 'En CAP', ici: true, lien: 'cap' },
        { texte: 'Éventuellement par la voie de l’apprentissage' }
      ],
      debouches: null,
      nonApplicable: ['debouches'], /* classe d’orientation : pas de métier visé directement */
      admission: 'Classe de 3e destinée à des élèves volontaires. Renseignements auprès du lycée au 02 97 85 17 17.',
      lienOfficiel: 'https://www.lpzola56.com/3eme-prepa-metiers-c18.html',
      sources: [
        'https://www.lpzola56.com/3eme-prepa-metiers-c18.html',
        'https://www.lpzola56.com/pfmp-les-calendriers-c35.html'
      ],
      liees: ['cap', 'mes', 'mspc', 'ciel', 'otm'],
      motsCles: 'troisieme 3e prepa metiers 3pm college brevet dnb cfg orientation decouverte stage projet apprentissage'
    },

    /* ---------------------------------------------------------------- CAP */
    {
      id: 'cap',
      niveau: 'CAP',
      domaines: ['arts-graphiques'],
      categorie: 'Arts graphiques',
      badge: 'CAP',
      duree: '2 ans',
      titre: 'CAP Sérigraphie industrielle',
      sousTitre: 'Impression sur tous supports',
      intitule: 'Certificat d’aptitude professionnelle Sérigraphie industrielle',
      accroche: 'Réaliser des marquages et impressions sur différents supports dans un contexte professionnel.',
      image: 'images/formations/cap-serigraphie.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '2 ans' },
        { icone: 'door', label: 'Accès', valeur: 'Après la 3e' },
        { icone: 'briefcase', label: 'En entreprise', valeur: 'Découverte et PFMP' },
        { icone: 'layers', label: 'Domaine', valeur: 'Arts graphiques' }
      ],
      presentation: [
        'Le sérigraphe imprime des motifs de façon répétée sur différents supports. Il peut les créer lui-même, d’après les instructions d’un client (industriels, publicitaires, professionnels des arts graphiques), ou travailler directement à partir d’un fichier déjà fourni par le client.'
      ],
      profil: {
        aime: 'Les impressions sur tous supports, la propreté, le soin, la PAO.',
        qualites: ['Soigneux·se', 'Minutieux·se', 'Bonne vision des couleurs', 'Habile', 'Curieux·se', 'Précis·e', 'Rapide']
      },
      competences: [
        'Sérigraphie manuelle et automatique sur papier et sur tissus (vêtements)',
        'Impression d’objets publicitaires : crayons, clés USB, gobelets…',
        'Réglage et utilisation des machines d’impression',
        'Travail des couleurs, préparation des encres, colorimétrie',
        'Utilisation d’un massicot numérique',
        'Technologie et connaissance des matériaux',
        'Préparation des fichiers en infographie (PAO)',
        'Contrôle de la qualité des impressions réalisées'
      ],
      activites: {
        etapes: [
          { titre: 'Première année', texte: 'Une semaine de découverte en entreprise, organisée entièrement par les enseignants selon les disponibilités des entreprises.' },
          { titre: 'Périodes en entreprise', texte: 'Les périodes de formation en milieu professionnel (PFMP) font partie du diplôme : elles comptent pour l’examen.' },
          { titre: 'Projet réalisé au lycée', texte: 'Une classe de sérigraphie a réalisé la nouvelle signalétique du CDI du lycée.' }
        ]
      },
      poursuites: [
        { texte: 'Bac Pro Métiers de l’enseigne et de la signalétique', ici: true, lien: 'mes' },
        { texte: 'Bac Pro Réalisation de produits imprimés et plurimédia' },
        { texte: 'Bac Pro Communication visuelle et plurimédia' },
        { texte: 'Bac Pro Marchandisage visuel' }
      ],
      debouches: {
        texte: 'En entreprise de sérigraphie et d’impression numérique :',
        liste: ['Impression publicitaire', 'Impression textile', 'Impression industrielle', 'Impression artistique']
      },
      admission: 'Après la 3e, par la procédure d’affectation (Téléservice Affectation).',
      lienOfficiel: 'https://www.lpzola56.com/cap-serigraphie-c15.html',
      sources: [
        'https://www.lpzola56.com/cap-serigraphie-c15.html',
        'https://www.lpzola56.com/pfmp-les-calendriers-c35.html',
        'https://www.lpzola56.com/inscrire-c6.html'
      ],
      liees: ['mes', '3pm'],
      motsCles: 'serigraphie serigraphe impression imprimer textile tee-shirt vetement encre couleur pao infographie graphisme atelier objets publicitaires marquage cap'
    },

    /* ---------------------------------------------------------------- MES */
    {
      id: 'mes',
      niveau: 'Bac Pro',
      domaines: ['arts-graphiques'],
      categorie: 'Arts graphiques',
      badge: 'Bac Pro',
      duree: '3 ans',
      titre: 'Bac Pro MES',
      sousTitre: 'Métiers de l’enseigne et de la signalétique',
      intitule: 'Baccalauréat professionnel Métiers de l’enseigne et de la signalétique',
      accroche: 'Concevoir, fabriquer et installer des supports de communication visuelle.',
      image: 'images/formations/mes.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '3 ans après la 3e' },
        { icone: 'door', label: 'Accès', valeur: 'Directement en 2de MES' },
        { icone: 'briefcase', label: 'En entreprise', valeur: 'PFMP chaque année' },
        { icone: 'sparkle', label: 'Spécialité', valeur: 'Un métier d’art' }
      ],
      presentation: [
        'Cette formation prépare à la maîtrise de l’élaboration et de l’assemblage de pièces et d’éclairage dans la composition des enseignes lumineuses, à la réalisation de panneaux de signalétique, d’impressions numériques et aux applications de covering (marquage sur véhicules).',
        'Enseigne et signalétique : un métier d’art, entre création et solutions techniques.'
      ],
      profil: {
        aime: 'Les activités variées, créer, trouver des solutions techniques, la communication visuelle.',
        qualites: ['Autonome', 'Rigoureux·se', 'Habile', 'Débrouillard·e', 'Sens de l’esthétique', 'Créativité']
      },
      competences: [
        'Contraintes liées aux matériaux : matières plastiques, matériaux souples, métaux, verre',
        'Équipements et menuiserie plastique',
        'Câblage et raccordements électriques',
        'Adhésifs et impression numérique',
        'PAO et DAO (dessin assisté par ordinateur)',
        'Pose des enseignes et sécurité',
        'Histoire de l’art'
      ],
      activites: {
        etapes: [
          { titre: 'De la 2de à la Terminale', texte: 'Des périodes de formation en milieu professionnel (PFMP) chaque année ; elles comptent pour l’examen.' },
          { titre: 'Projets artistiques', texte: 'Résidence artistique sur le thème de Frankenstein avec la 2de MES ; expositions des Terminales au CDI.' },
          { titre: 'Réseau professionnel', texte: 'Le lycée est membre de Fespa France, réseau de professionnels de l’impression et de la signalétique.' }
        ]
      },
      poursuites: [
        { texte: 'BTS Design graphique' },
        { texte: 'BTS Communication et industries graphiques' },
        { texte: 'MANAA, DNA…' }
      ],
      debouches: {
        texte: 'Dans un bureau d’études, dans un atelier ou sur un chantier, avec des activités variées au sein d’une entreprise artisanale ou un poste spécifique dans une entreprise industrielle.',
        liste: ['Bureau d’études', 'Atelier de fabrication', 'Pose sur chantier', 'Entreprise artisanale', 'Entreprise industrielle']
      },
      admission: 'Après la 3e : entrée directe en 2de Bac Pro MES, par la procédure d’affectation (Téléservice Affectation).',
      lienOfficiel: 'https://www.lpzola56.com/bac-pro-mes-metiers-enseigne-signaletique-c13.html',
      sources: [
        'https://www.lpzola56.com/bac-pro-mes-metiers-enseigne-signaletique-c13.html',
        'https://www.lpzola56.com/pfmp-les-calendriers-c35.html',
        'https://www.lpzola56.com/pfmp-les-stages-entreprises-c61.html'
      ],
      aVerifier: ['Poursuites : le site officiel cite « MANAA, DNA » ; ces formations d’arts appliqués ont été réorganisées (DN MADE). À faire valider par l’équipe.'],
      liees: ['cap', '3pm'],
      motsCles: 'enseigne signaletique neon lumineuse lumiere covering vehicule panneau decoupe impression numerique dao pao art design creation communication visuelle mes'
    },

    /* --------------------------------------------------------------- MSPC */
    {
      id: 'mspc',
      niveau: 'Bac Pro',
      domaines: ['industrie'],
      categorie: 'Industrie',
      badge: 'Bac Pro',
      duree: '3 ans',
      titre: 'Bac Pro MSPC',
      sousTitre: 'Maintenance des systèmes de production connectés',
      intitule: 'Baccalauréat professionnel Maintenance des systèmes de production connectés',
      accroche: 'Assurer la maintenance des équipements industriels connectés.',
      image: 'images/formations/mspc.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '3 ans après la 3e' },
        { icone: 'door', label: 'Accès', valeur: '2de famille PMIA' },
        { icone: 'briefcase', label: 'En entreprise', valeur: 'PFMP chaque année' },
        { icone: 'shield', label: 'Option', valeur: 'Partenariat Armée de Terre' }
      ],
      presentation: [
        'Le titulaire du Bac Pro MSPC assure la maintenance corrective et préventive ainsi que les actions d’amélioration continue d’installations à caractère industriel. Il participe aussi bien à l’amélioration et à la modification de matériels existants qu’à la mise en œuvre de nouveaux équipements.',
        'La classe de seconde s’inscrit dans la famille de métiers PMIA (métiers du pilotage et de la maintenance d’installations automatisées). Le parcours : 2de famille PMIA, puis 1re et Terminale MSPC.'
      ],
      profil: {
        aime: 'Dépanner, réparer, bricoler, gérer et organiser mon travail.',
        qualites: ['Curieux·se', 'Bricoleur·se', 'Organisé·e', 'Responsable']
      },
      competences: [
        'Éviter les pannes',
        'Tester, mesurer, changer une pièce défectueuse',
        'Modifier des réglages',
        'Corriger certaines données d’un programme informatique qui pilote les machines automatisées',
        'Effectuer la remise en service',
        'Fiabiliser et améliorer l’outil de production',
        'Mettre en œuvre la sécurité'
      ],
      activites: {
        etapes: [
          { titre: '2de famille PMIA', texte: 'Une semaine de découverte en entreprise organisée par les enseignants, puis une période de formation en milieu professionnel (PFMP) en fin d’année.' },
          { titre: '1re et Terminale MSPC', texte: 'Des PFMP dans l’industrie, qui comptent pour l’examen.' },
          { titre: 'Option insertion professionnelle', texte: 'En Terminale, les élèves qui souhaitent travailler après le bac effectuent une période en entreprise supplémentaire de 2 semaines.' },
          { titre: 'Ouverture', texte: 'Séjour au Pays de Galles pour les Terminales MSPC et CIEL.' }
        ]
      },
      poursuites: [
        { texte: 'BTS Maintenance des systèmes option D : systèmes ascenseurs et élévateurs', ici: true, lien: 'bts' },
        { texte: 'BTS Maintenance des systèmes option A : systèmes de production' },
        { texte: 'BTS Conception et réalisation de systèmes automatiques' },
        { texte: 'BTS Maintenance et après-vente des engins de travaux publics et de manutention' },
        { texte: 'Mentions complémentaires (hydraulique, soudage…)' }
      ],
      debouches: {
        texte: 'Avec le diplôme : technicien·ne de maintenance des systèmes de production connectés dans l’industrie.',
        liste: ['Technicien·ne de maintenance industrielle', 'Ajusteur·se-monteur·se', 'Électromécanicien·ne', 'Ascensoriste', 'Responsable du service après-vente', 'Technicien·ne en automatismes']
      },
      admission: 'Après la 3e : entrée en 2de professionnelle famille PMIA, par la procédure d’affectation (Téléservice Affectation).',
      lienOfficiel: 'https://www.lpzola56.com/bac-pro-mspc-famille-pmia-c12.html',
      sources: [
        'https://www.lpzola56.com/bac-pro-mspc-famille-pmia-c12.html',
        'https://www.lpzola56.com/pfmp-les-calendriers-c35.html'
      ],
      liees: ['armee', 'bts', 'ciel'],
      motsCles: 'maintenance industrielle industrie machine machines automatisme automatise mecanique electricite usine production technicien depannage reparer pmia mei mspc'
    },

    /* ------------------------------------------------- MSPC ARMÉE DE TERRE */
    {
      id: 'armee',
      herite: 'mspc',
      niveau: 'Bac Pro',
      domaines: ['industrie', 'defense'],
      categorie: 'Défense',
      badge: 'Bac Pro',
      duree: '3 ans',
      partenariat: 'Armée de Terre',
      titre: 'Bac Pro MSPC — Armée de Terre',
      sousTitre: 'Maintenance des systèmes de production connectés',
      intitule: 'Bac Pro Maintenance des systèmes de production connectés, partenariat Armée de Terre',
      accroche: 'Assurer la maintenance des équipements industriels connectés dans le cadre du partenariat Armée de Terre.',
      image: 'images/formations/mspc-armee.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '3 ans (programme du Bac Pro MSPC)' },
        { icone: 'door', label: 'Accès', valeur: 'Vœu 1 + dossier au CIRFA' },
        { icone: 'shield', label: 'Partenaire', valeur: 'Armée de Terre' },
        { icone: 'award', label: 'Terminale', valeur: 'Préparation militaire maintenance' }
      ],
      presentation: [
        'Ce partenariat offre aux élèves une vision concrète des métiers de l’armée de Terre, en lien avec leur spécialité, en les acculturant au milieu militaire, en vue de susciter des vocations.',
        'Au lycée, l’élève suit bien le Bac Pro Maintenance des systèmes de production connectés et effectue les mêmes activités que le reste de la classe.'
      ],
      competencesIntro: 'Le programme est celui du Bac Pro MSPC :',
      activites: {
        intro: 'Trois années pour découvrir, confirmer puis valider son projet.',
        etapes: [
          { titre: 'Seconde : sensibilisation', texte: 'Information sur les missions, les spécificités et les métiers de l’armée de Terre, entretiens avec un conseiller en recrutement, visites de régiments.' },
          { titre: 'Première : confirmation', texte: 'Une période militaire de découverte (PMD) au sein d’un régiment de l’armée de Terre, pendant les congés scolaires.' },
          { titre: 'Terminale : validation', texte: 'Une préparation militaire maintenance (PMM) de 2 semaines, prioritairement au 3e RIMa de Vannes. Elle compte comme période de formation en milieu professionnel et fait l’objet d’une évaluation pour le bac. Les élèves sont informés sur la procédure d’engagement.' }
        ],
        plus: [
          'Activités avec le 2e régiment du matériel de Bruz, comme un raid en équipe dans le bois de Trémelin',
          'Rencontres avec le CIRFA Terre de Lorient'
        ]
      },
      poursuites: [
        { texte: 'En cas de réussite au bac, et sous réserve de satisfaire aux conditions requises pour une candidature : dossier étudié de manière favorable pour un engagement dans l’armée de Terre comme EVAT (engagé volontaire de l’armée de Terre).', important: true },
        { texte: 'Les poursuites d’études du Bac Pro MSPC', lien: 'mspc' }
      ],
      debouches: {
        texte: 'Les métiers du Bac Pro MSPC, ou un engagement dans l’armée de Terre sous conditions de recrutement.',
        liste: ['Engagé·e volontaire de l’armée de Terre (EVAT)', 'Technicien·ne de maintenance industrielle', 'Électromécanicien·ne', 'Technicien·ne en automatismes']
      },
      admission: 'Les élèves de 3e demandent le Bac Pro au lycée Émile Zola en vœu 1 et constituent un dossier auprès du bureau Terre du CIRFA de Lorient (Enclos du port, place de la Porte Gabriel, 56100 Lorient).',
      lienOfficiel: 'https://www.lpzola56.com/bac-pro-mspc-vocation-armee-terre-c57.html',
      sources: [
        'https://www.lpzola56.com/bac-pro-mspc-vocation-armee-terre-c57.html',
        'https://www.lpzola56.com/eleves-maintenance-participent-raid-equipe-dans-bois-tremelin-a111.html'
      ],
      aVerifier: ['Conditions d’admission : le site officiel écrit encore « Bac Pro MEI » (ancien nom du Bac Pro MSPC).'],
      liees: ['mspc', 'marine', 'bts'],
      motsCles: 'armee terre militaire defense evat cirfa regiment rima vannes pmm pmd engagement uniforme maintenance industrielle machine machines automatisme mspc partenariat'
    },

    /* --------------------------------------------------------------- CIEL */
    {
      id: 'ciel',
      niveau: 'Bac Pro',
      domaines: ['numerique'],
      categorie: 'Numérique',
      badge: 'Bac Pro',
      duree: '3 ans',
      titre: 'Bac Pro CIEL',
      sousTitre: 'Cybersécurité, informatique et réseaux, électronique',
      intitule: 'Baccalauréat professionnel Cybersécurité, informatique et réseaux, électronique',
      accroche: 'Découvrez les métiers des réseaux informatiques, de l’électronique et de la cybersécurité.',
      image: 'images/formations/ciel.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '3 ans après la 3e' },
        { icone: 'door', label: 'Accès', valeur: '2de famille TNE' },
        { icone: 'chip', label: 'Option au lycée', valeur: 'RISC : réseaux et systèmes communicants' },
        { icone: 'anchor', label: 'Option', valeur: 'Partenariat Marine nationale' }
      ],
      presentation: [
        'Le Bac Pro CIEL aborde l’ensemble des compétences professionnelles liées aux systèmes électroniques dans les domaines de la cybersécurité, de l’audiovisuel, des réseaux informatiques et des systèmes communicants.',
        'Le lycée Émile Zola propose l’option RISC : réseaux informatiques et systèmes communicants. La classe de seconde s’inscrit dans la famille de métiers TNE (métiers des transitions numérique et énergétique).'
      ],
      profil: {
        aime: 'L’électronique, l’informatique, assembler et réparer, rechercher des solutions.',
        qualites: ['Curieux·se', 'Méthodique', 'Appliqué·e', 'Concentré·e', 'Rigoureux·se', 'Habile']
      },
      competences: [
        'Micro-informatique',
        'Codage',
        'Cybersécurité',
        'Électronique numérique',
        'Production de cartes électroniques',
        'Réseaux informatiques',
        'Objets connectés',
        'Téléphonie'
      ],
      activites: {
        etapes: [
          { titre: '2de famille TNE', texte: 'Découverte des métiers du numérique et de la transition énergétique, avec une période de formation en milieu professionnel (PFMP) en fin d’année.' },
          { titre: '1re et Terminale CIEL', texte: 'Des PFMP qui comptent pour l’examen.' },
          { titre: 'Rencontres professionnelles', texte: 'Interventions de professionnels auprès des élèves de CIEL, par exemple des entreprises SEABER et ENVICARTO.' },
          { titre: 'Ouverture', texte: 'Visite du sous-marin Flore à Lorient en 2de, séjour au Pays de Galles pour les Terminales CIEL et MSPC.' }
        ]
      },
      poursuites: [
        { texte: 'BTS Maintenance des systèmes option D : systèmes ascenseurs et élévateurs', ici: true, lien: 'bts' },
        { texte: 'BTS CIEL (cybersécurité, informatique et réseaux, électronique)' },
        { texte: 'BTS SIO option A : solutions d’infrastructure, systèmes et réseaux' },
        { texte: 'BTS SIO option B : solutions logicielles et applications métiers' },
        { texte: 'BTS Fluides, énergies, domotique et bâtiments communicants' },
        { texte: 'BTS Maintenance des systèmes électro-navals' },
        { texte: 'BTS Systèmes photoniques' },
        { texte: 'BTS Technico-commercial' },
        { texte: 'MC Cybersécurité' },
        { texte: 'MC Production et réparation de produits électroniques' },
        { texte: 'MC Mécatronique navale' }
      ],
      debouches: {
        liste: ['Installateur·rice en télécoms', 'Monteur·se-câbleur·se', 'Technicien·ne de maintenance informatique', 'Technicien·ne électronicien·ne', 'Technicien·ne télécoms et réseaux']
      },
      admission: 'Après la 3e : entrée en 2de professionnelle famille TNE, par la procédure d’affectation (Téléservice Affectation).',
      lienOfficiel: 'https://www.lpzola56.com/bac-pro-ciel-famille-tne-c11.html',
      sources: [
        'https://www.lpzola56.com/bac-pro-ciel-famille-tne-c11.html',
        'https://www.lpzola56.com/pfmp-les-calendriers-c35.html'
      ],
      aVerifier: ['Liste des métiers : reprise de la version précédente de la borne, non relue sur le site le 16/11/2026.'],
      liees: ['marine', 'bts', 'mspc'],
      motsCles: 'cybersecurite securite informatique reseau reseaux electronique numerique objets connectes code codage programmation telephonie fibre ordinateur ciel sn risc tne'
    },

    /* ----------------------------------------------- CIEL MARINE NATIONALE */
    {
      id: 'marine',
      herite: 'ciel',
      niveau: 'Bac Pro',
      domaines: ['numerique', 'defense'],
      categorie: 'Défense',
      badge: 'Bac Pro',
      duree: '3 ans',
      partenariat: 'Marine nationale',
      titre: 'Bac Pro CIEL — Marine nationale',
      sousTitre: 'Cybersécurité, informatique et réseaux, électronique',
      intitule: 'Bac Pro Cybersécurité, informatique et réseaux, électronique, partenariat Marine nationale',
      accroche: 'Le Bac Pro CIEL avec une découverte concrète des métiers de la Marine nationale.',
      image: 'images/formations/ciel-marine.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '3 ans (programme du Bac Pro CIEL)' },
        { icone: 'door', label: 'Accès', valeur: 'Vœu 1 + dossier au CIRFA' },
        { icone: 'anchor', label: 'Partenaire', valeur: 'Marine nationale' },
        { icone: 'book', label: 'En plus', valeur: '2 h par semaine « spécifique Marine »' }
      ],
      presentation: [
        'Ce partenariat offre aux élèves une vision concrète des métiers de la Marine nationale, en lien avec le Bac Pro CIEL, en les acculturant au milieu de la marine, en vue de susciter des vocations.',
        'Tout au long de leur scolarité, les élèves sont suivis par un marin du bureau de recrutement (CIRFA). En Première et en Terminale, ils complètent le programme par un enseignement « spécifique Marine » de 2 heures par semaine.'
      ],
      competencesIntro: 'Le programme est celui du Bac Pro CIEL, complété par 2 heures par semaine d’enseignement « spécifique Marine » en Première et en Terminale :',
      activites: {
        intro: 'Trois années pour découvrir, confirmer puis valider son projet.',
        etapes: [
          { titre: 'Seconde : sensibilisation', texte: 'Information sur les missions et les métiers de la Marine, entretiens avec un conseiller en recrutement, visites de bâtiments de surface, de sous-marins et de bases militaires.' },
          { titre: 'Première : confirmation', texte: 'Une période militaire au Pôle École Méditerranée (PEM) de Saint-Mandrier, près de Toulon, comptée comme période de formation en milieu professionnel.' },
          { titre: 'Terminale : validation', texte: 'Quatre semaines au centre d’instruction navale : une période de formation en milieu professionnel évaluée pour le bac.' }
        ],
        plus: [
          'Sorties et visites : forum de l’aéronautique navale, visites de sites de la Marine',
          'Suivi personnalisé par un marin du CIRFA'
        ]
      },
      poursuites: [
        { texte: 'En cas de réussite au bac, et sous réserve de satisfaire aux conditions requises : candidature étudiée de manière favorable. Dans la majorité des cas, selon les résultats et la motivation, la Marine propose un contrat de quartier-maître de la flotte de 4 ans renouvelable (matelot « Opération navale » ou « Maintenance aéronautique »).', important: true },
        { texte: 'Pour les meilleurs parcours : l’école de Maistrance, pour débuter un cursus d’officier marinier (spécialités détecteur, détecteur anti-sous-marin, électronicien d’armes, systèmes d’information et de télécommunication, technicien aéronautique…).', important: true },
        { texte: 'Les poursuites d’études du Bac Pro CIEL', lien: 'ciel' }
      ],
      debouches: {
        liste: ['Quartier-maître de la flotte (contrat de 4 ans renouvelable)', 'Officier marinier, après l’école de Maistrance', 'Les métiers du Bac Pro CIEL']
      },
      admission: 'Les élèves de 3e demandent le Bac Pro CIEL au lycée Émile Zola en vœu 1 et constituent un dossier auprès du bureau Marine du CIRFA de Lorient.',
      lienOfficiel: 'https://www.lpzola56.com/bac-pro-ciel-vocation-marine-nationale-c56.html',
      sources: [
        'https://www.lpzola56.com/bac-pro-ciel-vocation-marine-nationale-c56.html',
        'https://www.lpzola56.com/pfmp-les-calendriers-c35.html'
      ],
      aVerifier: ['Conditions d’admission : le site officiel écrit encore « Bac Pro S.N. » (ancien nom du Bac Pro CIEL).'],
      liees: ['ciel', 'armee', 'bts'],
      motsCles: 'marine nationale navire bateau sous-marin mer defense militaire cirfa maistrance quartier maitre officier marinier saint-mandrier toulon ciel partenariat cybersecurite informatique reseau reseaux electronique numerique telecommunication'
    },

    /* ---------------------------------------------------------------- OTM */
    {
      id: 'otm',
      niveau: 'Bac Pro',
      domaines: ['transport'],
      categorie: 'Transport',
      badge: 'Bac Pro',
      duree: '3 ans',
      titre: 'Bac Pro OTM',
      sousTitre: 'Organisation de transport de marchandises',
      intitule: 'Baccalauréat professionnel Organisation de transport de marchandises',
      accroche: 'Organiser et suivre l’acheminement des marchandises, en France et à l’international.',
      image: 'images/formations/otm.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '3 ans après la 3e' },
        { icone: 'door', label: 'Accès', valeur: '2de famille GATL' },
        { icone: 'briefcase', label: 'En entreprise', valeur: 'PFMP chaque année' },
        { icone: 'globe', label: 'Échelle', valeur: 'Régionale à internationale' }
      ],
      presentation: [
        'Le Bac Pro OTM forme des gestionnaires administratifs du transport, à l’échelle locale, régionale, nationale ou internationale. Leur mission : organiser et suivre l’acheminement des marchandises.',
        'Il fait suite à une seconde famille de métiers GATL (gestion administrative, transport et logistique), où les élèves découvrent les différentes options avant de se spécialiser en Première. Le parcours : 2de famille GATL, puis 1re et Terminale OTM.'
      ],
      profil: {
        aime: null,
        qualites: ['Réactif·ve', 'Dynamique', 'Sens du travail d’équipe', 'Sens des chiffres', 'Sens des relations humaines']
      },
      competences: [
        'Organiser le transport des marchandises : terrestre, aérien, maritime',
        'Rechercher des itinéraires',
        'Organiser le planning des conducteurs',
        'Contrôler les opérations de chargement et de déchargement',
        'Calculer les coûts, établir devis et factures',
        'Préparer les dossiers clients et les dossiers de douane',
        'Régler les litiges et les imprévus'
      ],
      activites: {
        etapes: [
          { titre: '2de famille GATL', texte: 'Découverte du transport, de la logistique et de la gestion. Une classe a même créé son propre jeu de cartes, « Let’s GO OTM », pour apprendre en jouant.' },
          { titre: '1re et Terminale OTM', texte: 'Des périodes de formation en milieu professionnel (PFMP) qui comptent pour l’examen.' },
          { titre: 'Sur le terrain', texte: 'Visites d’entreprises de transport et de logistique (STEF à Brandérion, Bretagne Transports 56, GEODIS) et sortie à Saint-Nazaire.' },
          { titre: 'Partenaire', texte: 'La formation est partenaire de l’Association française du transport.' }
        ]
      },
      poursuites: [
        { texte: 'BTS Gestion des transports et logistique associée, sous statut scolaire ou en apprentissage' },
        { texte: 'BUT Gestion logistique et transport (3e année en alternance)' },
        { texte: 'Autres BTS du tertiaire : assistant de manager, assistant de gestion de PME-PMI, services informatiques aux organisations…' }
      ],
      debouches: {
        liste: ['Entreprise de transport de marchandises générales et spécialisées', 'Entreprise de déménagement', 'Organisation de transports terrestres, aériens ou maritimes', 'Commissionnaire en douane']
      },
      admission: 'Après la 3e : entrée en 2de professionnelle famille GATL, par la procédure d’affectation (Téléservice Affectation).',
      lienOfficiel: 'https://www.lpzola56.com/bac-pro-otm-famille-gatl-c14.html',
      sources: [
        'https://www.lpzola56.com/bac-pro-otm-famille-gatl-c14.html',
        'https://www.lpzola56.com/let-otm-jeu-cartes-des-2des-gatl-a109.html',
        'https://www.lpzola56.com/classe-2de-gatl-visite-entreprise-stef-a136.html'
      ],
      liees: ['3pm', 'mspc'],
      motsCles: 'transport transports logistique marchandises camion routier douane commerce international planning gestion itineraire otm gatl tertiaire'
    },

    /* ---------------------------------------------------------------- BTS */
    {
      id: 'bts',
      niveau: 'BTS',
      domaines: ['industrie'],
      categorie: 'Industrie',
      badge: 'BTS',
      duree: '2 ans',
      titre: 'BTS Maintenance des systèmes, option D',
      sousTitre: 'Systèmes ascenseurs et élévateurs',
      intitule: 'BTS Maintenance des systèmes, option D : systèmes ascenseurs et élévateurs',
      accroche: 'Devenir technicien supérieur de maintenance des ascenseurs et élévateurs.',
      image: 'images/formations/bts-ms-d.webp',
      imagePosition: '50% 50%',
      chiffresCles: [
        { icone: 'clock', label: 'Durée', valeur: '2 ans après le bac' },
        { icone: 'door', label: 'Admission', valeur: 'Candidature sur Parcoursup' },
        { icone: 'briefcase', label: 'Stages', valeur: '4 + 10 semaines max., puis 6' },
        { icone: 'key', label: '2e année', valeur: 'Apprentissage possible, sous conditions' }
      ],
      presentation: [
        'Ce BTS apporte une solide formation sur les nouvelles technologies. Il aborde l’organisation et les techniques de la maintenance, la prévention et la sécurité, les sciences appliquées au métier, la culture générale et l’accompagnement personnalisé.',
        'Proposé au lycée depuis la rentrée 2023, ce BTS sous statut scolaire permet, sous conditions, d’effectuer la deuxième année en apprentissage.'
      ],
      profil: {
        titre: 'Les attendus',
        liste: [
          'S’intéresser à la maintenance des systèmes',
          'Savoir travailler en équipe dans le cadre d’une démarche de projet',
          'Avoir des capacités d’organisation et d’autonomie',
          'S’adapter à un environnement industriel, en comprendre et en respecter les règles',
          'Interpréter et exploiter les informations obtenues à partir d’essais, de tests et de simulations'
        ]
      },
      competences: [
        'Organisation et techniques de la maintenance',
        'Nouvelles technologies',
        'Prévention et sécurité',
        'Sciences appliquées au métier',
        'Culture générale',
        'Accompagnement personnalisé'
      ],
      activites: {
        etapes: [
          { titre: 'Première année', texte: 'Par la voie scolaire, avec un stage découverte de 4 semaines et un stage métier de 10 semaines au maximum.' },
          { titre: 'Deuxième année', texte: 'Par la voie scolaire, avec un stage métier de 6 semaines, ou, sous conditions, par la voie de l’apprentissage avec un contrat de travail.' }
        ]
      },
      poursuites: null,
      debouches: {
        texte: 'Dans le secteur industriel, le ou la titulaire du BTS pourra évoluer dans sa carrière, en PME-PMI comme dans de grands groupes, accumuler des expériences variées, parfois à l’étranger, et se former tout au long de sa vie.',
        liste: ['Technicien·ne d’exploitation', 'Technicien·ne de maintenance des ascenseurs', 'Technicien·ne de maintenance d’élévateurs', 'Technicien·ne de maintenance d’installations automatisées', 'Chef·fe d’équipe de maintenance', 'Responsable de maintenance', 'Responsable d’entretien et de dépannage en maintenance industrielle']
      },
      admission: 'Accessible à tout titulaire d’un baccalauréat, notamment les bacs professionnels industriels de la production et de la maintenance et les bacs technologiques (principalement Bac Pro MSPC, MELEC, SN devenu CIEL, STI2D…). Candidature sur Parcoursup.',
      lienOfficiel: 'https://www.lpzola56.com/bts-opt-syst.-ascenseurs-elevateurs-c69.html',
      sources: [
        'https://www.lpzola56.com/bts-opt-syst.-ascenseurs-elevateurs-c69.html',
        'https://www.lpzola56.com/presentation-c7.html',
        'https://www.lpzola56.com/inscriptions-post-bac-parcours-sup-c48.html'
      ],
      liees: ['mspc', 'ciel'],
      motsCles: 'bts ascenseur ascenseurs ascensoriste elevateur elevateurs monte-charge maintenance systemes post-bac apres le bac parcoursup apprentissage alternance technicien superieur'
    }
  ],

  /* ------------------------------------------------------------------------
     LE LYCÉE
     ------------------------------------------------------------------------ */
  lycee: {
    nom: 'Lycée professionnel Émile Zola',
    ville: 'Hennebont',
    presentation: [
      'Le lycée professionnel Émile Zola est un lycée public du bassin lorientais, situé à Hennebont. Il propose des formations aux débouchés sûrs dans les filières tertiaires, industrielles et graphiques, auxquelles s’ajoutent des actions de formation continue du Greta pour des salariés.',
      'Les personnels du lycée ont pour ambition d’accompagner les lycéens, les stagiaires de la formation continue et les apprentis dans l’accomplissement de leur parcours de formation professionnelle.'
    ],
    chiffres: [
      { valeur: '300', libelle: 'élèves environ, en internat, externat et demi-pension' },
      { valeur: '98', libelle: 'lits d’internat en chambres individuelles' },
      { valeur: '750', libelle: 'repas préparés chaque jour, en moyenne' },
      { valeur: '2013', libelle: 'label Qualycée obtenu, renouvelé en 2022' }
    ],
    rubriques: [
      {
        id: 'internat', icone: 'bed', titre: 'L’internat',
        resume: '98 lits en chambres individuelles, foyer, salle de cinéma.',
        points: [
          'Capacité d’accueil de 98 lits en chambres individuelles',
          'Une heure quotidienne de travail personnel est demandée à tous les internes',
          'Foyer avec 6 ordinateurs, internet, baby-foot, jeux de fléchettes…',
          'Une salle de cinéma',
          'Revues et quotidiens à disposition',
          'Prix de la journée selon le quotient familial (tarification sociale régionale) : petit-déjeuner, déjeuner, dîner et nuitée compris'
        ],
        sources: ['https://www.lpzola56.com/internat-c23.html'],
        aVerifier: ['La page « Présentation » du site indique 96 places, la page « Internat » 98 lits : chiffre à confirmer.']
      },
      {
        id: 'restauration', icone: 'utensils', titre: 'La restauration',
        resume: 'Des repas cuisinés sur place, label « Établissement bio engagé ».',
        points: [
          'Des repas variés, composés majoritairement de produits frais',
          'En moyenne 750 repas par jour, pour les services du midi et du soir',
          'La cuisine prépare aussi les repas du collège Paul Langevin et du lycée agricole du Talhouët',
          'Label « Établissement bio engagé » obtenu en 2024 (niveau 2 fourchettes)',
          'En 2024, plus de 70 % des denrées servies sont « Égalim »',
          'Au moins un repas végétarien par semaine le midi, et un second proposé le soir aux internes',
          'Pas de plastique ni d’emballage'
        ],
        sources: ['https://www.lpzola56.com/restauration-c24.html', 'https://www.lpzola56.com/etablissement-bio-engage-c70.html']
      },
      {
        id: 'horaires', icone: 'clock', titre: 'Les horaires',
        resume: 'Cours de 8 h à 12 h et de 13 h 30 à 17 h 30, du lundi au vendredi.',
        points: [
          'Établissement ouvert dès 7 h 40',
          'Cours de 8 h à 12 h et de 13 h 30 à 17 h 30, du lundi au vendredi',
          'Deux récréations de 20 minutes : à 9 h 50 et à 15 h 20'
        ],
        sources: ['https://www.lpzola56.com/presentation-c7.html', 'https://www.lpzola56.com/upload/site/Reglement%20int%C3%A9rieur%20-%20CA%20juin%202023.pdf']
      },
      {
        id: 'vie', icone: 'heart', titre: 'La vie au lycée',
        resume: 'Foyer, CDI, gymnase, maison des lycéens, sorties culturelles.',
        points: [
          'Foyer avec salle de cinéma et bureau de la vie lycéenne',
          'CDI : un lieu pour lire, faire des recherches et s’informer sur son avenir',
          'Gymnase et service de restauration en self-service',
          'Maison des lycéens (MDL)',
          'Délégués formés, par exemple au tribunal de Lorient',
          'Sorties culturelles : théâtre, cinéma avec « Lycéens au cinéma », musées',
          'Infirmerie : accueil de tout élève qui la sollicite'
        ],
        sources: ['https://www.lpzola56.com/presentation-c7.html', 'https://www.lpzola56.com/cdi-c25.html', 'https://www.lpzola56.com/infirmerie-c26.html']
      },
      {
        id: 'labels', icone: 'award', titre: 'Labels et engagements',
        resume: 'Qualycée, E3D, Établissement bio engagé, loi Égalim.',
        points: [
          'Label Qualycée depuis 2013, renouvelé en 2022 : restauration collective, internat, ateliers des agents de la Région',
          'Label E3D : établissement en démarche de développement durable',
          'Label « Établissement bio engagé » (2024)',
          'Respect de la loi Égalim',
          'Gestion des déchets et des produits chimiques dans une démarche environnementale et de traçabilité'
        ],
        sources: ['https://www.lpzola56.com/qualycee-c42.html', 'https://www.lpzola56.com/e3d-engagement-environnemental-c43.html', 'https://www.lpzola56.com/engagement-environnemental-c43.html']
      },
      {
        id: 'orientation', icone: 'compass', titre: 'Orientation et accompagnement',
        resume: 'Psychologue de l’Éducation nationale, suivi des stages.',
        points: [
          'Chaque élève peut être suivi individuellement par un psychologue de l’Éducation nationale : rendez-vous auprès de la vie scolaire (02 97 85 17 27)',
          'Centre d’information et d’orientation (CIO) : 31 rue du Couëdic, 56100 Lorient, 02 97 21 02 95',
          'Accompagnement avant, pendant et après chaque période de formation en milieu professionnel (PFMP)',
          'Option insertion professionnelle en Terminale Bac Pro : 2 semaines de stage supplémentaires'
        ],
        sources: ['https://www.lpzola56.com/psyen-conseillers-orientation-c28.html', 'https://www.lpzola56.com/pfmp-les-stages-entreprises-c61.html', 'https://www.lpzola56.com/pfmp-les-calendriers-c35.html']
      },
      {
        id: 'inscription', icone: 'pen', titre: 'S’inscrire',
        resume: 'Après la 3e : affectation. Après le bac : Parcoursup.',
        points: [
          'CAP et Bac Pro : l’affectation se fait par le Téléservice Affectation (TSA)',
          'Partenariats Armée de Terre et Marine nationale : vœu 1 au lycée Émile Zola et dossier auprès du CIRFA de Lorient',
          'BTS : candidature sur Parcoursup',
          'Entrée en 2de professionnelle après la 3e : aide au premier équipement professionnel de la Région Bretagne',
          'Retour des dossiers d’inscription : 02 97 85 17 17'
        ],
        sources: ['https://www.lpzola56.com/inscrire-c6.html', 'https://www.lpzola56.com/inscriptions-post-bac-parcours-sup-c48.html']
      },
      {
        id: 'acces', icone: 'pin', titre: 'Venir au lycée',
        resume: '30 rue Émile Zola à Hennebont : train, bus, transports scolaires.',
        points: [
          '30 rue Émile Zola, 56700 Hennebont',
          'Gare SNCF d’Hennebont',
          'Réseau de bus CTRL (agglomération de Lorient)',
          'Transports scolaires régionaux BreizhGo'
        ],
        sources: ['https://www.lpzola56.com/contact.php', 'https://www.lpzola56.com/transports-scolaires-c45.html']
      },
      {
        id: 'contact', icone: 'phone', titre: 'Contact',
        resume: 'Téléphone : 02 97 85 17 17. Vie scolaire, courriel et adresse.',
        points: [
          'Lycée professionnel Émile Zola, 30 rue Émile Zola, 56700 Hennebont',
          'Téléphone : 02 97 85 17 17',
          'Vie scolaire : 02 97 85 17 27',
          'Courriel : ce.0560070x@ac-rennes.fr'
        ],
        sources: ['https://www.lpzola56.com/contact.php']
      }
    ],
    /* Photo d’accueil facultative : une vraie photo du lycée (paysage, environ
       1920×800), par exemple 'images/accueil.jpg'. Laissée vide : illustrations. */
    photoAccueil: '',
    /* Galerie facultative : ajouter des photos réelles du lycée, par exemple
       { image: 'images/galerie/atelier.webp', legende: 'L’atelier de maintenance' }.
       Laissée vide, elle n’est pas affichée. */
    galerie: [],
    lienOfficiel: 'https://www.lpzola56.com/',
    sources: ['https://www.lpzola56.com/presentation-c7.html', 'https://www.lpzola56.com/']
  },

  /* ------------------------------------------------------------------------
     PARCOURS (schéma). Colonnes : depart | seconde | bac | apres | emploi.
     Lignes : domaines (arts-graphiques, industrie, numerique, transport).
     type : depart | ici (formation du lycée) | externe | fin
     Liens : « suite » = continuité au lycée ; « possible » = sur candidature.
     ------------------------------------------------------------------------ */
  parcours: {
    intro: 'De la 3e jusqu’après le bac : touchez une étape pour voir les conditions d’accès.',
    avertissement: 'Chaque passage dépend de l’affectation, du dossier et des places disponibles : aucun parcours n’est automatique.',
    etapes: [
      { id: 'p-college', colonne: 'depart', ligne: 'haut', type: 'depart', titre: '3e au collège', meta: 'Dans votre collège',
        texte: 'Après la 3e, l’élève formule des vœux d’affectation. Les CAP et Bac Pro du lycée sont accessibles par cette procédure.' },
      { id: 'p-3pm', colonne: 'depart', ligne: 'bas', type: 'ici', formation: '3pm', titre: '3e Prépa-Métiers', meta: 'Au lycée Émile Zola',
        texte: 'Une 3e pour élèves volontaires, accueillie au lycée, pour construire son projet d’orientation.' },

      { id: 'p-cap', colonne: 'seconde', ligne: 'arts-graphiques', type: 'ici', formation: 'cap', titre: 'CAP Sérigraphie', meta: '2 ans',
        texte: 'CAP en 2 ans, après la 3e, par la procédure d’affectation.' },
      { id: 'p-2mes', colonne: 'seconde', ligne: 'arts-graphiques', type: 'ici', formation: 'mes', titre: '2de MES', meta: 'Enseigne et signalétique',
        texte: 'Entrée directe en 2de Bac Pro MES après la 3e, par la procédure d’affectation.' },
      { id: 'p-2pmia', colonne: 'seconde', ligne: 'industrie', type: 'ici', formation: 'mspc', titre: '2de famille PMIA', meta: 'Pilotage et maintenance',
        texte: 'Seconde professionnelle de la famille des métiers du pilotage et de la maintenance d’installations automatisées. Elle mène au Bac Pro MSPC.' },
      { id: 'p-2tne', colonne: 'seconde', ligne: 'numerique', type: 'ici', formation: 'ciel', titre: '2de famille TNE', meta: 'Numérique et énergie',
        texte: 'Seconde professionnelle de la famille des métiers des transitions numérique et énergétique. Elle mène au Bac Pro CIEL.' },
      { id: 'p-2gatl', colonne: 'seconde', ligne: 'transport', type: 'ici', formation: 'otm', titre: '2de famille GATL', meta: 'Gestion, transport, logistique',
        texte: 'Seconde professionnelle de la famille gestion administrative, transport et logistique. Les élèves découvrent les options avant de se spécialiser en Première.' },

      { id: 'p-mes', colonne: 'bac', ligne: 'arts-graphiques', type: 'ici', formation: 'mes', titre: 'Bac Pro MES', meta: '1re et Terminale',
        texte: 'Première et Terminale Bac Pro Métiers de l’enseigne et de la signalétique.' },
      { id: 'p-mspc', colonne: 'bac', ligne: 'industrie', type: 'ici', formation: 'mspc', titre: 'Bac Pro MSPC', meta: '1re et Terminale',
        partenariat: { formation: 'armee', label: 'Armée de Terre' },
        texte: 'Première et Terminale Bac Pro Maintenance des systèmes de production connectés. Partenariat Armée de Terre possible : vœu 1 au lycée et dossier auprès du CIRFA de Lorient.' },
      { id: 'p-ciel', colonne: 'bac', ligne: 'numerique', type: 'ici', formation: 'ciel', titre: 'Bac Pro CIEL', meta: '1re et Terminale',
        partenariat: { formation: 'marine', label: 'Marine nationale' },
        texte: 'Première et Terminale Bac Pro Cybersécurité, informatique et réseaux, électronique. Partenariat Marine nationale possible : vœu 1 au lycée et dossier auprès du CIRFA de Lorient.' },
      { id: 'p-otm', colonne: 'bac', ligne: 'transport', type: 'ici', formation: 'otm', titre: 'Bac Pro OTM', meta: '1re et Terminale',
        texte: 'Première et Terminale Bac Pro Organisation de transport de marchandises.' },

      { id: 'p-bts', colonne: 'apres', ligne: 'industrie', type: 'ici', formation: 'bts', titre: 'BTS MS option D', meta: 'Ascenseurs et élévateurs',
        texte: 'BTS proposé au lycée, accessible après un bac, en priorité les bacs professionnels industriels (MSPC, CIEL…). Candidature sur Parcoursup.' },

      { id: 'p-ext-ag', colonne: 'apres', ligne: 'arts-graphiques', type: 'externe', titre: 'BTS et écoles d’arts appliqués', meta: 'Hors du lycée',
        texte: 'Après le Bac Pro MES : BTS Design graphique, BTS Communication et industries graphiques, formations d’arts appliqués… Admission sur candidature.' },
      { id: 'p-ext-ind', colonne: 'apres', ligne: 'industrie', type: 'externe', titre: 'Autres BTS et MC industriels', meta: 'Hors du lycée',
        texte: 'Après le Bac Pro MSPC : BTS Maintenance des systèmes option A, BTS Conception et réalisation de systèmes automatiques, BTS engins de travaux publics, mentions complémentaires… Admission sur candidature.' },
      { id: 'p-ext-num', colonne: 'apres', ligne: 'numerique', type: 'externe', titre: 'BTS CIEL, SIO, MC Cybersécurité…', meta: 'Hors du lycée',
        texte: 'Après le Bac Pro CIEL : BTS CIEL, BTS SIO, BTS Systèmes photoniques, MC Cybersécurité, MC Mécatronique navale… Admission sur candidature.' },
      { id: 'p-ext-tra', colonne: 'apres', ligne: 'transport', type: 'externe', titre: 'BTS GTLA, BUT GLT…', meta: 'Hors du lycée',
        texte: 'Après le Bac Pro OTM : BTS Gestion des transports et logistique associée (scolaire ou apprentissage), BUT Gestion logistique et transport, autres BTS du tertiaire… Admission sur candidature.' },

      { id: 'p-emploi', colonne: 'emploi', ligne: 'tout', type: 'fin', titre: 'Vie active', meta: 'Emploi ou engagement',
        texte: 'Le CAP, le Bac Pro et le BTS permettent aussi d’entrer dans la vie active. En Terminale Bac Pro, l’option insertion professionnelle ajoute 2 semaines de stage. Pour les partenariats Armée de Terre et Marine nationale, un engagement est possible sous conditions de recrutement.' }
    ],
    liens: [
      { de: 'p-college', vers: 'AFFECTATION' }, { de: 'p-3pm', vers: 'AFFECTATION' },
      { de: 'AFFECTATION', vers: 'p-cap' }, { de: 'AFFECTATION', vers: 'p-2mes' }, { de: 'AFFECTATION', vers: 'p-2pmia' },
      { de: 'AFFECTATION', vers: 'p-2tne' }, { de: 'AFFECTATION', vers: 'p-2gatl' },
      { de: 'p-2mes', vers: 'p-mes', type: 'suite' },
      { de: 'p-2pmia', vers: 'p-mspc', type: 'suite' },
      { de: 'p-2tne', vers: 'p-ciel', type: 'suite' },
      { de: 'p-2gatl', vers: 'p-otm', type: 'suite' },
      { de: 'p-cap', vers: 'p-mes', type: 'possible' },
      { de: 'p-mspc', vers: 'p-bts', type: 'possible' },
      { de: 'p-ciel', vers: 'p-bts', type: 'possible' },
      { de: 'p-mes', vers: 'p-ext-ag', type: 'possible' },
      { de: 'p-mspc', vers: 'p-ext-ind', type: 'possible' },
      { de: 'p-ciel', vers: 'p-ext-num', type: 'possible' },
      { de: 'p-otm', vers: 'p-ext-tra', type: 'possible' }
    ],
    affectation: {
      titre: 'Affectation après la 3e',
      texte: 'L’affectation dans les lycées professionnels publics, en CAP et en Bac Pro, se fait par le Téléservice Affectation (TSA), selon les vœux de l’élève et les places disponibles.'
    }
  },

  /* ------------------------------------------------------------------------
     QUIZ « Quelle formation pour moi ? »
     Chaque réponse donne des points aux formations (poids). Aucune donnée
     n’est enregistrée ni transmise.
     ------------------------------------------------------------------------ */
  quiz: {
    intro: 'Cinq questions pour obtenir des pistes. Aucune donnée personnelle n’est demandée ni enregistrée.',
    avertissement: 'Ces résultats sont des suggestions pour ouvrir la discussion, pas une décision d’orientation. Parlez-en avec les enseignants et les élèves présents, ou avec le psychologue de l’Éducation nationale.',
    questions: [
      {
        id: 'interet',
        titre: 'Qu’est-ce qui vous attire le plus ?',
        aide: 'Choisissez la réponse la plus proche de vous.',
        choix: [
          { id: 'creer', icone: 'brush', label: 'Créer des visuels', detail: 'Imprimer, fabriquer des enseignes, travailler les couleurs', poids: { cap: 3, mes: 3 }, raison: 'Vous aimez créer des visuels' },
          { id: 'machines', icone: 'gear', label: 'Comprendre les machines', detail: 'Dépanner, régler, réparer des équipements', poids: { mspc: 3, armee: 3, bts: 2 }, raison: 'Vous aimez comprendre les machines' },
          { id: 'numerique', icone: 'chip', label: 'Le numérique', detail: 'Informatique, réseaux, électronique, cybersécurité', poids: { ciel: 3, marine: 3, bts: 1 }, raison: 'Le numérique vous attire' },
          { id: 'organiser', icone: 'route', label: 'Organiser et gérer', detail: 'Planifier, coordonner, suivre des opérations', poids: { otm: 3 }, raison: 'Vous aimez organiser' },
          { id: 'decouvrir', icone: 'compass', label: 'Je veux d’abord découvrir', detail: 'Explorer plusieurs métiers avant de choisir', poids: { '3pm': 3 }, raison: 'Vous souhaitez découvrir avant de choisir' }
        ]
      },
      {
        id: 'lieu',
        titre: 'Dans quel cadre vous voyez-vous travailler ?',
        aide: 'Imaginez une journée de travail type.',
        choix: [
          { id: 'atelier', icone: 'brush', label: 'Dans un atelier de création', detail: 'Fabriquer, imprimer, assembler', poids: { cap: 2, mes: 2 }, raison: 'Le travail en atelier vous plaît' },
          { id: 'chantier', icone: 'pin', label: 'En intervention, sur le terrain', detail: 'Chantiers, sites clients, déplacements', poids: { mes: 1, bts: 2, mspc: 1 }, raison: 'Vous aimez le terrain' },
          { id: 'usine', icone: 'gear', label: 'Au cœur de la production', detail: 'Usines, lignes automatisées', poids: { mspc: 2, armee: 2 }, raison: 'L’industrie vous parle' },
          { id: 'reseaux', icone: 'chip', label: 'Avec des équipements numériques', detail: 'Réseaux, systèmes, objets connectés', poids: { ciel: 2, marine: 2 }, raison: 'Les équipements numériques vous intéressent' },
          { id: 'bureau', icone: 'briefcase', label: 'Dans un bureau, en lien avec d’autres', detail: 'Clients, transporteurs, fournisseurs', poids: { otm: 2 }, raison: 'Vous aimez coordonner avec d’autres' }
        ]
      },
      {
        id: 'defense',
        titre: 'Les métiers de la Défense vous intéressent-ils ?',
        aide: 'Le lycée propose des partenariats avec l’Armée de Terre et la Marine nationale.',
        choix: [
          { id: 'oui', icone: 'shield', label: 'Oui, j’aimerais les découvrir', detail: 'Armée de Terre ou Marine nationale', poids: { armee: 3, marine: 3 }, raison: 'Les métiers de la Défense vous intéressent' },
          { id: 'peutetre', icone: 'help', label: 'Peut-être', detail: 'Je veux en savoir plus', poids: { armee: 1, marine: 1 }, raison: 'Vous êtes curieux des métiers de la Défense' },
          { id: 'non', icone: 'close', label: 'Non, pas pour le moment', detail: 'Je préfère une formation sans partenariat', poids: { armee: -2, marine: -2 }, raison: '' }
        ]
      },
      {
        id: 'qualites',
        titre: 'Quelles qualités vous ressemblent le plus ?',
        aide: 'Elles sont tirées des profils décrits par le lycée.',
        choix: [
          { id: 'minutieux', icone: 'eye', label: 'Soigneux, minutieux', detail: 'Avec une bonne vision des couleurs', poids: { cap: 2, mes: 1 }, raison: 'Vous êtes minutieux' },
          { id: 'creatif', icone: 'sparkle', label: 'Créatif, débrouillard', detail: 'Avec le sens de l’esthétique', poids: { mes: 2, cap: 1 }, raison: 'Vous êtes créatif' },
          { id: 'bricoleur', icone: 'wrench', label: 'Curieux, bricoleur, organisé', detail: 'Et responsable', poids: { mspc: 2, armee: 2, bts: 1 }, raison: 'Vous êtes bricoleur' },
          { id: 'methodique', icone: 'target', label: 'Méthodique, rigoureux', detail: 'Concentré et appliqué', poids: { ciel: 2, marine: 2, bts: 1 }, raison: 'Vous êtes méthodique' },
          { id: 'reactif', icone: 'users', label: 'Réactif, dynamique', detail: 'À l’aise avec les chiffres et les autres', poids: { otm: 2 }, raison: 'Vous êtes réactif et à l’aise avec les autres' }
        ]
      },
      {
        id: 'etape',
        titre: 'Où en êtes-vous dans votre parcours ?',
        aide: 'Cela permet de proposer des formations accessibles maintenant.',
        choix: [
          { id: '4e', icone: 'book', label: 'En 4e', detail: 'Je prépare mon entrée en 3e', niveau: '4e' },
          { id: '3e', icone: 'school', label: 'En 3e', detail: 'Je choisis ma formation après la 3e', niveau: '3e' },
          { id: 'bac', icone: 'award', label: 'Au lycée ou après le bac', detail: 'Je vise une formation post-bac', niveau: 'bac' },
          { id: 'nsp', icone: 'help', label: 'Je préfère ne pas répondre', detail: 'Toutes les formations seront proposées', niveau: null }
        ]
      }
    ],
    /* Formations accessibles selon l’étape choisie à la dernière question */
    accessibles: {
      '4e': ['3pm'],
      '3e': ['cap', 'mes', 'mspc', 'armee', 'ciel', 'marine', 'otm'],
      'bac': ['bts']
    }
  }
};
