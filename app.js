/* ==========================================================================
   BORNE PORTES OUVERTES — LYCÉE PROFESSIONNEL ÉMILE ZOLA
   Application (interface). Les contenus sont dans data/contenus.js.
   Aucune requête réseau, aucune redirection : les liens officiels sont
   affichés sous forme de QR codes à scanner avec un téléphone.
   ========================================================================== */
(function () {
  'use strict';

  var D = document;
  var B = window.BORNE;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }

  if (!B || !B.formations || !B.formations.length) {
    D.body.innerHTML = '<p class="fatal">Les contenus de la borne sont introuvables. Vérifiez la présence du fichier data/contenus.js.</p>';
    return;
  }

  /* ========================================================================
     Utilitaires
     ======================================================================== */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  /* Typographie française : espace fine insécable avant : ; ! ? et dans « » */
  function typo(s) { return String(s == null ? '' : s).replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« '); }
  function t(s) { return esc(typo(s)); }
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[’'`]/g, ' ').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function ico(name, cls) { return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function plural(n, a, b) { return n > 1 ? b : a; }
  function shortUrl(u) { return String(u || '').replace(/^https?:\/\//, '').replace(/\/$/, ''); }
  function rem() { return parseFloat(getComputedStyle(D.documentElement).fontSize) || 16; }
  function isPortrait() { return innerHeight > innerWidth * 1.02; }
  function qrSVG(url, label) {
    try { return window.QR ? QR.svg(url, { fg: '#07111F', bg: '#FFFFFF', border: 2, label: label || 'QR code' }) : ''; }
    catch (e) { return ''; }
  }

  /* ========================================================================
     Préparation des données
     ======================================================================== */
  var DOM = {};
  (B.domaines || []).forEach(function (d) { DOM[d.id] = d; });
  var F = B.formations;
  var FM = {};
  F.forEach(function (f, i) { f._i = i; FM[f.id] = f; });

  var HERITABLES = ['profil', 'competences', 'activites', 'poursuites', 'debouches', 'admission', 'chiffresCles'];
  F.forEach(function (f) {
    f._herite = {};
    f.domaines = f.domaines || [];
    if (f.herite && FM[f.herite]) {
      var p = FM[f.herite];
      HERITABLES.forEach(function (k) {
        if (f[k] === undefined && p[k] !== undefined) { f[k] = p[k]; f._herite[k] = true; }
      });
    }
    var lastDom = f.domaines.length ? DOM[f.domaines[f.domaines.length - 1]] : null;
    f._color = f.couleur || (lastDom ? lastDom.couleur : '#A9B9CB');
    var deb = f.debouches && f.debouches.liste ? f.debouches.liste.join(' ') : '';
    f._idx = {
      titre: norm([f.titre, f.sousTitre].join(' ')),
      cat: norm([f.categorie, f.niveau, f.badge, f.partenariat || '', f.domaines.map(function (d) { return DOM[d] ? DOM[d].label : ''; }).join(' ')].join(' ')),
      reste: norm([f.intitule, f.accroche, f.motsCles, deb].join(' '))
    };
  });

  /* ========================================================================
     État
     ======================================================================== */
  var S = { view: 'formations', ficheId: null, ficheFrom: 'formations', q: '', niveau: 'all', domaine: 'all' };
  var Q = { step: -1, ans: {} };

  function isFiltered() { return !!(S.q.trim() || S.niveau !== 'all' || S.domaine !== 'all'); }

  function filtered() {
    var toks = norm(S.q).split(' ').filter(Boolean);
    var out = [];
    F.forEach(function (f) {
      if (S.niveau !== 'all' && f.niveau !== S.niveau) return;
      if (S.domaine !== 'all' && f.domaines.indexOf(S.domaine) < 0) return;
      var score = 0;
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i];
        var s = f._idx.titre.indexOf(k) >= 0 ? 3 : f._idx.cat.indexOf(k) >= 0 ? 2 : f._idx.reste.indexOf(k) >= 0 ? 1 : 0;
        if (!s) return;
        score += s;
      }
      out.push({ f: f, s: score });
    });
    if (toks.length) out.sort(function (a, b) { return b.s - a.s || a.f._i - b.f._i; });
    return out.map(function (o) { return o.f; });
  }

  /* ========================================================================
     Navigation entre les vues
     ======================================================================== */
  function setView(v) {
    closeKb();
    closeDrawer(true);
    S.view = v;
    $$('.view').forEach(function (el) { el.classList.toggle('is-active', el.id === 'view-' + v); });
    var tabView = v === 'fiche' ? S.ficheFrom : v;
    $$('.tab').forEach(function (b) {
      var on = b.getAttribute('data-view') === tabView;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    moveIndicator();
    if (v === 'formations') requestAnimationFrame(layoutGrid);
    if (v === 'parcours') requestAnimationFrame(function () { drawParcours(); });
  }

  function moveIndicator() {
    var tab = $('.tab[aria-selected="true"]'), ind = $('#tab-indicator');
    if (!tab || !ind) return;
    var inset = Math.min(18, tab.offsetWidth * .12);
    ind.style.width = (tab.offsetWidth - inset * 2) + 'px';
    ind.style.transform = 'translateX(' + (tab.offsetLeft + inset) + 'px)';
  }

  function home() {
    closeKb();
    closeDrawer(true);
    S.q = ''; S.niveau = 'all'; S.domaine = 'all';
    syncSearch(); syncFilters();
    Q.step = -1; Q.ans = {}; renderQuiz();
    clearParcoursSelection();
    S.ficheId = null; S.ficheFrom = 'formations';
    setView('formations');
    renderGrid(true);
    $('#cards').scrollTop = 0;
    $('#view-lycee').scrollTop = 0;
    var hs = $('#home-scroll'); if (hs) hs.scrollTop = 0;
  }

  /* ========================================================================
     Filtres et recherche
     ======================================================================== */
  function renderFilters() {
    var nv = [{ id: 'all', label: 'Toutes' }].concat(B.niveaux || []);
    $('#f-niveau').innerHTML = nv.map(function (n) {
      return '<button class="seg" type="button" data-niveau="' + esc(n.id) + '" aria-pressed="' + (S.niveau === n.id) + '">' + esc(n.label) + '</button>';
    }).join('') + '<span class="seg-thumb" aria-hidden="true"></span>';
    var dm = [{ id: 'all', label: 'Tous', couleur: '#A9B9CB' }].concat(B.domaines || []);
    $('#f-domaine').innerHTML = dm.map(function (d) {
      return '<button class="chip" type="button" data-domaine="' + esc(d.id) + '" aria-pressed="' + (S.domaine === d.id) + '" style="--c:' + esc(d.couleur) + '">' +
        (d.id === 'all' ? '' : '<span class="dot"></span>') + esc(d.label) + '</button>';
    }).join('');
    placeThumb();
  }
  function syncFilters() {
    $$('#f-niveau .seg').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-niveau') === S.niveau ? 'true' : 'false'); });
    $$('#f-domaine .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-domaine') === S.domaine ? 'true' : 'false'); });
    placeThumb();
  }
  function placeThumb() {
    var on = $('#f-niveau .seg[aria-pressed="true"]'), th = $('#f-niveau .seg-thumb');
    if (!on || !th) return;
    th.style.width = on.offsetWidth + 'px';
    th.style.transform = 'translateX(' + on.offsetLeft + 'px)';
  }

  function syncSearch() {
    var box = $('#search');
    $('#search-text').textContent = S.q;
    box.classList.toggle('has-value', !!S.q);
  }
  function setQuery(q) {
    S.q = String(q).replace(/\s{2,}/g, ' ').slice(0, 48);
    syncSearch();
    renderGrid();
    if (KB.open) renderSuggestions();
  }

  /* ========================================================================
     Grille des formations
     ======================================================================== */
  var lastKey = null;
  function renderGrid(force) {
    var list = filtered();
    var key = list.map(function (f) { return f.id; }).join(',');
    var cards = $('#cards'), empty = $('#empty');
    var n = list.length;
    $('#result-count').innerHTML = n
      ? '<b>' + n + '</b> ' + plural(n, 'formation', 'formations') + (isFiltered() ? ' ' + plural(n, 'trouvée', 'trouvées') : '')
      : 'Aucun résultat';
    $('#reset-filters').hidden = !isFiltered();
    if (!n) {
      cards.innerHTML = ''; cards.hidden = true; empty.hidden = false; lastKey = '';
      return;
    }
    empty.hidden = true; cards.hidden = false;
    if (key !== lastKey || force) {
      lastKey = key;
      cards.innerHTML = list.map(cardHTML).join('');
      cards.scrollTop = 0;
    }
    layoutGrid();
  }

  function partnerIcon(f) { return f.partenariat && /marine/i.test(f.partenariat) ? 'anchor' : 'shield'; }

  function cardHTML(f, i) {
    return '<button class="card" type="button" data-fiche="' + esc(f.id) + '" style="--c:' + esc(f._color) + ';--i:' + i + '" aria-label="' + esc(f.titre + (f.sousTitre ? ', ' + f.sousTitre : '') + '. ' + f.accroche + ' Découvrir la formation.') + '">' +
      '<span class="card-media"><img src="' + esc(f.image) + '" alt="" width="960" height="640" decoding="async" style="object-position:' + esc(f.imagePosition || '50% 50%') + '">' +
        '<span class="card-badge">' + esc(f.badge) + '</span>' +
        (f.partenariat ? '<span class="card-partner" style="--c:#1E9E68">' + ico(partnerIcon(f)) + 'Partenariat</span>' : '') +
      '</span>' +
      '<span class="card-body">' +
        '<span class="card-cat"><span class="dot"></span>' + esc(f.categorie) + '<span class="card-dur">' + ico('clock') + esc(f.duree) + '</span></span>' +
        '<span class="card-title">' + t(f.titre) + '</span>' +
        (f.sousTitre ? '<span class="card-sub">' + t(f.sousTitre) + '</span>' : '') +
        '<span class="card-desc">' + t(f.accroche) + '</span>' +
        '<span class="card-cta"><span>Découvrir la formation</span><span class="card-go">' + ico('arrow-right') + '</span></span>' +
      '</span></button>';
  }

  /* Grille adaptative : remplit l’écran sans étirer les cartes */
  function layoutGrid() {
    var cards = $('#cards');
    if (!cards || cards.hidden) return;
    var n = cards.children.length;
    if (!n || !cards.clientHeight) return;
    var r = rem(), portrait = isPortrait(), narrow = innerWidth / r < 62;
    var cols, rows, variant, mode = 'fill';
    if (!portrait && !narrow) {
      if (n <= 3) { cols = n; rows = 1; variant = 'v'; mode = 'few'; }
      else if (n === 4) { cols = 2; rows = 2; variant = 'h'; }
      else if (n <= 6) { cols = 3; rows = 2; variant = 'v'; }
      else { cols = 3; rows = Math.ceil(n / 3); variant = 'h'; }
    } else {
      if (n <= 2) { cols = n; rows = 1; variant = 'v'; mode = 'few'; }
      else if (n <= 4) { cols = 2; rows = 2; variant = 'v'; }
      else { cols = 2; rows = Math.ceil(n / 2); variant = 'h'; }
    }
    var gap = parseFloat(getComputedStyle(cards).rowGap) || r * 1.25;
    var h = cards.clientHeight - 4;
    var cardH = (h - (rows - 1) * gap) / rows;
    if (mode === 'few') cardH = Math.min(h, 37 * r);
    /* Si la place manque, on passe en défilement plutôt que d’écraser les cartes */
    var minH = (variant === 'v' ? 19 : 11) * r;
    if (cardH < minH && variant === 'v' && mode !== 'few') { variant = 'h'; minH = 11 * r; cols = portrait || narrow ? 2 : 3; rows = Math.ceil(n / cols); cardH = (h - (rows - 1) * gap) / rows; }
    if (cardH < minH && mode !== 'few') {
      rows = Math.max(1, Math.floor((h + gap) / (minH + gap)));
      cardH = (h - (rows - 1) * gap) / rows;
    }
    var dens;
    if (variant === 'h') dens = cardH < 10.6 * r ? 'tight' : cardH < 11.6 * r ? 'compact' : cardH > 17.5 * r ? 'roomy' : 'normal';
    else dens = cardH < 26 * r ? 'compact' : 'normal';
    cards.setAttribute('data-variant', variant);
    cards.setAttribute('data-mode', mode);
    cards.setAttribute('data-density', dens);
    cards.style.setProperty('--cols', cols);
    cards.style.setProperty('--rows', rows);
    fitCards(cards);
  }

  /* Chaque carte masque d’abord le sous-titre, puis raccourcit la description,
     uniquement si son contenu ne tient pas dans la hauteur disponible. */
  function fitCards(cards) {
    $$('.card', cards).forEach(function (c) { c.classList.remove('is-fit1', 'is-fit2', 'is-fit3'); });
    $$('.card', cards).forEach(function (c) {
      var body = $('.card-body', c);
      for (var lvl = 1; lvl <= 3 && body.scrollHeight > body.clientHeight + 1; lvl++) {
        c.classList.remove('is-fit' + (lvl - 1));
        c.classList.add('is-fit' + lvl);
      }
    });
  }

  /* ========================================================================
     Fiche formation
     ======================================================================== */
  var spy = null;

  function openFiche(id, from) {
    var f = FM[id];
    if (!f) return;
    S.ficheId = id;
    if (from) S.ficheFrom = from;
    else if (S.view !== 'fiche') S.ficheFrom = S.view;
    renderFiche(f);
    setView('fiche');
    var sc = $('#fiche-scroll');
    if (sc) { sc.style.scrollBehavior = 'auto'; sc.scrollTop = 0; sc.style.scrollBehavior = ''; }
  }

  function closeFiche() {
    if (spy) { spy.disconnect(); spy = null; }
    var back = S.ficheFrom || 'formations';
    S.ficheId = null;
    setView(back);
  }

  function backLabel() {
    return { parcours: 'Retour au parcours', quiz: 'Retour aux résultats', lycee: 'Retour au lycée' }[S.ficheFrom] || 'Retour aux formations';
  }

  function sectionsFor(f) {
    var s = [];
    if (f.presentation && f.presentation.length) s.push({ id: 'presentation', titre: 'Présentation', ico: 'info', html: secPresentation(f) });
    if (f.competences && f.competences.length) s.push({ id: 'competences', titre: 'Compétences', ico: 'target', html: secCompetences(f) });
    if (f.activites && f.activites.etapes && f.activites.etapes.length) s.push({ id: 'activites', titre: 'Activités professionnelles', ico: 'briefcase', html: secActivites(f) });
    if (f.poursuites && f.poursuites.length) s.push({ id: 'poursuites', titre: 'Poursuites d’études', ico: 'school', html: secPoursuites(f) });
    if (f.debouches && ((f.debouches.liste && f.debouches.liste.length) || f.debouches.texte)) s.push({ id: 'debouches', titre: 'Débouchés', ico: 'flag', html: secDebouches(f) });
    s.push({ id: 'infos', titre: 'Informations complémentaires', ico: 'qr', html: secInfos(f) });
    return s;
  }

  function inheritNote(f, key) {
    if (!f._herite[key] || !FM[f.herite]) return '';
    return '<p class="inherit-note">' + ico('info') + 'Identique au ' + t(FM[f.herite].titre) + '.</p>';
  }

  function secPresentation(f) {
    var h = '<div class="prose">' + f.presentation.map(function (p) { return '<p>' + t(p) + '</p>'; }).join('') + '</div>';
    var pr = f.profil;
    if (pr) {
      if (pr.liste && pr.liste.length) {
        h += '<div class="profile profile--one"><div class="panel"><p class="panel-title">' + ico('check') + t(pr.titre || 'Le profil') + '</p>' +
          '<ul class="checklist">' + pr.liste.map(function (x) { return '<li>' + ico('check') + '<span>' + t(x) + '</span></li>'; }).join('') + '</ul></div></div>';
      } else {
        var blocks = [];
        if (pr.aime) blocks.push('<div class="panel"><p class="panel-title">' + ico('heart') + 'Ce que j’aime</p><p class="quote">' + t(pr.aime) + '</p></div>');
        if (pr.qualites && pr.qualites.length) blocks.push('<div class="panel"><p class="panel-title">' + ico('sparkle') + 'Ce que je suis</p><div class="pills">' + pr.qualites.map(function (q) { return '<span class="pill">' + t(q) + '</span>'; }).join('') + '</div></div>');
        if (blocks.length) h += '<div class="profile' + (blocks.length === 1 ? ' profile--one' : '') + '">' + blocks.join('') + '</div>';
      }
      h += inheritNote(f, 'profil');
    }
    return h;
  }

  function secCompetences(f) {
    return (f.competencesIntro ? '<p class="fsec-lead">' + t(f.competencesIntro) + '</p>' : '') +
      '<ul class="checklist">' + f.competences.map(function (c) { return '<li>' + ico('check') + '<span>' + t(c) + '</span></li>'; }).join('') + '</ul>' +
      (f.competencesIntro ? '' : inheritNote(f, 'competences'));
  }

  function secActivites(f) {
    var a = f.activites;
    return (a.intro ? '<p class="fsec-lead">' + t(a.intro) + '</p>' : '') +
      '<ol class="timeline">' + a.etapes.map(function (e, i) {
        return '<li><span class="tl-num">' + (i + 1) + '</span><p class="tl-title">' + t(e.titre) + '</p><p class="tl-text">' + t(e.texte) + '</p></li>';
      }).join('') + '</ol>' +
      (a.plus && a.plus.length ? '<ul class="plus-list">' + a.plus.map(function (p) { return '<li>' + ico('sparkle') + '<span>' + t(p) + '</span></li>'; }).join('') + '</ul>' : '');
  }

  function secPoursuites(f) {
    return (f.poursuitesIntro ? '<p class="fsec-lead">' + t(f.poursuitesIntro) + '</p>' : '') +
      '<ul class="paths">' + f.poursuites.map(function (p) {
        var cls = 'path' + (p.ici ? ' is-here' : '') + (p.important ? ' is-important' : '');
        var side = '';
        if (p.ici) side += '<span class="tag tag--here">Au lycée</span>';
        if (p.lien && FM[p.lien] && p.lien !== f.id) side += '<button class="btn btn-sm" type="button" data-fiche="' + esc(p.lien) + '" aria-label="Voir la fiche ' + esc(FM[p.lien].titre) + '">Voir la fiche' + ico('arrow-right') + '</button>';
        return '<li class="' + cls + '">' + ico(p.important ? 'award' : p.ici ? 'building' : 'school') + '<span class="path-text">' + t(p.texte) + '</span>' + (side ? '<span class="path-side">' + side + '</span>' : '') + '</li>';
      }).join('') + '</ul>' + inheritNote(f, 'poursuites');
  }

  function secDebouches(f) {
    var d = f.debouches;
    return (d.texte ? '<p class="fsec-lead">' + t(d.texte) + '</p>' : '') +
      (d.liste && d.liste.length ? '<div class="jobs">' + d.liste.map(function (j) { return '<div class="job"><span class="job-ico">' + ico('briefcase') + '</span><span>' + t(j) + '</span></div>'; }).join('') + '</div>' : '') +
      inheritNote(f, 'debouches');
  }

  function secInfos(f) {
    var h = '<div class="infos-grid">';
    h += '<div class="panel"><p class="panel-title">' + ico('door') + 'Conditions d’accès</p><p class="quote" style="font-weight:400;font-size:1.06rem;color:var(--text-2)">' + t(f.admission || 'Renseignements auprès du lycée.') + '</p>';
    if (f.partenariat) h += '<p class="inherit-note">' + ico(partnerIcon(f)) + 'Partenariat ' + t(f.partenariat) + ' : même diplôme et mêmes cours que la formation de référence.</p>';
    h += '</div>';
    if (f.lienOfficiel) {
      h += '<div class="qr-card"><div class="qr-box">' + qrSVG(f.lienOfficiel, 'QR code vers la page officielle de la formation') + '</div><div>' +
        '<p class="panel-title">' + ico('phone-scan') + 'Page officielle</p>' +
        '<p class="qr-lead">Scannez ce QR code avec votre téléphone pour retrouver cette formation sur le site du lycée.</p>' +
        '<p class="qr-url">' + esc(shortUrl(f.lienOfficiel)) + '</p>' +
        '<p class="qr-note">' + ico('info') + 'La borne n’ouvre aucune page web.</p></div></div>';
    }
    h += '</div>';
    h += '<p class="source-note">Informations issues du site officiel du lycée (' + esc(shortUrl(B.meta.siteOfficiel)) + '), mises à jour le ' + esc(B.meta.miseAJour) + '.</p>';
    return h;
  }

  function renderFiche(f) {
    var V = $('#view-fiche');
    var idx = F.indexOf(f), prev = F[(idx - 1 + F.length) % F.length], next = F[(idx + 1) % F.length];
    var secs = sectionsFor(f);
    var facts = (f.chiffresCles || []).map(function (c) {
      return '<div class="fact"><span class="fact-ico">' + ico(c.icone || 'info') + '</span><span><span class="fact-label">' + t(c.label) + '</span><span class="fact-value">' + t(c.valeur) + '</span></span></div>';
    }).join('');
    var tags = '<span class="tag tag--badge">' + esc(f.badge) + '</span>' +
      f.domaines.map(function (d) { return DOM[d] ? '<span class="tag tag--cat" style="--c:' + esc(DOM[d].couleur) + '"><span class="dot"></span>' + esc(DOM[d].label) + '</span>' : ''; }).join('') +
      (!f.domaines.length ? '<span class="tag tag--cat" style="--c:' + esc(f._color) + '"><span class="dot"></span>' + esc(f.categorie) + '</span>' : '') +
      '<span class="tag">' + ico('clock') + esc(f.duree) + '</span>';
    var related = (f.liees || []).filter(function (id) { return FM[id] && id !== f.id; }).slice(0, 3).map(function (id) {
      var r = FM[id];
      return '<button class="mini" type="button" data-fiche="' + esc(r.id) + '" style="--c:' + esc(r._color) + '"><img src="' + esc(r.image) + '" alt="" width="960" height="640" decoding="async"><span class="mini-text"><span class="mini-cat">' + esc(r.badge + ' · ' + r.categorie) + '</span><span class="mini-title">' + t(r.titre) + '</span></span></button>';
    }).join('');

    V.innerHTML =
      '<div class="fiche" id="fiche-scroll">' +
        '<div class="fiche-bar" id="fiche-bar">' +
          '<button class="btn btn-ghost" type="button" data-action="fiche-back">' + ico('arrow-left') + '<span>' + esc(backLabel()) + '</span></button>' +
          '<span class="fiche-bar-title">' + t(f.titre) + '</span>' +
          '<span class="fiche-bar-nav">' +
            '<button class="icon-btn" type="button" data-fiche="' + esc(prev.id) + '" aria-label="Formation précédente : ' + esc(prev.titre) + '">' + ico('chevron-left') + '</button>' +
            '<span class="fiche-pos">' + (idx + 1) + ' / ' + F.length + '</span>' +
            '<button class="icon-btn" type="button" data-fiche="' + esc(next.id) + '" aria-label="Formation suivante : ' + esc(next.titre) + '">' + ico('chevron-right') + '</button>' +
          '</span>' +
        '</div>' +
        '<header class="fiche-head" style="--c:' + esc(f._color) + '">' +
          '<div class="fiche-head-text">' +
            '<div class="fiche-tags">' + tags + '</div>' +
            '<h1 class="fiche-title" id="fiche-title">' + t(f.titre) + '</h1>' +
            '<p class="fiche-intitule">' + t(f.intitule || f.sousTitre || '') + '</p>' +
            '<p class="fiche-accroche">' + t(f.accroche) + '</p>' +
            (facts ? '<div class="facts">' + facts + '</div>' : '') +
          '</div>' +
          '<div class="fiche-media"><img src="' + esc(f.image) + '" alt="" width="960" height="640" decoding="async">' +
            (f.partenariat ? '<span class="tag tag--cat" style="--c:#1E9E68">' + ico(partnerIcon(f)) + esc('Partenariat ' + f.partenariat) + '</span>' : '') +
          '</div>' +
        '</header>' +
        '<div class="fiche-body">' +
          '<nav class="fiche-nav" aria-label="Sections de la fiche"><p class="fnav-label">Sur cette page</p>' +
            secs.map(function (s, i) { return '<button class="fnav-item' + (i === 0 ? ' is-active' : '') + '" type="button" data-goto="' + s.id + '">' + ico(s.ico) + '<span>' + esc(s.titre) + '</span></button>'; }).join('') +
            (f.lienOfficiel ? '<button class="fnav-site" type="button" data-goto="infos">' + ico('qr') + '<span>Page officielle : QR code à scanner</span></button>' : '') +
          '</nav>' +
          '<div class="fiche-sections">' +
            secs.map(function (s, i) {
              return '<section class="fsec" id="sec-' + s.id + '" aria-labelledby="sec-' + s.id + '-t"><h2 class="fsec-title" id="sec-' + s.id + '-t"><span class="fsec-num">' + pad(i + 1) + '</span>' + esc(s.titre) + '</h2>' + s.html + '</section>';
            }).join('') +
            (related ? '<section class="fsec related"><h2 class="fsec-title">Formations liées</h2><div class="related-grid">' + related + '</div></section>' : '') +
            '<div class="prevnext">' +
              '<button class="pn" type="button" data-fiche="' + esc(prev.id) + '">' + ico('arrow-left') + '<span><span class="pn-label">Formation précédente</span><span class="pn-title">' + t(prev.titre) + '</span></span></button>' +
              '<button class="pn pn--next" type="button" data-fiche="' + esc(next.id) + '"><span><span class="pn-label">Formation suivante</span><span class="pn-title">' + t(next.titre) + '</span></span>' + ico('arrow-right') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var sc = $('#fiche-scroll'), bar = $('#fiche-bar');
    sc.addEventListener('scroll', function () { bar.classList.toggle('is-stuck', sc.scrollTop > 8); }, { passive: true });
    setupSpy(sc);
  }

  function setupSpy(root) {
    if (spy) spy.disconnect();
    if (!('IntersectionObserver' in window)) return;
    var items = $$('.fnav-item', root);
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id.replace('sec-', '');
        items.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-goto') === id); });
      });
    }, { root: root, rootMargin: '-28% 0px -62% 0px', threshold: 0 });
    $$('.fsec[id]', root).forEach(function (s) { spy.observe(s); });
  }

  function gotoSection(id) {
    var sec = D.getElementById('sec-' + id), sc = $('#fiche-scroll');
    if (!sec || !sc) return;
    $$('.fnav-item').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-goto') === id); });
    var bar = $('#fiche-bar'), nav = isPortrait() ? $('.fiche-nav') : null;
    var off = (bar ? bar.offsetHeight : 0) + (nav ? nav.offsetHeight : 0) + rem() * .8;
    sc.scrollTo({ top: sec.offsetTop - off, behavior: 'smooth' });
  }

  /* ========================================================================
     Parcours
     ======================================================================== */
  var LANES = ['arts-graphiques', 'industrie', 'numerique', 'transport'];
  var COLS = { depart: 1, seconde: 3, bac: 4, apres: 5 };
  var ET = {};
  (B.parcours && B.parcours.etapes || []).forEach(function (e) { ET[e.id] = e; });

  function nodeColor(e) {
    if (e.ligne && DOM[e.ligne]) return DOM[e.ligne].couleur;
    if (e.formation && FM[e.formation]) return FM[e.formation]._color;
    return '#8A86A0';
  }

  function pnodeHTML(e) {
    var tag = e.type === 'ici' && e.colonne !== 'depart' ? '<span class="pnode-tag">Au lycée</span>' : '';
    var h = '<div class="pnode-wrap"><button class="pnode pnode--' + esc(e.type) + '" type="button" id="' + esc(e.id) + '" data-pnode="' + esc(e.id) + '" style="--c:' + esc(nodeColor(e)) + '">' +
      (e.meta ? '<span class="pnode-meta">' + t(e.meta) + '</span>' : '') +
      '<span class="pnode-title">' + t(e.titre) + '</span>' + tag + '</button>';
    if (e.partenariat && FM[e.partenariat.formation]) {
      var pf = FM[e.partenariat.formation];
      h += '<button class="pchip" type="button" data-pnode="' + esc(e.id) + '" data-partner="' + esc(pf.id) + '">' + ico(partnerIcon(pf)) + '+ ' + esc(e.partenariat.label) + '</button>';
    }
    return h + '</div>';
  }

  function renderParcours() {
    var P = B.parcours, V = $('#view-parcours');
    if (!P) { V.innerHTML = ''; return; }
    var legend = '<div class="legend">' +
      LANES.map(function (l) { return DOM[l] ? '<span class="lg"><span class="dot" style="--c:' + esc(DOM[l].couleur) + '"></span>' + esc(DOM[l].label) + '</span>' : ''; }).join('') +
      '<span class="lg"><span class="lg-box"></span>Au lycée</span>' +
      '<span class="lg"><span class="lg-box lg-box--ext"></span>Hors du lycée</span>' +
      '<span class="lg"><span class="lg-line"></span>Suite au lycée</span>' +
      '<span class="lg"><span class="lg-line lg-line--dash"></span>Sur candidature</span>' +
      '</div>';
    var h = '<div class="p-head"><div><p class="eyebrow">Parcours de formation</p><h2 class="p-title">Du collège à l’après-bac : les chemins possibles</h2><p class="p-intro">' + t(P.intro) + '</p></div>' +
      '<div class="p-side"><div class="callout">' + ico('info') + '<span>' + t(P.avertissement) + '</span></div>' + legend + '</div></div>';
    h += '<div class="map" id="map">';
    h += '<div class="map-col" style="grid-column:1">Collège</div><div class="map-col" style="grid-column:3">Après la 3e</div><div class="map-col" style="grid-column:4">Bac Pro : 1re et Terminale</div><div class="map-col" style="grid-column:5">Après le bac</div>';
    LANES.forEach(function (l, i) { if (DOM[l]) h += '<div class="lane" style="grid-row:' + (i + 2) + ';--c:' + esc(DOM[l].couleur) + '" title="' + esc(DOM[l].label) + '"></div>'; });
    var dep = P.etapes.filter(function (e) { return e.colonne === 'depart'; });
    dep.forEach(function (e, i) {
      var rows = dep.length === 1 ? '2 / 6' : (i === 0 ? '2 / 4' : '4 / 6');
      h += '<div class="cell" style="grid-column:1;grid-row:' + rows + '">' + pnodeHTML(e) + '</div>';
    });
    h += '<div class="bus" style="grid-row:2 / 6"><button class="bus-btn" type="button" id="AFFECTATION" data-pnode="AFFECTATION">Affectation</button></div>';
    LANES.forEach(function (l, i) {
      ['seconde', 'bac', 'apres'].forEach(function (c) {
        var items = P.etapes.filter(function (e) { return e.colonne === c && e.ligne === l; });
        if (items.length) h += '<div class="cell" style="grid-column:' + COLS[c] + ';grid-row:' + (i + 2) + '">' + items.map(pnodeHTML).join('') + '</div>';
      });
    });
    h += '<svg class="map-svg" id="map-svg" aria-hidden="true"></svg></div>';
    var fin = P.etapes.filter(function (e) { return e.colonne === 'emploi'; })[0];
    if (fin) h += '<div class="p-foot"><button class="btn" type="button" data-pnode="' + esc(fin.id) + '">' + ico('briefcase') + '<span>Et l’entrée dans la vie active&#8239;?</span></button></div>';
    V.innerHTML = h;
  }

  function f1(n) { return Math.round(n * 10) / 10; }
  function ortho(x1, y1, xm, x2, y2) {
    if (Math.abs(y2 - y1) < 1.5) return 'M' + f1(x1) + ' ' + f1(y1) + 'H' + f1(x2);
    var s = y2 > y1 ? 1 : -1;
    var r = Math.min(14, Math.abs(y2 - y1) / 2, Math.abs(xm - x1) - 1, Math.abs(x2 - xm) - 1);
    r = Math.max(0, r);
    return 'M' + f1(x1) + ' ' + f1(y1) + 'H' + f1(xm - r) + 'Q' + f1(xm) + ' ' + f1(y1) + ' ' + f1(xm) + ' ' + f1(y1 + s * r) +
      'V' + f1(y2 - s * r) + 'Q' + f1(xm) + ' ' + f1(y2) + ' ' + f1(xm + r) + ' ' + f1(y2) + 'H' + f1(x2);
  }

  function drawParcours() {
    var map = $('#map'), svg = $('#map-svg');
    if (!map || !svg || !map.offsetWidth || S.view !== 'parcours') return;
    var M = map.getBoundingClientRect();
    function R(id) {
      var el = D.getElementById(id);
      if (!el) return null;
      var r = el.getBoundingClientRect();
      return { l: r.left - M.left, r: r.right - M.left, t: r.top - M.top, b: r.bottom - M.top, cy: r.top - M.top + r.height / 2 };
    }
    var busEl = $('.bus', map), bR = busEl.getBoundingClientRect();
    var bx = bR.left - M.left + bR.width / 2;
    var off = { 'arts-graphiques': -7, industrie: -2.5, numerique: 2.5, transport: 7 };
    var paths = '', dots = '', ys = [];
    B.parcours.liens.forEach(function (L) {
      var a, b, d, cls, col;
      if (L.vers === 'AFFECTATION') {
        a = R(L.de); if (!a) return;
        ys.push(a.cy);
        d = 'M' + f1(a.r) + ' ' + f1(a.cy) + 'H' + f1(bx);
        cls = 'edge edge--aff'; col = '#A99BD6';
      } else if (L.de === 'AFFECTATION') {
        b = R(L.vers); if (!b) return;
        ys.push(b.cy);
        d = 'M' + f1(bx) + ' ' + f1(b.cy) + 'H' + f1(b.l - 6);
        cls = 'edge edge--suite'; col = nodeColor(ET[L.vers] || {});
        dots += '<circle class="edge-dot" data-de="AFFECTATION" data-vers="' + esc(L.vers) + '" cx="' + f1(b.l - 4) + '" cy="' + f1(b.cy) + '" r="3.4" style="--c:' + esc(col) + '"/>';
      } else {
        a = R(L.de); b = R(L.vers); if (!a || !b) return;
        var e = ET[L.de] || {};
        var xm = (a.r + b.l) / 2 + (off[e.ligne] || 0);
        d = ortho(a.r, a.cy, xm, b.l - 6, b.cy);
        cls = 'edge edge--' + (L.type || 'suite'); col = nodeColor(e);
        dots += '<circle class="edge-dot" data-de="' + esc(L.de) + '" data-vers="' + esc(L.vers) + '" cx="' + f1(b.l - 4) + '" cy="' + f1(b.cy) + '" r="3.4" style="--c:' + esc(col) + '"/>';
      }
      paths += '<path class="' + cls + '" data-de="' + esc(L.de) + '" data-vers="' + esc(L.vers) + '" d="' + d + '" style="--c:' + esc(col) + '"/>';
    });
    var bus = ys.length ? '<path class="bus-line" d="M' + f1(bx) + ' ' + f1(Math.min.apply(null, ys)) + 'V' + f1(Math.max.apply(null, ys)) + '"/>' : '';
    svg.setAttribute('viewBox', '0 0 ' + f1(M.width) + ' ' + f1(M.height));
    svg.innerHTML = bus + paths + dots;
    if (selNode) highlightNode(selNode);
  }

  var selNode = null;
  function highlightNode(id) {
    var map = $('#map');
    if (!map) return;
    selNode = id;
    map.classList.add('has-focus');
    $$('.pnode, .bus-btn', map).forEach(function (n) { n.classList.remove('is-selected', 'is-linked'); });
    var el = D.getElementById(id);
    if (el) el.classList.add('is-selected');
    var linked = {};
    $$('.edge, .edge-dot', map).forEach(function (p) {
      var on = p.getAttribute('data-de') === id || p.getAttribute('data-vers') === id;
      if (id === 'AFFECTATION') on = p.classList.contains('edge--aff') || p.getAttribute('data-de') === 'AFFECTATION';
      p.classList.toggle('is-on', on);
      if (on) { linked[p.getAttribute('data-de')] = 1; linked[p.getAttribute('data-vers')] = 1; }
    });
    var anyAff = !!linked.AFFECTATION;
    $$('.bus-line', map).forEach(function (p) { p.style.opacity = anyAff || id === 'AFFECTATION' ? '1' : ''; });
    Object.keys(linked).forEach(function (k) { var n = D.getElementById(k); if (n && k !== id) n.classList.add('is-linked'); });
  }
  function clearParcoursSelection() {
    selNode = null;
    var map = $('#map');
    if (!map) return;
    map.classList.remove('has-focus');
    $$('.is-selected, .is-linked', map).forEach(function (n) { n.classList.remove('is-selected', 'is-linked'); });
    $$('.is-on', map).forEach(function (n) { n.classList.remove('is-on'); });
    $$('.bus-line', map).forEach(function (p) { p.style.opacity = ''; });
  }

  function openNode(id, partnerId) {
    var P = B.parcours, e, f;
    if (id === 'AFFECTATION') e = { titre: P.affectation.titre, texte: P.affectation.texte, type: 'jonction' };
    else e = ET[id];
    if (!e) return;
    if (e.colonne !== 'emploi') highlightNode(id);
    f = partnerId ? FM[partnerId] : (e.formation ? FM[e.formation] : null);
    var tags = '';
    if (partnerId) tags += '<span class="tag tag--cat" style="--c:#1E9E68">' + ico(partnerIcon(f)) + 'Partenariat</span>';
    if (e.type === 'ici') tags += '<span class="tag tag--here">' + ico('building') + 'Au lycée Émile Zola</span>';
    if (e.type === 'externe') tags += '<span class="tag tag--ext">Hors du lycée</span>';
    if (e.meta && !partnerId) tags += '<span class="tag">' + t(e.meta) + '</span>';
    var body = (tags ? '<div class="drawer-tags">' + tags + '</div>' : '');
    if (partnerId && f) {
      body += '<p class="drawer-lead">' + t(f.presentation && f.presentation[0] || f.accroche) + '</p>';
    } else {
      body += '<p class="drawer-lead">' + t(e.texte) + '</p>';
    }
    if (f) {
      body += '<div class="panel"><p class="panel-title">' + ico('door') + 'Conditions d’accès</p><p class="quote" style="font-weight:400;font-size:1.04rem;color:var(--text-2)">' + t(f.admission || '') + '</p></div>';
      body += '<div class="drawer-card"><img src="' + esc(f.image) + '" alt="" width="960" height="640"><div><p class="drawer-card-title">' + t(f.titre) + '</p><p class="drawer-card-text">' + t(f.accroche) + '</p></div></div>';
      body += '<div class="drawer-actions"><button class="btn btn-primary" type="button" data-fiche="' + esc(f.id) + '" data-from="parcours">Voir la fiche' + ico('arrow-right') + '</button></div>';
    } else if (e.type !== 'jonction') {
      body += '<div class="callout callout--info">' + ico('info') + '<span>' + t(P.avertissement) + '</span></div>';
    }
    openDrawer(partnerId && f ? f.titre : e.titre, partnerId ? partnerIcon(f) : (e.type === 'externe' ? 'school' : e.colonne === 'emploi' ? 'briefcase' : e.type === 'jonction' ? 'route' : 'building'), body);
  }

  /* ========================================================================
     Quiz « Quelle formation pour moi ? »
     ======================================================================== */
  function renderQuiz() {
    var V = $('#view-quiz'), qz = B.quiz;
    if (!qz) { V.innerHTML = ''; return; }
    var n = qz.questions.length;
    if (Q.step < 0) {
      var imgs = ['ciel', 'mes', 'mspc', 'otm'].filter(function (id) { return FM[id]; }).map(function (id) { return '<img src="' + esc(FM[id].image) + '" alt="" width="960" height="640">'; }).join('');
      V.innerHTML = '<div class="quiz"><div class="qi"><div class="qi-text">' +
        '<p class="eyebrow">Quelle formation pour moi&#8239;?</p>' +
        '<h2 class="qi-title">Trouvez les formations qui vous ressemblent.</h2>' +
        '<p class="q-help">' + t(qz.intro) + '</p>' +
        '<ul class="qi-points">' +
          '<li>' + ico('list') + '<span>' + n + ' questions rapides, une seule réponse à chaque fois</span></li>' +
          '<li>' + ico('shield') + '<span>Aucune donnée personnelle demandée ni enregistrée</span></li>' +
          '<li>' + ico('users') + '<span>Des pistes à discuter avec les équipes du lycée</span></li>' +
        '</ul>' +
        '<button class="btn btn-primary btn-lg" type="button" data-quiz="start">Commencer' + ico('arrow-right') + '</button>' +
        '</div><div class="qi-art" aria-hidden="true">' + imgs + '</div></div></div>';
      return;
    }
    if (Q.step >= n) { renderResults(); return; }
    var q = qz.questions[Q.step], sel = Q.ans[q.id];
    var c = q.choix.length, cols = c <= 3 ? c : c === 4 ? 2 : 3;
    V.innerHTML = '<div class="quiz">' +
      '<div class="q-top"><p class="eyebrow">Quelle formation pour moi&#8239;?</p>' +
        '<div class="q-progress" role="progressbar" aria-label="Progression" aria-valuemin="1" aria-valuemax="' + n + '" aria-valuenow="' + (Q.step + 1) + '"><div class="q-progress-bar" style="--p:' + ((Q.step + 1) / n).toFixed(3) + '"></div></div>' +
        '<span class="q-step">Question ' + (Q.step + 1) + ' sur ' + n + '</span></div>' +
      '<h2 class="q-title" id="q-title">' + t(q.titre) + '</h2>' +
      '<p class="q-help">' + t(q.aide || '') + '</p>' +
      '<div class="q-options" role="radiogroup" aria-labelledby="q-title" style="--cols:' + cols + '">' +
        q.choix.map(function (o, i) {
          return '<button class="q-opt" type="button" role="radio" aria-checked="' + (sel === o.id) + '" data-opt="' + esc(o.id) + '" style="--i:' + i + '">' +
            '<span class="q-opt-ico">' + ico(o.icone || 'help') + '</span>' +
            '<span><span class="q-opt-label">' + t(o.label) + '</span>' + (o.detail ? '<span class="q-opt-detail">' + t(o.detail) + '</span>' : '') + '</span>' +
            '<span class="q-opt-check">' + ico('check') + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="q-foot">' +
        '<button class="btn" type="button" data-quiz="prev">' + ico('arrow-left') + '<span>' + (Q.step === 0 ? 'Retour' : 'Question précédente') + '</span></button>' +
        '<span class="q-foot-hint" id="q-hint">' + (sel ? 'Réponse enregistrée pour cette question.' : 'Touchez une réponse pour la sélectionner.') + '</span>' +
        '<button class="btn btn-primary" type="button" data-quiz="next"' + (sel ? '' : ' disabled') + '><span>' + (Q.step === n - 1 ? 'Voir mes résultats' : 'Question suivante') + '</span>' + ico('arrow-right') + '</button>' +
      '</div></div>';
  }

  function laterNote(f, niveau) {
    if (niveau === '4e') return f.niveau === 'BTS' ? 'Accessible après le bac' : 'Accessible après la 3e';
    if (niveau === '3e') return f.id === '3pm' ? 'Classe de 3e, pour les élèves de 4e' : f.niveau === 'BTS' ? 'Accessible après le bac' : '';
    if (niveau === 'bac') return f.niveau === '3e' ? 'Classe de 3e, pour les élèves de 4e' : 'Formation accessible après la 3e';
    return '';
  }

  function quizScores() {
    var qz = B.quiz, sc = {}, why = {}, niveau = null;
    F.forEach(function (f) { sc[f.id] = 0; why[f.id] = []; });
    qz.questions.forEach(function (q) {
      var c = q.choix.filter(function (x) { return x.id === Q.ans[q.id]; })[0];
      if (!c) return;
      if (c.niveau !== undefined) niveau = c.niveau;
      if (c.poids) Object.keys(c.poids).forEach(function (k) {
        if (sc[k] === undefined) return;
        sc[k] += c.poids[k];
        if (c.poids[k] > 0 && c.raison && why[k].indexOf(c.raison) < 0) why[k].push(c.raison);
      });
    });
    var acc = niveau && qz.accessibles ? qz.accessibles[niveau] : null;
    var res = F.map(function (f) {
      var s = sc[f.id], note = '';
      if (acc) {
        if (acc.indexOf(f.id) >= 0) s += 1;
        else { s *= .35; note = laterNote(f, niveau); }
      }
      return { f: f, s: s, why: why[f.id], note: note };
    }).filter(function (r) { return r.s > .6 && r.why.length > 0; })
      .sort(function (a, b) { return b.s - a.s || a.f._i - b.f._i; })
      .slice(0, 5);
    var max = res.length ? res[0].s : 1;
    res.forEach(function (r) { var k = r.s / max; r.k = k; r.grp = k >= .75 ? 0 : k >= .45 ? 1 : 2; });
    return res;
  }

  function renderResults() {
    var V = $('#view-quiz'), qz = B.quiz, res = quizScores();
    var GROUPS = ['Très proche de vos réponses', 'Proche de vos réponses', 'À découvrir aussi'];
    var list = '';
    if (!res.length) {
      list = '<div class="callout callout--info">' + ico('info') + '<span>Vos réponses ne permettent pas de dégager une piste. Parcourez toutes les formations ou recommencez le questionnaire.</span></div>';
    }
    var g = -1;
    res.forEach(function (r, i) {
      if (r.grp !== g) { g = r.grp; list += '<p class="r-group-title"><span class="dot"></span>' + GROUPS[g] + '</p>'; }
      var f = r.f;
      list += '<div class="r-card' + (i === 0 ? ' is-top' : '') + '" style="--c:' + esc(f._color) + ';--i:' + i + '">' +
        '<img src="' + esc(f.image) + '" alt="" width="960" height="640">' +
        '<div><div class="r-head"><span class="tag tag--badge">' + esc(f.badge) + '</span><span class="tag tag--cat" style="--c:' + esc(f._color) + '"><span class="dot"></span>' + esc(f.categorie) + '</span></div>' +
          '<p class="r-title">' + t(f.titre) + '</p>' +
          '<div class="r-meter"><span class="r-bar"><i style="--m:' + r.k.toFixed(2) + '"></i></span><span class="r-match">' + GROUPS[r.grp].replace(' de vos réponses', '') + '</span></div>' +
          (r.why.length ? '<div class="r-reasons">' + r.why.slice(0, 3).map(function (w) { return '<span class="r-reason">' + t(w) + '</span>'; }).join('') + '</div>' : '') +
          (r.note ? '<p class="r-note">' + ico('info') + t(r.note) + '</p>' : '') +
        '</div>' +
        '<button class="btn" type="button" data-fiche="' + esc(f.id) + '" data-from="quiz">Voir la fiche' + ico('arrow-right') + '</button>' +
      '</div>';
    });
    V.innerHTML = '<div class="quiz"><div class="qr-results">' +
      '<div class="qr-side">' +
        '<p class="eyebrow">Vos pistes</p>' +
        '<h2 class="q-title">Des formations qui vous ressemblent.</h2>' +
        '<div class="callout">' + ico('info') + '<span>' + t(qz.avertissement) + '</span></div>' +
        '<div class="qr-actions">' +
          '<button class="btn" type="button" data-quiz="restart">' + ico('reset') + '<span>Recommencer</span></button>' +
          '<button class="btn btn-primary" type="button" data-action="home">' + ico('grid') + '<span>Toutes les formations</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="qr-list">' + list + '</div>' +
    '</div></div>';
  }

  /* ========================================================================
     Le lycée
     ======================================================================== */
  function renderLycee() {
    var L = B.lycee, V = $('#view-lycee');
    if (!L) { V.innerHTML = ''; return; }
    var stats = (L.chiffres || []).map(function (c) {
      return '<div class="stat"><p class="stat-value">' + (c.prefixe ? '<small>' + esc(c.prefixe) + '</small>' : '') + esc(c.valeur) + '</p><p class="stat-label">' + t(c.libelle) + '</p></div>';
    }).join('');
    var tiles = (L.rubriques || []).map(function (r, i) {
      return '<button class="tile" type="button" data-rubrique="' + esc(r.id) + '" style="--i:' + i + '"><span class="tile-ico">' + ico(r.icone || 'info') + '</span>' +
        '<span class="tile-title">' + t(r.titre) + '</span><span class="tile-text">' + t(r.resume) + '</span>' +
        '<span class="tile-more">En savoir plus' + ico('chevron-right') + '</span></button>';
    }).join('');
    if (L.lienOfficiel) {
      tiles += '<button class="tile tile--site" type="button" data-rubrique="site" style="--i:' + (L.rubriques || []).length + '"><span class="tile-ico">' + ico('qr') + '</span>' +
        '<span class="tile-title">Site officiel du lycée</span><span class="tile-text">Toutes les actualités, à consulter sur votre téléphone.</span>' +
        '<span class="tile-more">Afficher le QR code' + ico('chevron-right') + '</span></button>';
    }
    var gallery = (L.galerie && L.galerie.length) ? '<section class="gallery"><p class="eyebrow">Galerie</p><div class="gallery-grid">' +
      L.galerie.map(function (g) { return '<figure><img src="' + esc(g.image) + '" alt="' + esc(g.legende || '') + '">' + (g.legende ? '<figcaption>' + t(g.legende) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div></section>' : '';
    V.innerHTML = '<div class="l-hero"><div>' +
        '<p class="eyebrow">Le lycée</p>' +
        '<h2 class="l-title">' + t(L.nom) + '</h2>' +
        '<p class="l-sub">' + ico('pin') + esc(L.ville) + ' · lycée public du bassin lorientais</p>' +
        '<div class="l-text">' + (L.presentation || []).map(function (p) { return '<p>' + t(p) + '</p>'; }).join('') + '</div>' +
      '</div><div class="stats">' + stats + '</div></div>' +
      '<div class="tiles">' + tiles + '</div>' + gallery;
  }

  function openRubrique(id) {
    var L = B.lycee;
    if (id === 'site') {
      openDrawer('Site officiel du lycée', 'qr',
        '<div class="drawer-qr"><div class="qr-box">' + qrSVG(L.lienOfficiel, 'QR code vers le site officiel du lycée') + '</div>' +
        '<p class="qr-lead">Scannez ce QR code avec votre téléphone pour ouvrir le site du lycée.</p>' +
        '<p class="qr-url">' + esc(shortUrl(L.lienOfficiel)) + '</p></div>' +
        '<p class="qr-note">' + ico('info') + 'Pour rester disponible pour tous, la borne n’ouvre aucune page web.</p>');
      return;
    }
    var r = (L.rubriques || []).filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    openDrawer(r.titre, r.icone,
      '<p class="drawer-lead">' + t(r.resume) + '</p>' +
      '<ul class="checklist checklist--one">' + (r.points || []).map(function (p) { return '<li>' + ico('check') + '<span>' + t(p) + '</span></li>'; }).join('') + '</ul>' +
      '<p class="source-note">Source : site officiel du lycée (' + esc(shortUrl(B.meta.siteOfficiel)) + ').</p>');
  }

  /* ========================================================================
     Panneau latéral
     ======================================================================== */
  var drawerOpener = null, drawerTimer = null;
  function openDrawer(title, icon, html) {
    var d = $('#drawer');
    clearTimeout(drawerTimer);
    drawerOpener = D.activeElement;
    $('#drawer-title').innerHTML = t(title);
    $('#drawer-ico').innerHTML = icon ? ico(icon) : '';
    $('#drawer-body').innerHTML = html;
    $('#drawer-body').scrollTop = 0;
    d.hidden = false;
    void d.offsetWidth;
    d.classList.add('is-open');
    var c = $('.drawer-head .icon-btn', d);
    if (c) c.focus({ preventScroll: true });
  }
  function closeDrawer(instant) {
    var d = $('#drawer');
    if (!d || d.hidden) return;
    d.classList.remove('is-open');
    clearTimeout(drawerTimer);
    if (instant) d.hidden = true;
    else drawerTimer = setTimeout(function () { d.hidden = true; }, 330);
    if (S.view === 'parcours' && !instant) clearParcoursSelection();
    if (drawerOpener && drawerOpener.focus && !instant) { try { drawerOpener.focus({ preventScroll: true }); } catch (e) { /* rien */ } }
  }
  function drawerOpen() { var d = $('#drawer'); return d && !d.hidden; }

  /* ========================================================================
     Clavier tactile (évite le clavier système de la tablette ou du Pi)
     ======================================================================== */
  var KB = { open: false };
  var ROWS = [
    ['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm'],
    ['w', 'x', 'c', 'v', 'b', 'n', 'é', 'è', 'à', 'ç']
  ];
  function renderKb() {
    var k = $('#keyboard');
    k.innerHTML = '<div class="kb-inner">' +
      '<div class="kb-top"><div class="kb-sug" id="kb-sug"></div>' +
        '<button class="btn btn-sm" type="button" data-k="CLOSE">' + ico('keyboard') + '<span>Masquer</span></button></div>' +
      ROWS.map(function (r, i) {
        return '<div class="kb-row">' + r.map(function (c) { return '<button class="key" type="button" data-k="' + c + '" aria-label="' + c + '">' + c + '</button>'; }).join('') +
          (i === 0 ? '<button class="key key--wide" type="button" data-k="BACK" aria-label="Effacer le dernier caractère">' + ico('backspace') + '</button>' : '') +
          (i === 2 ? '<button class="key" type="button" data-k="-" aria-label="Tiret">-</button>' : '') + '</div>';
      }).join('') +
      '<div class="kb-row"><button class="key key--wide" type="button" data-k="CLEAR">Effacer tout</button>' +
        '<button class="key key--space" type="button" data-k=" " aria-label="Espace">espace</button>' +
        '<button class="key key--ok" type="button" data-k="OK">' + ico('check') + '<span>Terminé</span></button></div>' +
      '</div>';
    renderSuggestions();
  }
  function renderSuggestions() {
    var box = $('#kb-sug');
    if (!box) return;
    var sug = (B.suggestions || []).filter(function (s) { return norm(s) !== norm(S.q); });
    box.innerHTML = sug.map(function (s) { return '<button class="chip" type="button" data-sug="' + esc(s) + '">' + ico('search') + esc(s) + '</button>'; }).join('');
  }
  function openKb() {
    if (S.view !== 'formations') return;
    var k = $('#keyboard');
    if (!k.innerHTML) renderKb();
    KB.open = true;
    k.classList.add('is-open');
    k.setAttribute('aria-hidden', 'false');
    $('#search').classList.add('is-focus');
    requestAnimationFrame(function () {
      D.documentElement.style.setProperty('--kb-h', k.offsetHeight + 'px');
      $('#app').classList.add('kb-open');
      scrollToFormations(false);
      requestAnimationFrame(layoutGrid);
    });
  }
  function closeKb() {
    if (!KB.open) return;
    KB.open = false;
    var k = $('#keyboard');
    k.classList.remove('is-open');
    k.setAttribute('aria-hidden', 'true');
    $('#search').classList.remove('is-focus');
    $('#app').classList.remove('kb-open');
    requestAnimationFrame(layoutGrid);
  }
  function kbPress(key) {
    if (key === 'BACK') setQuery(S.q.slice(0, -1));
    else if (key === 'CLEAR') setQuery('');
    else if (key === 'OK' || key === 'CLOSE') closeKb();
    else setQuery(S.q + key);
  }

  /* ========================================================================
     Horloge
     ======================================================================== */
  var lastHM = '';
  function clock() {
    var d = new Date(), hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
    if (hm === lastHM) return;
    lastHM = hm;
    $('#clock-time').textContent = hm;
    var txt = '';
    try { txt = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { txt = ''; }
    $('#clock-date').textContent = cap(txt);
  }

  /* ========================================================================
     Inactivité et écran de veille
     ======================================================================== */
  var IA = (B.meta && B.meta.inactivite) || {};
  var WARN_MS = (IA.avertissement || 80) * 1000, SLEEP_MS = (IA.veille || 90) * 1000;
  var lastAct = Date.now(), attractOn = false, showI = 0, showTimer = null;
  function activity() { lastAct = Date.now(); if (!$('#idle').hidden) $('#idle').hidden = true; }
  function buildAttract() {
    $('#attract-show').innerHTML = F.map(function (f, i) {
      return '<div class="show-slide' + (i === 0 ? ' is-on' : '') + '"><img src="' + esc(f.image) + '" alt="" width="960" height="640">' +
        '<div class="show-cap"><span class="tag tag--badge">' + esc(f.badge) + '</span><p class="show-title">' + t(f.titre) + '</p><p class="show-sub">' + t(f.accroche) + '</p></div></div>';
    }).join('') + '<div class="show-dots">' + F.map(function (f, i) { return '<i' + (i === 0 ? ' class="is-on"' : '') + '></i>'; }).join('') + '</div>';
  }
  function showAttract() {
    if (attractOn) return;
    attractOn = true;
    home();
    var a = $('#attract');
    a.hidden = false;
    showI = 0;
    var slides = $$('.show-slide', a), dots = $$('.show-dots i', a);
    slides.forEach(function (s, i) { s.classList.toggle('is-on', i === 0); });
    dots.forEach(function (s, i) { s.classList.toggle('is-on', i === 0); });
    clearInterval(showTimer);
    showTimer = setInterval(function () {
      slides[showI].classList.remove('is-on'); dots[showI].classList.remove('is-on');
      showI = (showI + 1) % slides.length;
      slides[showI].classList.add('is-on'); dots[showI].classList.add('is-on');
    }, 5500);
  }
  function hideAttract() {
    attractOn = false;
    clearInterval(showTimer);
    $('#attract').hidden = true;
    lastAct = Date.now();
    requestAnimationFrame(function () { moveIndicator(); placeThumb(); layoutGrid(); });
  }
  function tick() {
    clock();
    if (attractOn) return;
    var idle = Date.now() - lastAct;
    if (idle >= SLEEP_MS) { $('#idle').hidden = true; showAttract(); }
    else if (idle >= WARN_MS) {
      $('#idle-count').textContent = Math.max(1, Math.ceil((SLEEP_MS - idle) / 1000));
      if ($('#idle').hidden) $('#idle').hidden = false;
    }
  }

  /* ========================================================================
     Événements
     ======================================================================== */
  function act(a) {
    if (a === 'home') home();
    else if (a === 'fiche-back') closeFiche();
    else if (a === 'reset-filters') { S.q = ''; S.niveau = 'all'; S.domaine = 'all'; syncSearch(); syncFilters(); renderGrid(); }
    else if (a === 'close-drawer') closeDrawer();
    else if (a === 'clear-search') { setQuery(''); }
    else if (a === 'stay') activity();
    else if (a === 'explore') scrollToFormations(true);
    else if (a === 'go-quiz') setView('quiz');
  }

  function scrollToFormations(smooth) {
    var sc = $('#home-scroll'), sec = $('#formations-section');
    if (!sc || !sec) return;
    if (smooth) sc.scrollTo({ top: sec.offsetTop, behavior: 'smooth' });
    else { sc.style.scrollBehavior = 'auto'; sc.scrollTop = sec.offsetTop; sc.style.scrollBehavior = ''; }
  }

  D.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (el) { act(el.getAttribute('data-action')); return; }

    el = e.target.closest('.tab');
    if (el) {
      var v = el.getAttribute('data-view');
      if (v === 'parcours') clearParcoursSelection();
      setView(v);
      return;
    }
    el = e.target.closest('[data-niveau]');
    if (el) { S.niveau = el.getAttribute('data-niveau'); syncFilters(); renderGrid(); return; }
    el = e.target.closest('[data-domaine]');
    if (el) { S.domaine = el.getAttribute('data-domaine'); syncFilters(); renderGrid(); return; }

    el = e.target.closest('[data-fiche]');
    if (el) {
      var from = el.getAttribute('data-from') || null;
      closeDrawer(true);
      openFiche(el.getAttribute('data-fiche'), from);
      return;
    }
    el = e.target.closest('[data-goto]');
    if (el) { gotoSection(el.getAttribute('data-goto')); return; }

    el = e.target.closest('[data-pnode]');
    if (el) { openNode(el.getAttribute('data-pnode'), el.getAttribute('data-partner')); return; }

    el = e.target.closest('[data-opt]');
    if (el) {
      var q = B.quiz.questions[Q.step];
      if (!q) return;
      Q.ans[q.id] = el.getAttribute('data-opt');
      $$('.q-opt').forEach(function (o) { o.setAttribute('aria-checked', o === el ? 'true' : 'false'); });
      var nx = $('[data-quiz="next"]'); if (nx) nx.disabled = false;
      var hint = $('#q-hint'); if (hint) hint.textContent = 'Réponse sélectionnée. Vous pouvez continuer.';
      return;
    }
    el = e.target.closest('[data-quiz]');
    if (el) {
      var k = el.getAttribute('data-quiz'), n = B.quiz.questions.length;
      if (k === 'start') Q.step = 0;
      else if (k === 'next') { if (Q.ans[B.quiz.questions[Q.step].id]) Q.step = Math.min(n, Q.step + 1); }
      else if (k === 'prev') Q.step = Math.max(-1, Q.step - 1);
      else if (k === 'restart') { Q.ans = {}; Q.step = 0; }
      renderQuiz();
      return;
    }
    el = e.target.closest('[data-rubrique]');
    if (el) { openRubrique(el.getAttribute('data-rubrique')); return; }

    if (e.target.closest('#search-clear')) { setQuery(''); openKb(); return; }
    if (e.target.closest('#search')) { openKb(); return; }
  });

  $('#keyboard').addEventListener('click', function (e) {
    var s = e.target.closest('[data-sug]');
    if (s) { setQuery(s.getAttribute('data-sug')); return; }
    var k = e.target.closest('[data-k]');
    if (k) kbPress(k.getAttribute('data-k'));
  });

  /* Fermer le clavier en touchant ailleurs (sauf résultats, que l’on peut ouvrir directement) */
  D.addEventListener('pointerdown', function (e) {
    if (KB.open && !e.target.closest('#keyboard') && !e.target.closest('#search') && !e.target.closest('.card') && !e.target.closest('.toolbar')) closeKb();
  }, true);

  $('#attract').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); hideAttract(); });

  /* Clavier physique (maintenance, tests) */
  D.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (attractOn) { hideAttract(); return; }
      if (KB.open) { closeKb(); return; }
      if (drawerOpen()) { closeDrawer(); return; }
      if (S.view === 'fiche') { closeFiche(); return; }
      return;
    }
    if (KB.open && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (e.key === 'Backspace') { e.preventDefault(); kbPress('BACK'); }
      else if (e.key === 'Enter') { e.preventDefault(); closeKb(); }
      else if (e.key.length === 1) { e.preventDefault(); setQuery(S.q + e.key.toLowerCase()); }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && D.activeElement === $('#search')) { e.preventDefault(); openKb(); }
    var tab = e.target.closest && e.target.closest('.tab');
    if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      var tabs = $$('.tab'), i = tabs.indexOf(tab), j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[j].focus(); tabs[j].click();
    }
  });

  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { D.addEventListener(ev, activity, { capture: true, passive: true }); });

  /* ========================================================================
     Protection « borne » : pas de zoom, pas de menu, pas de navigation
     ======================================================================== */
  D.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  D.addEventListener('dragstart', function (e) { e.preventDefault(); });
  D.addEventListener('selectstart', function (e) { if (!e.target.closest || !e.target.closest('.controle')) e.preventDefault(); });
  D.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  D.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  D.addEventListener('touchmove', function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  D.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0', 'p', 's', 'o', 'u', 'l', 't', 'n', 'w'].indexOf(k) >= 0) e.preventDefault();
    if (e.altKey && (k === 'arrowleft' || k === 'arrowright' || k === 'home')) e.preventDefault();
  }, true);
  D.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) e.preventDefault(); }, true);
  try { window.open = function () { return null; }; } catch (e) { /* rien */ }
  try {
    history.pushState({ borne: 1 }, '');
    window.addEventListener('popstate', function () {
      try { history.pushState({ borne: 1 }, ''); } catch (e) { /* rien */ }
      if (drawerOpen()) closeDrawer(); else if (S.view === 'fiche') closeFiche();
    });
  } catch (e) { /* rien */ }

  /* ========================================================================
     Redimensionnement
     ======================================================================== */
  var rT = null;
  function relayout() {
    moveIndicator(); placeThumb(); layoutGrid();
    if (S.view === 'parcours') drawParcours();
  }
  window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(relayout, 90); });
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () { layoutGrid(); });
    ro.observe($('#cards-wrap'));
    var roMap = new ResizeObserver(function () { if (S.view === 'parcours') drawParcours(); });
    roMap.observe($('#view-parcours'));
  }

  /* ========================================================================
     Rapport de contrôle : index.html?controle (maintenance, hors mode borne)
     ======================================================================== */
  function renderControle() {
    var LBL = { presentation: 'Présentation', profil: 'Profil', competences: 'Compétences', activites: 'Activités professionnelles', poursuites: 'Poursuites d’études', debouches: 'Débouchés', admission: 'Conditions d’accès', chiffresCles: 'Chiffres clés', lienOfficiel: 'Lien officiel' };
    var rows = F.map(function (f) {
      var miss = [], na = f.nonApplicable || [];
      function need(k, empty) { if (empty && na.indexOf(k) < 0) miss.push(LBL[k]); }
      need('presentation', !f.presentation || !f.presentation.length);
      need('competences', !f.competences || !f.competences.length);
      need('activites', !f.activites || !f.activites.etapes || !f.activites.etapes.length);
      need('poursuites', !f.poursuites || !f.poursuites.length);
      need('debouches', !f.debouches);
      need('admission', !f.admission);
      need('lienOfficiel', !f.lienOfficiel);
      var qr = '—';
      try { var q = QR.encode(f.lienOfficiel); qr = '<span class="ok">OK</span> (version ' + q.version + ')'; } catch (e) { qr = '<span class="ko">Erreur</span>'; }
      return '<tr><td><b>' + esc(f.titre) + '</b><br><small>' + esc(f.id) + '</small></td>' +
        '<td>' + (miss.length ? '<span class="todo">À compléter : ' + esc(miss.join(', ')) + '</span>' : '<span class="ok">Complet</span>') +
          ((f.nonApplicable || []).length ? '<br><small>Sans objet : ' + esc(f.nonApplicable.map(function (k) { return LBL[k] || k; }).join(', ')) + '</small>' : '') + '</td>' +
        '<td>' + (Object.keys(f._herite).length ? 'Repris de ' + esc(FM[f.herite] ? FM[f.herite].titre : f.herite) + ' : ' + esc(Object.keys(f._herite).map(function (k) { return LBL[k] || k; }).join(', ')) : '—') + '</td>' +
        '<td>' + ((f.aVerifier || []).length ? '<ul>' + f.aVerifier.map(function (a) { return '<li class="todo">' + t(a) + '</li>'; }).join('') + '</ul>' : '—') + '</td>' +
        '<td>' + qr + '</td>' +
        '<td data-img="' + esc(f.image) + '">…</td>' +
        '<td><small>' + (f.sources || []).map(function (s) { return esc(shortUrl(s)); }).join('<br>') + '</small></td></tr>';
    }).join('');
    var L = B.lycee || {};
    var lyc = (L.rubriques || []).map(function (r) {
      return '<tr><td><b>' + esc(r.titre) + '</b></td><td>' + (r.points || []).length + ' points</td><td>' + ((r.aVerifier || []).length ? '<ul>' + r.aVerifier.map(function (a) { return '<li class="todo">' + t(a) + '</li>'; }).join('') + '</ul>' : '—') + '</td><td><small>' + (r.sources || []).map(function (s) { return esc(shortUrl(s)); }).join('<br>') + '</small></td></tr>';
    }).join('');
    var net = [];
    try { net = performance.getEntriesByType('resource').filter(function (r) { return !/^(file|data|blob):/.test(r.name) && location.protocol === 'file:'; }).map(function (r) { return r.name; }); } catch (e) { net = []; }
    var fontsOk = false;
    try { fontsOk = D.fonts && D.fonts.check('700 16px "Inter"') && D.fonts.check('800 16px "Inter Display"'); } catch (e) { fontsOk = false; }
    var box = D.createElement('div');
    box.className = 'controle';
    box.innerHTML = '<button class="btn close-ctrl" type="button" id="close-ctrl">' + ico('close') + '<span>Fermer le rapport</span></button>' +
      '<h1>Rapport de contrôle des contenus</h1>' +
      '<p>Version ' + esc(B.meta.version) + ' · contenus mis à jour le ' + esc(B.meta.miseAJour) + ' · ' + F.length + ' formations. Cette page s’ouvre uniquement avec l’adresse index.html?controle : elle n’est pas accessible aux visiteurs en mode borne.</p>' +
      '<h2>Formations</h2><table><thead><tr><th>Formation</th><th>Sections</th><th>Héritage</th><th>À vérifier</th><th>QR code</th><th>Image</th><th>Sources</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<h2>Le lycée</h2><table><thead><tr><th>Rubrique</th><th>Contenu</th><th>À vérifier</th><th>Sources</th></tr></thead><tbody>' + lyc +
        '<tr><td><b>Galerie</b></td><td>' + ((L.galerie || []).length ? L.galerie.length + ' photo(s)' : '<span class="todo">Aucune photo : section masquée aux visiteurs</span>') + '</td><td>—</td><td>—</td></tr></tbody></table>' +
      '<h2>Technique</h2><table><tbody>' +
        '<tr><td>Polices Inter chargées</td><td>' + (fontsOk ? '<span class="ok">Oui</span>' : '<span class="ko">Non</span>') + '</td></tr>' +
        '<tr><td>Ressources réseau détectées</td><td>' + (net.length ? '<span class="ko">' + net.length + ' : ' + esc(net.join(', ')) + '</span>' : '<span class="ok">Aucune</span>') + '</td></tr>' +
        '<tr><td>Écran</td><td>' + innerWidth + ' × ' + innerHeight + ' px · densité ' + (window.devicePixelRatio || 1) + ' · base ' + rem().toFixed(1) + ' px</td></tr>' +
        '<tr><td>Navigateur</td><td><small>' + esc(navigator.userAgent) + '</small></td></tr>' +
      '</tbody></table>';
    D.body.appendChild(box);
    $('#close-ctrl', box).addEventListener('click', function () { box.remove(); });
    $$('[data-img]', box).forEach(function (td) {
      var im = new Image();
      im.onload = function () { td.innerHTML = '<span class="ok">OK</span> ' + im.naturalWidth + '×' + im.naturalHeight; };
      im.onerror = function () { td.innerHTML = '<span class="ko">Introuvable</span>'; };
      im.src = td.getAttribute('data-img');
    });
  }

  /* ========================================================================
     Démarrage
     ======================================================================== */
  /* Visuel d’accueil : photo réelle du lycée si elle est fournie, sinon illustrations */
  (function heroVisual() {
    var L = B.lycee || {}, hero = $('#hero');
    if (L.photoAccueil) {
      hero.classList.add('has-photo');
      $('#hero-visual').innerHTML = '<img class="hero-photo" src="' + esc(L.photoAccueil) + '" alt="">';
      return;
    }
    $('#hero-thumbs').innerHTML = ['ciel', 'mes', 'otm'].filter(function (id) { return FM[id]; }).map(function (id, i) {
      return '<img class="hero-thumb t' + (i + 1) + '" src="' + esc(FM[id].image) + '" alt="" width="960" height="640">';
    }).join('');
  })();

  renderFilters();
  renderGrid(true);
  renderParcours();
  renderQuiz();
  renderLycee();
  buildAttract();
  clock();
  setInterval(tick, 500);
  setView('formations');
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(relayout);
  window.addEventListener('load', relayout);
  if (/[?&]controle\b/.test(location.search)) renderControle();
  if (/[?&]veille\b/.test(location.search)) showAttract();

  /* Accès pour les tests automatisés */
  window.__borne = { idle: function (ms) { lastAct = Date.now() - ms; tick(); }, state: S, quiz: Q, openFiche: openFiche, setView: setView, home: home, showAttract: showAttract, hideAttract: hideAttract, setQuery: setQuery, openKb: openKb, closeKb: closeKb, quizScores: quizScores, drawParcours: drawParcours };
})();
