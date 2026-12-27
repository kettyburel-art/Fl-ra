[index.html](https://github.com/user-attachments/files/36891402/index.html)
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#2d4a3e" />
<meta name="description" content="Flōra — Bien-être anti-inflammatoire, journal et nutrition personnalisés pour SJSR et TDAH" />
<title>Flōra</title>
<link rel="manifest" href="manifest.json" />
<link rel="apple-touch-icon" href="icon.svg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="style.css" />
<link rel="stylesheet" href="flora-ghibli.css" />
<!-- Analytics — Plausible (RGPD, sans cookies) -->
<script defer data-domain="kettyburel-art.github.io" src="https://plausible.io/js/script.js"></script>
</head>
<body>

<!-- ================================================================
     SPLASH
     ================================================================ -->
<div id="splash">
  <div class="splash-inner">
    <div class="splash-logo">Flōra</div>
    <p class="splash-sub">Votre allié bien-être au quotidien</p>
    <div class="splash-loader"></div>
  </div>
</div>

<!-- ================================================================
     ONBOARDING (5 étapes)
     ================================================================ -->
<div id="onboarding" class="hidden">
  <div class="onboard-wrap">
    <!-- Étape 1 — Bienvenue -->
    <div class="onboard-step active" data-step="1">
      <div class="onboard-progress"><div class="onboard-progress-fill" style="width:20%"></div></div>
      <div class="onboard-art">🌿</div>
      <h2>Bienvenue dans Flōra</h2>
      <p>Une application pensée pour les personnes vivant avec le SJSR, la douleur chronique et les inflammations.</p>
      <p style="font-size:0.82rem;color:var(--text-light);margin-top:8px;">Nous allons personnaliser votre expérience en 4 questions. Moins d'une minute.</p>
      <button class="btn-primary" onclick="nextStep(2)">Commencer →</button>
    </div>
    <!-- Étape 2 — Prénom + objectif -->
    <div class="onboard-step" data-step="2">
      <div class="onboard-progress"><div class="onboard-progress-fill" style="width:40%"></div></div>
      <div class="onboard-art">✨</div>
      <h2>Parlez-nous de vous</h2>
      <input class="field" type="text" id="ob-name" placeholder="Votre prénom" autocomplete="given-name" />
      <select class="field" id="ob-goal">
        <option value="">Mon objectif principal…</option>
        <option value="sommeil">Améliorer mon sommeil</option>
        <option value="douleur">Réduire la douleur chronique</option>
        <option value="sjsr">Calmer les jambes sans repos</option>
        <option value="energie">Retrouver de l'énergie</option>
        <option value="global">Bien-être global</option>
      </select>
      <button class="btn-primary" onclick="nextStep(3)">Continuer →</button>
    </div>
    <!-- Étape 3 — SJSR spécifique -->
    <div class="onboard-step" data-step="3">
      <div class="onboard-progress"><div class="onboard-progress-fill" style="width:60%"></div></div>
      <div class="onboard-art">🦵</div>
      <h2>Votre SJSR</h2>
      <p style="font-size:0.85rem;color:var(--text-mid);margin-bottom:16px;">Combien de nuits difficiles par semaine en moyenne ?</p>
      <div class="onboard-choices">
        <button class="onboard-choice" onclick="selectChoice(this,'ob-sjsr-freq','0')">Aucune ou rarement</button>
        <button class="onboard-choice" onclick="selectChoice(this,'ob-sjsr-freq','1-2')">1 à 2 nuits</button>
        <button class="onboard-choice" onclick="selectChoice(this,'ob-sjsr-freq','3-4')">3 à 4 nuits</button>
        <button class="onboard-choice" onclick="selectChoice(this,'ob-sjsr-freq','5+')">Presque toutes les nuits</button>
      </div>
      <input type="hidden" id="ob-sjsr-freq" value="" />
      <p style="font-size:0.85rem;color:var(--text-mid);margin:16px 0 10px;">Prenez-vous un traitement pour le SJSR ?</p>
      <div class="onboard-choices onboard-choices-2col">
        <button class="onboard-choice" onclick="selectChoice(this,'ob-traitement','oui')">Oui</button>
        <button class="onboard-choice" onclick="selectChoice(this,'ob-traitement','non')">Non</button>
      </div>
      <input type="hidden" id="ob-traitement" value="" />
      <button class="btn-primary" style="margin-top:16px;" onclick="nextStep(4)">Continuer →</button>
    </div>
    <!-- Étape 4 — Alimentation -->
    <div class="onboard-step" data-step="4">
      <div class="onboard-progress"><div class="onboard-progress-fill" style="width:80%"></div></div>
      <div class="onboard-art">🥗</div>
      <h2>Votre alimentation</h2>
      <p style="font-size:0.85rem;color:var(--text-mid);margin-bottom:16px;">Cochez ce qui vous correspond :</p>
      <div class="onboard-checks">
        <label class="onboard-check-item">
          <input type="checkbox" id="ob-sg" />
          <span class="onboard-check-box"></span>
          <span>Sans gluten</span>
        </label>
        <label class="onboard-check-item">
          <input type="checkbox" id="ob-sl" />
          <span class="onboard-check-box"></span>
          <span>Sans lactose</span>
        </label>
        <label class="onboard-check-item">
          <input type="checkbox" id="ob-sv" />
          <span class="onboard-check-box"></span>
          <span>Végétarien·ne</span>
        </label>
        <label class="onboard-check-item">
          <input type="checkbox" id="ob-fer" />
          <span class="onboard-check-box"></span>
          <span>Carence en fer connue</span>
        </label>
        <label class="onboard-check-item">
          <input type="checkbox" id="ob-tdah" />
          <span class="onboard-check-box"></span>
          <span>TDAH / neuroatypique</span>
        </label>
      </div>
      <button class="btn-primary" style="margin-top:20px;" onclick="nextStep(5)">Continuer →</button>
    </div>
    <!-- Étape 5 — Récap -->
    <div class="onboard-step" data-step="5">
      <div class="onboard-progress"><div class="onboard-progress-fill" style="width:100%"></div></div>
      <div class="onboard-art">🎯</div>
      <h2>Votre programme Flōra</h2>
      <div id="onboard-recap" class="onboard-recap"></div>
      <button class="btn-primary" onclick="saveOnboarding()">Commencer mon programme 🌱</button>
    </div>
  </div>
</div>

<!-- ================================================================
     APP SHELL
     ================================================================ -->
<div id="app" class="hidden">

  <!-- HEADER -->
  <header id="app-header">
    <div class="header-left">
      <span class="app-logo">Flōra</span>
    </div>
    <div class="header-right">
      <span id="header-greeting"></span>
      <button class="icon-btn" id="header-login-btn" onclick="showLogin()" title="Se connecter">🔑</button>
      <button class="icon-btn" onclick="showPage('profil')" title="Profil">👤</button>
    </div>
  </header>

  <!-- MODAL CONNEXION -->
  <div id="login-modal" class="modal hidden">
    <div class="modal-overlay" onclick="closeLogin()"></div>
    <div class="modal-card" style="padding:28px 24px 36px;">
      <button class="modal-close" onclick="closeLogin()">✕</button>
      <div style="font-family:var(--font-display);font-size:1.3rem;color:var(--green-deep);margin-bottom:6px;">
        🔑 Connexion
      </div>
      <p style="font-size:0.82rem;color:var(--text-mid);margin-bottom:20px;">
        Abonné·e Premium ou administratrice ? Connectez-vous ici.
      </p>
      <div class="settings-row" style="flex-direction:column;gap:8px;align-items:stretch;">
        <input type="email" class="field" id="login-email"
               placeholder="Votre email" autocomplete="email"
               onkeydown="tryLoginOnEnter(event)" />
        <input type="password" class="field" id="login-password"
               placeholder="Votre mot de passe / code Flōra"
               onkeydown="tryLoginOnEnter(event)" />
      </div>
      <div id="login-error" class="hidden" style="color:var(--red-soft);font-size:0.82rem;margin:8px 0;"></div>
      <button class="btn-primary full-width" style="margin-top:14px;" onclick="doLogin()">
        Se connecter
      </button>
      <p style="font-size:0.75rem;color:var(--text-light);text-align:center;margin-top:14px;">
        Votre code de connexion est celui reçu par email après abonnement Stripe.<br>
        Pour s'abonner → <a href="https://buy.stripe.com/eVqeVcbsX136eDj0rR9EI00" target="_blank" style="color:var(--green-mid);">4,99€/mois</a>
      </p>
    </div>
  </div>

  <!-- ================================================================
       MAIN — toutes les pages
       ================================================================ -->
  <main id="main-content">

    <!-- ============== ACCUEIL ============== -->
    <section id="page-accueil" class="page active">
      <div class="page-hero">
        <div class="hero-text">
          <h1 id="dash-greeting">Bonjour !</h1>
          <p id="dash-date"></p>
        </div>
        <div class="hero-badge" id="streak-badge">🔥 <span id="streak-count">0</span>j</div>
      </div>

      <!-- Streak animé -->
      <div class="streak-big" id="streak-big">
        <div class="streak-flame">🔥</div>
        <div class="streak-info">
          <div class="streak-count-big">0 <span style="font-size:1rem;opacity:.7">jour</span></div>
          <div class="streak-label">de suivi consécutif</div>
          <div class="streak-message">Commencez votre suivi aujourd'hui 🌱</div>
        </div>
      </div>

      <!-- Nudge journal -->
      <div id="journal-nudge" class="journal-nudge"></div>

      <!-- 4 cards principales -->
      <div class="card-grid">
        <div class="card card-journal" onclick="showPage('journal')">
          <div class="card-icon">🌙</div>
          <div class="card-body">
            <div class="card-title">Journal du jour</div>
            <div class="card-sub" id="journal-today-status">Aucune entrée aujourd'hui</div>
          </div>
          <div class="card-arrow">→</div>
        </div>
        <div class="card card-recette" id="card-recette-jour" onclick="openRecetteDuJour()">
          <div class="card-icon" id="rdj-emoji">🥗</div>
          <div class="card-body">
            <div class="card-title">Recette du jour</div>
            <div class="card-sub" id="recette-du-jour">Chargement…</div>
          </div>
          <div class="card-arrow">→</div>
        </div>
        <div class="card card-agenda" onclick="showPage('agenda')">
          <div class="card-icon">📅</div>
          <div class="card-body">
            <div class="card-title">Mon agenda</div>
            <div class="card-sub" id="agenda-today">Voir le menu du jour</div>
          </div>
          <div class="card-arrow">→</div>
        </div>
        <div class="card card-generateur" onclick="showPage('generateur')">
          <div class="card-icon">✨</div>
          <div class="card-body">
            <div class="card-title">Générateur</div>
            <div class="card-sub">Créer un menu semaine</div>
          </div>
          <div class="card-arrow">→</div>
        </div>
        <!-- Carte Suivi Douleurs (admin uniquement) -->
        <div class="card card-douleurs admin-only hidden" id="card-douleurs" onclick="showPage('douleurs')" style="background:linear-gradient(135deg, #fff1ec 0%, #ffe4d6 100%);">
          <div class="card-icon">🩺</div>
          <div class="card-body">
            <div class="card-title">Suivi douleurs</div>
            <div class="card-sub" id="douleurs-today-status">Module privé · admin</div>
          </div>
          <div class="card-arrow">→</div>
        </div>
      </div>

      <!-- Bloc repas du jour (rempli par renderTodayMealsBlock) -->
      <div id="today-meals-block" class="today-meals-block hidden">
        <div class="section-title" style="margin-top:0;">🍽️ Aujourd'hui</div>
        <div id="today-meals-list"></div>
      </div>

      <!-- Conseil SJSR rotatif -->
      <div class="conseil-sjsr" id="conseil-sjsr" onclick="nextConseil()">
        <div class="conseil-icon" id="conseil-icon">🦵</div>
        <div class="conseil-text" id="conseil-text">Chargement…</div>
        <div class="conseil-next">Suivant →</div>
      </div>

      <!-- Synthèse bien-être hebdo -->
      <div class="section-title">Ma semaine</div>
      <div class="wellbeing-chart" id="week-chart"></div>
    </section>

    <!-- ============== JOURNAL ============== -->
    <section id="page-journal" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Journal</h2>
      </div>

      <!-- Onglets : Aujourd'hui / Stats / Calendrier / Historique -->
      <div class="journal-tabs">
        <button class="jtab active" onclick="switchJTab('today', this)">Aujourd'hui</button>
        <button class="jtab" onclick="switchJTab('stats', this)">📊 Stats</button>
        <button class="jtab" onclick="switchJTab('calendrier', this)">📅 Calendrier</button>
        <button class="jtab" onclick="switchJTab('historique', this)">📜 Historique</button>
      </div>

      <!-- Onglet Aujourd'hui (rempli par renderJournalToday) -->
      <div id="jtab-today">
        <!-- Navigation date -->
        <div class="journal-date-nav">
          <button class="date-nav-btn" onclick="changeJournalDay(-1)">←</button>
          <div class="journal-date" id="journal-entry-date"></div>
          <button class="date-nav-btn" onclick="changeJournalDay(1)" id="journal-next-btn">→</button>
        </div>
        <!-- Container rempli dynamiquement -->
        <div id="journal-today-container"></div>
        <!-- Save button + confirm -->
        <button class="btn-primary full-width" onclick="saveJournal()" style="margin-top:16px;">
          💾 Enregistrer l'entrée
        </button>
        <div class="save-confirm hidden" id="save-confirm">✅ Entrée sauvegardée !</div>
      </div>

      <!-- Onglet Stats -->
      <div id="jtab-stats" class="hidden">
        <div id="stats-journal-container"></div>
      </div>

      <!-- Onglet Calendrier -->
      <div id="jtab-calendrier" class="hidden">
        <div id="calendar-journal-container"></div>
      </div>

      <!-- Onglet Historique -->
      <div id="jtab-historique" class="hidden">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <div style="font-size:0.8rem;color:var(--text-light);">
            Votre historique complet
          </div>
          <button class="btn-primary" style="padding:8px 16px;font-size:0.82rem;" onclick="exportJournalPDF()">
            📄 Exporter PDF
          </button>
        </div>
        <div id="historique-list"></div>
      </div>
    </section>

    <!-- ============== RECETTES ============== -->
    <section id="page-recettes" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Recettes & Compléments</h2>
      </div>

      <!-- Onglets principaux -->
      <div class="journal-tabs" style="margin-bottom:12px;">
        <button class="jtab active" onclick="switchRecettesTab('recettes', this)">🥗 Recettes</button>
        <button class="jtab" onclick="switchRecettesTab('complements', this)">💊 Compléments</button>
      </div>

      <!-- TAB RECETTES -->
      <div id="recettes-tab-content">
        <div class="search-bar">
          <input type="text" id="recette-search" placeholder="🔍 Rechercher une recette…" oninput="filterRecettes()" />
        </div>
        <div class="filter-chips" id="cat-filters">
          <span class="chip active" onclick="filterCat('', this)">Toutes</span>
          <span class="chip" onclick="filterCat('petit-dejeuner', this)">🌅 Petits-déj</span>
          <span class="chip" onclick="filterCat('brunch', this)">🥂 Brunch</span>
          <span class="chip" onclick="filterCat('dejeuner', this)">☀️ Déjeuners</span>
          <span class="chip" onclick="filterCat('diner', this)">🌙 Dîners</span>
          <span class="chip" onclick="filterCat('snack', this)">🍎 Snacks</span>
        </div>
        <div class="filter-chips" id="nutri-filters" style="margin-top:6px;">
          <span class="chip" onclick="filterNutri('fer', this)">🩸 Fer</span>
          <span class="chip" onclick="filterNutri('omega3', this)">🐟 Oméga-3</span>
          <span class="chip" onclick="filterNutri('magnesium', this)">💊 Magnésium</span>
          <span class="chip" onclick="filterNutri('rapide', this)">⚡ &lt; 20 min</span>
          <span class="chip" onclick="filterNutri('', this)">✕ Aucun</span>
        </div>

        <!-- Badge filtre placard actif -->
        <div id="placard-filter-badge" style="display:none;background:var(--green-pale);color:var(--green-deep);border-radius:var(--radius-md);padding:8px 14px;font-size:0.8rem;font-weight:600;margin-bottom:12px;cursor:pointer;align-items:center;gap:8px;" onclick="window._placardFilter=null;renderRecettes();">
          🗄️ <span class="placard-badge-text">Filtre placard actif</span> — Toucher pour effacer
        </div>

        <div id="recettes-grid" class="recettes-grid"></div>
      </div>

      <!-- TAB COMPLÉMENTS -->
      <div id="complements-tab-content" class="hidden">
        <div class="journal-block">
          <div class="jblock-title">💊 Compléments alimentaires SJSR / TDAH</div>
          <p style="font-size:0.82rem;color:var(--text-mid);margin-bottom:16px;">
            Basé sur les dernières recherches cliniques. Consultez toujours votre médecin avant toute supplémentation.
          </p>
        </div>
        <div id="complements-list"></div>
      </div>
    </section>

    <!-- ============== AGENDA ============== -->
    <section id="page-agenda" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Agenda alimentaire</h2>
      </div>

      <!-- Toggle vue Mois / Semaine -->
      <div class="agenda-view-toggle">
        <button class="agenda-toggle-btn active" onclick="setAgendaView('month', this)">📅 Mois</button>
        <button class="agenda-toggle-btn" onclick="setAgendaView('week', this)">📆 Semaine</button>
      </div>

      <!-- Navigation période -->
      <div class="agenda-month-nav">
        <button class="agenda-nav-btn" onclick="changeAgendaPeriod(-1)">‹</button>
        <span id="agenda-period-label" class="agenda-period-label"></span>
        <button class="agenda-nav-btn" onclick="changeAgendaPeriod(1)">›</button>
      </div>

      <!-- Container principal (rempli par renderAgendaMonth/Week) -->
      <div id="agenda-content"></div>

      <!-- Drawer du jour sélectionné -->
      <div id="agenda-day-drawer" class="hidden"></div>
    </section>

    <!-- ============== GÉNÉRATEUR ============== -->
    <section id="page-generateur" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Générateur de menus</h2>
      </div>

      <div class="journal-tabs" style="margin-bottom:20px;">
        <button class="jtab active" onclick="switchGenTab('semaine',this)">📅 Semaine</button>
        <button class="jtab" onclick="switchGenTab('mensuel',this)">📆 Plan mensuel</button>
        <button class="jtab" onclick="switchGenTab('brunch',this)">🥂 Brunch</button>
      </div>

      <!-- TAB SEMAINE -->
      <div id="gen-tab-semaine">
        <div class="gen-options">
          <div class="gen-option-row">
            <label>Durée</label>
            <select class="field" id="gen-duree">
              <option value="3">3 jours</option>
              <option value="7" selected>1 semaine</option>
              <option value="14">2 semaines</option>
            </select>
          </div>
          <div class="gen-option-row">
            <label>Priorité</label>
            <select class="field" id="gen-priorite">
              <option value="anti-inflammatoire">Anti-inflammatoire</option>
              <option value="energie">Boost énergie</option>
              <option value="sommeil">Favoriser le sommeil</option>
              <option value="digestion">Digestion douce</option>
            </select>
          </div>
        </div>
        <button class="btn-primary full-width" onclick="generateMenu()">✨ Générer mon menu</button>
        <div id="generated-menu" class="generated-menu hidden"></div>
        <div id="gen-premium-wall" class="premium-wall hidden">
          <div class="premium-icon">⭐</div>
          <h3>Fonctionnalité Premium</h3>
          <p>Générez des menus illimités et accédez à toutes les recettes anti-inflammatoires.</p>
          <button class="btn-premium" onclick="showPremium()">Essayer Premium — 4,99€/mois</button>
          <button class="btn-link" onclick="unlockDemo()">Débloquer avec un code</button>
        </div>
      </div>

      <!-- TAB PLAN MENSUEL -->
      <div id="gen-tab-mensuel" class="hidden">
        <div class="journal-block">
          <div class="jblock-title">📆 Plan mensuel</div>
          <p style="font-size:0.82rem;color:var(--text-mid);margin-bottom:16px;">
            30 jours de menus complets anti-inflammatoires SJSR. Cliquez sur une recette pour la voir.
          </p>
          <div id="plan-mensuel-content"></div>
        </div>
      </div>

      <!-- TAB BRUNCH -->
      <div id="gen-tab-brunch" class="hidden">
        <div class="journal-block">
          <div class="jblock-title">🥂 Idées Brunch du week-end</div>
          <p style="font-size:0.82rem;color:var(--text-mid);margin-bottom:16px;">
            Recettes conviviales pour un brunch en famille ou entre amis. Sans gluten, sans lactose.
          </p>
          <div id="brunch-content"></div>
          <button class="btn-primary full-width" style="margin-top:16px;" onclick="generateBrunchMenu()">
            🎲 Suggérer un brunch aléatoire
          </button>
        </div>
      </div>
    </section>

    <!-- ============== PROFIL ============== -->
    <section id="page-profil" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Mon profil</h2>
      </div>

      <div class="profil-avatar">
        <div class="avatar-circle" id="avatar-initials"></div>
        <div class="profil-name" id="profil-display-name"></div>
        <div class="profil-badge" id="profil-plan-badge">Version gratuite</div>
      </div>

      <!-- Résumé "Mes recettes" -->
      <div id="my-recipes-summary-line" style="text-align:center;font-size:0.85rem;color:var(--text-mid);margin:8px 0 16px;cursor:pointer;" onclick="showPage('mes-recettes')"></div>

      <!-- Résumé badges -->
      <div id="badges-summary-line" style="text-align:center;font-size:0.85rem;color:var(--text-mid);margin:8px 0 16px;cursor:pointer;" onclick="showPage('badges')"></div>

      <div class="settings-group">
        <div class="settings-title">Informations</div>
        <div class="settings-row">
          <label>Prénom</label>
          <input class="field inline" type="text" id="p-name" />
        </div>
        <div class="settings-row">
          <label>Objectif</label>
          <select class="field inline" id="p-goal">
            <option value="sommeil">Améliorer mon sommeil</option>
            <option value="douleur">Réduire la douleur</option>
            <option value="energie">Retrouver de l'énergie</option>
            <option value="global">Bien-être global</option>
          </select>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-title">Régime alimentaire</div>
        <label class="toggle-row">
          <span>Sans gluten</span>
          <input type="checkbox" id="p-sg" class="toggle-input" />
          <span class="toggle-slider"></span>
        </label>
        <label class="toggle-row">
          <span>Sans lactose</span>
          <input type="checkbox" id="p-sl" class="toggle-input" />
          <span class="toggle-slider"></span>
        </label>
        <label class="toggle-row">
          <span>Végétarien·ne</span>
          <input type="checkbox" id="p-sv" class="toggle-input" />
          <span class="toggle-slider"></span>
        </label>
      </div>

      <div class="settings-group">
        <div class="settings-title">Suivi</div>
        <label class="toggle-row">
          <span>Suivi du cycle menstruel</span>
          <input type="checkbox" id="p-cycle" class="toggle-input" />
          <span class="toggle-slider"></span>
        </label>
      </div>

      <div class="settings-group">
        <div class="settings-title">Abonnement</div>
        <div class="plan-card" id="plan-card">
          <div class="plan-name">Flōra Gratuit</div>
          <div class="plan-features">
            <div class="pf">✅ 40 recettes essentielles offertes</div>
            <div class="pf">✅ Journal illimité</div>
            <div class="pf">✅ Agenda 1 semaine</div>
            <div class="pf pf-locked">🔒 Bibliothèque complète (176 recettes)</div>
            <div class="pf pf-locked">🔒 Générateur illimité</div>
            <div class="pf pf-locked">🔒 Statistiques avancées</div>
          </div>
          <button class="btn-premium" onclick="showPremium()">Passer à Premium →</button>
        </div>
      </div>

      <button class="btn-primary full-width" onclick="saveProfil(this)">Enregistrer</button>
      <button class="btn-primary full-width" onclick="enableNotifications()" style="margin-bottom:8px;">
        🔔 Activer les rappels bien-être
      </button>
      <button class="btn-link full-width" style="text-align:center;padding:10px;" onclick="showPage('apropos')">
        ℹ️ À propos · CGU · Mentions légales
      </button>
      <button class="btn-danger" onclick="resetApp()">Réinitialiser l'application</button>

      <!-- Statistiques bien-être -->
      <div class="section-title" style="margin-top:24px;">📊 Mes statistiques</div>
      <div id="stats-container"></div>
    </section>

    <!-- ============== À PROPOS ============== -->
    <section id="page-apropos" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('profil')">←</button>
        <h2>À propos</h2>
      </div>
      <div class="journal-block">
        <div class="jblock-title">🌿 Flōra</div>
        <p style="font-size:0.88rem;color:var(--text-mid);line-height:1.7;margin-bottom:12px;">
          Flōra est une application de bien-être nutritionnel conçue pour les personnes vivant avec le <strong>Syndrome des Jambes Sans Repos (SJSR)</strong>, la douleur chronique, les inflammations et les profils neuroatypiques (TDAH).
        </p>
        <p style="font-size:0.88rem;color:var(--text-mid);line-height:1.7;">
          Toutes les recettes sont <strong>sans gluten · sans lactose · anti-inflammatoires</strong>, basées sur les dernières recherches en nutrition thérapeutique.
        </p>
      </div>
      <div class="journal-block">
        <div class="jblock-title">👩‍💻 Créatrice</div>
        <p style="font-size:0.88rem;color:var(--text-mid);line-height:1.7;">
          Flōra a été créée par <strong>Ketty Burel</strong>, développeuse web autodidacte et elle-même concernée par le SJSR. Conçue avec ❤️ pour la communauté SJSR / TDAH francophone.
        </p>
      </div>
      <div class="journal-block">
        <div class="jblock-title">📋 Conditions d'utilisation</div>
        <p style="font-size:0.82rem;color:var(--text-mid);line-height:1.7;margin-bottom:10px;">
          <strong>1. Objet</strong><br>
          Flōra est une application de bien-être et d'information nutritionnelle. Elle ne constitue pas un avis médical et ne remplace pas une consultation.
        </p>
        <p style="font-size:0.82rem;color:var(--text-mid);line-height:1.7;margin-bottom:10px;">
          <strong>2. Données personnelles</strong><br>
          Toutes vos données (journal, profil, agenda) sont stockées <strong>uniquement sur votre appareil</strong>. Aucune donnée n'est transmise à des serveurs tiers.
        </p>
        <p style="font-size:0.82rem;color:var(--text-mid);line-height:1.7;margin-bottom:10px;">
          <strong>3. Abonnement Premium</strong><br>
          L'abonnement Premium à 4,99€/mois est sans engagement. Résiliation possible à tout moment depuis Stripe.
        </p>
        <p style="font-size:0.82rem;color:var(--text-mid);line-height:1.7;margin-bottom:10px;">
          <strong>4. Responsabilité</strong><br>
          Les informations nutritionnelles fournies sont à titre indicatif. En cas de pathologie, consultez toujours un professionnel de santé avant de modifier votre alimentation.
        </p>
        <p style="font-size:0.82rem;color:var(--text-mid);line-height:1.7;">
          <strong>5. Contact</strong><br>
          kettyburel@gmail.com
        </p>
      </div>
      <div class="journal-block">
        <div class="jblock-title">🔒 Mentions légales</div>
        <p style="font-size:0.82rem;color:var(--text-mid);line-height:1.7;">
          Éditrice : Ketty Burel · Maisons-Alfort (94700), France<br>
          Hébergement : GitHub Pages (GitHub Inc., San Francisco, CA)<br>
          Paiements : Stripe Inc.
        </p>
      </div>
      <div style="text-align:center;padding:16px 0;color:var(--text-light);font-size:0.78rem;">
        Flōra v1.2 · Conçu avec ❤️ pour la communauté SJSR / TDAH
      </div>
    </section>

    <!-- ============== PLACARD ============== -->
    <section id="page-placard" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Mon Placard 🗄️</h2>
      </div>

      <!-- Recherche placard -->
      <div class="search-bar" style="position:relative;">
        <input type="text" id="placard-search" placeholder="🔍 Rechercher un ingrédient…" oninput="filterPlacardItems(this.value)" />
        <button id="placard-clear-btn" onclick="clearPlacardSearch()" style="display:none;position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;font-size:1.1rem;color:var(--text-light);cursor:pointer;">✕</button>
      </div>

      <!-- Bouton ajouter -->
      <button class="btn-primary full-width" style="margin-bottom:16px;" onclick="openPlacardAddModal()">
        + Ajouter un ingrédient personnalisé
      </button>

      <!-- Bouton importer un ticket (admin uniquement) -->
      <button id="btn-ticket-import" class="btn-primary full-width admin-only hidden" style="margin-bottom:16px;background:linear-gradient(135deg, #c0a878 0%, #8a6f5a 100%);" onclick="openTicketImportModal()">
        📃 Importer un ticket de caisse
      </button>

      <!-- Budget hebdo -->
      <div class="journal-block">
        <div class="jblock-title">💰 Budget hebdomadaire</div>
        <div class="budget-presets">
          <button class="budget-chip" onclick="setBudget(30)">30€</button>
          <button class="budget-chip" onclick="setBudget(50)">50€</button>
          <button class="budget-chip active" onclick="setBudget(80)">80€</button>
          <button class="budget-chip" onclick="setBudget(100)">100€</button>
        </div>
        <div class="budget-custom-row" style="margin-top:10px;">
          <input type="number" class="field inline" id="budget-input" value="80" min="10" max="300" placeholder="€" />
          <span class="budget-euro">€ / semaine</span>
        </div>
        <button class="btn-primary full-width" style="margin-top:12px" onclick="generateShoppingList()">
          🛒 Générer ma liste de courses
        </button>
      </div>

      <!-- Catégories d'ingrédients -->
      <div class="journal-block">
        <div class="jblock-title">📦 Ce que j'ai déjà</div>
        <p style="font-size:0.8rem;color:var(--text-light);margin-bottom:12px;">
          Cochez les ingrédients déjà dans votre cuisine.
        </p>
        <div id="placard-categories"></div>
        <button class="btn-primary full-width" style="margin-top:16px" onclick="filterRecettesByPlacard()">
          🌿 Voir les recettes avec mon placard
        </button>
      </div>

      <!-- Résultat liste de courses -->
      <div id="shopping-result" class="hidden">
        <div class="journal-block">
          <div class="jblock-title" style="display:flex;justify-content:space-between;align-items:center;">
            <span>🛒 Liste de courses</span>
            <span class="budget-badge" id="budget-total-badge">0€</span>
          </div>
          <div id="shopping-list-content"></div>
        </div>
        <div id="shopping-menus" class="journal-block hidden">
          <div class="jblock-title">🍽️ Menus avec ce panier</div>
          <div id="shopping-menus-content"></div>
        </div>
      </div>
    </section>

    <!-- ============== BATCH ============== -->
    <section id="page-batch" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Batch Cooking 🍳</h2>
      </div>

      <div class="batch-intro">
        <div class="batch-intro-icon">🧠</div>
        <div class="batch-intro-text">
          <strong>Mode TDAH</strong><br>
          Une session de cuisine = toute la semaine préparée.
        </div>
      </div>

      <div class="journal-block">
        <div class="jblock-title">📅 Jour de batch</div>
        <div class="sleep-chips-row">
          <span class="sleep-chip" onclick="selectSleepChip(this,'batch-day','samedi')">Samedi</span>
          <span class="sleep-chip active" onclick="selectSleepChip(this,'batch-day','dimanche')">Dimanche</span>
        </div>
      </div>

      <div class="journal-block">
        <div class="jblock-title">⏱ Temps disponible</div>
        <div class="sleep-chips-row">
          <span class="sleep-chip" onclick="selectSleepChip(this,'batch-time','1h')">1h</span>
          <span class="sleep-chip active" onclick="selectSleepChip(this,'batch-time','2h')">2h</span>
          <span class="sleep-chip" onclick="selectSleepChip(this,'batch-time','3h')">3h</span>
        </div>
      </div>

      <button class="btn-primary full-width" onclick="generateBatch()">
        ✨ Générer mon plan batch
      </button>

      <div id="batch-plan" class="hidden" style="margin-top:20px;">
        <div class="batch-progress-wrap">
          <div class="batch-progress-bar">
            <div class="batch-progress-fill" id="batch-progress-fill" style="width:0%"></div>
          </div>
          <div class="batch-progress-label" id="batch-progress-label">Étape 0 / 0</div>
        </div>
        <div id="batch-steps-container"></div>
        <div id="batch-weekly-summary" class="hidden">
          <div class="journal-block" style="background:var(--green-deep);color:var(--white);text-align:center;">
            <div style="font-size:2rem;">🎉</div>
            <div style="font-family:var(--font-display);font-size:1.1rem;margin:8px 0;">Batch terminé !</div>
            <button class="btn-primary" style="background:var(--white);color:var(--green-deep);margin-top:8px;" onclick="importBatchToAgenda()">
              📅 Importer dans l'agenda
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== INSIGHTS (optionnel — page utilisée par renderInsights si la fonction existe) ============== -->
    <section id="page-insights" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Insights — Corrélations</h2>
      </div>
      <div id="insights-container"></div>
    </section>

    <!-- ============== ÉTIREMENTS SJSR ============== -->
    <section id="page-etirements" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>Étirements SJSR</h2>
      </div>
      <div id="etirements-container"></div>
    </section>

    <!-- ============== BADGES ============== -->
    <section id="page-badges" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('profil')">←</button>
        <h2>Mes badges</h2>
      </div>
      <div id="badges-container"></div>
    </section>

    <!-- ============== MES RECETTES ============== -->
    <section id="page-mes-recettes" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('profil')">←</button>
        <h2>Mes recettes</h2>
      </div>
      <div id="my-recettes-container"></div>
    </section>

    <!-- ============== MODAL RECETTE ============== -->
    <div id="recette-modal" class="modal hidden">
      <div class="modal-overlay" onclick="closeModal()"></div>
      <div class="modal-card">
        <button class="modal-close" onclick="closeModal()">✕</button>
        <div id="modal-content"></div>
      </div>
    </div>

    <!-- ============== MODAL "MA RECETTE" (édition) ============== -->
    <div id="my-recipe-modal" class="modal hidden">
      <div class="modal-overlay" onclick="if(typeof closeMyRecipeModal==='function')closeMyRecipeModal()"></div>
      <div class="modal-card">
        <button class="modal-close" onclick="if(typeof closeMyRecipeModal==='function')closeMyRecipeModal()">✕</button>
        <div id="myr-emoji-current" style="text-align:center;font-size:2.5rem;margin-bottom:8px;">🥗</div>
        <input type="text" class="field" id="myr-nom" placeholder="Nom de la recette" />
        <select class="field" id="myr-cat">
          <option value="petit-dejeuner">Petit-déjeuner</option>
          <option value="brunch">Brunch</option>
          <option value="dejeuner" selected>Déjeuner</option>
          <option value="diner">Dîner</option>
          <option value="snack">Snack</option>
        </select>
        <div class="settings-row" style="gap:8px;">
          <input type="number" class="field inline" id="myr-temps" placeholder="Temps (min)" />
          <input type="number" class="field inline" id="myr-calories" placeholder="Calories" />
          <select class="field inline" id="myr-diff">
            <option value="facile">Facile</option>
            <option value="moyen">Moyen</option>
            <option value="difficile">Difficile</option>
          </select>
        </div>
        <textarea class="field" id="myr-ingredients" placeholder="Un ingrédient par ligne" rows="6"></textarea>
        <textarea class="field" id="myr-etapes" placeholder="Une étape par ligne" rows="6"></textarea>
        <textarea class="field" id="myr-benefices" placeholder="Bénéfices (optionnel)" rows="2"></textarea>
        <div class="settings-row" style="gap:14px;">
          <label class="toggle-row" style="flex:1;">
            <span>SG</span>
            <input type="checkbox" id="myr-tag-sg" class="toggle-input" />
            <span class="toggle-slider"></span>
          </label>
          <label class="toggle-row" style="flex:1;">
            <span>SL</span>
            <input type="checkbox" id="myr-tag-sl" class="toggle-input" />
            <span class="toggle-slider"></span>
          </label>
          <label class="toggle-row" style="flex:1;">
            <span>VG</span>
            <input type="checkbox" id="myr-tag-vg" class="toggle-input" />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div id="myr-error" class="hidden" style="color:var(--red-soft);font-size:0.82rem;margin:8px 0;"></div>
        <button class="btn-primary full-width" onclick="if(typeof saveMyRecipe==='function')saveMyRecipe()">💾 Enregistrer</button>
      </div>
    </div>

    <!-- ================================================================
         SUIVI DOULEURS (Admin uniquement)
         ================================================================ -->
    <!-- ============== SUIVI DOULEURS (Admin uniquement) ============== -->
    <section id="page-douleurs" class="page hidden">
      <div class="page-header-inner">
        <button class="back-btn" onclick="showPage('accueil')">←</button>
        <h2>🩺 Suivi douleurs</h2>
      </div>

      <p style="text-align:center;font-size:0.82rem;color:var(--text-mid);margin:-8px 0 16px;font-style:italic;padding:0 12px;">
        Module privé · données objectives pour consultation médicale
      </p>

      <!-- Onglets -->
      <div class="journal-tabs">
        <button class="jtab active" onclick="switchDouleursTab('ajout', this)">➕ Nouvelle</button>
        <button class="jtab" onclick="switchDouleursTab('historique', this)">📜 Historique</button>
        <button class="jtab" onclick="switchDouleursTab('stats', this)">📊 Stats</button>
      </div>

      <!-- TAB AJOUT -->
      <div id="dtab-ajout">
        <div class="journal-block">
          <div class="jblock-title">📅 Date et heure</div>
          <input type="datetime-local" class="field" id="dol-date" />
        </div>

        <div class="journal-block">
          <div class="jblock-title">🦵 Intensité douleur (EVA jambes 0-10)</div>
          <div id="dol-eva-scale" class="dol-eva-scale"></div>
          <div class="dol-eva-labels">
            <span>Aucune</span>
            <span>Modérée</span>
            <span>Insupportable</span>
          </div>
        </div>

        <div class="journal-block">
          <div class="jblock-title">⚡ Stress du jour : <span id="dol-stress-val">5</span>/10</div>
          <input type="range" min="1" max="10" value="5" class="dol-stress-slider" id="dol-stress" />
        </div>

        <div class="journal-block">
          <div class="jblock-title">💊 Médicaments pris</div>
          <input type="text" class="field" id="dol-meds" placeholder="Ex : Tramadol LP 150" />
        </div>

        <div class="journal-block">
          <div class="jblock-title">🏥 Action médicale</div>
          <select class="field" id="dol-action">
            <option value="">Aucune</option>
            <option value="generaliste">Généraliste</option>
            <option value="urgences">Urgences</option>
            <option value="specialiste">Spécialiste</option>
            <option value="pharmacie">Pharmacie</option>
            <option value="autre">Autre</option>
          </select>
        </div>

        <div class="journal-block">
          <div class="jblock-title">📝 Arrêt de travail (jours)</div>
          <input type="number" class="field" id="dol-arret" min="0" max="30" placeholder="0" />
        </div>

        <div class="journal-block">
          <div class="jblock-title">💭 Notes (déclencheurs, contexte)</div>
          <textarea class="field" id="dol-notes" rows="3" placeholder="Ex : crise survenue après une journée stressante..."></textarea>
        </div>

        <button class="btn-primary full-width" onclick="saveDouleur()" style="margin-top:8px;">
          💾 Enregistrer
        </button>
      </div>

      <!-- TAB HISTORIQUE -->
      <div id="dtab-historique" class="hidden">
        <div id="dol-entries-list"></div>
      </div>

      <!-- TAB STATS -->
      <div id="dtab-stats" class="hidden">
        <div id="dol-stats-grid" class="dol-stats-grid"></div>
        <div class="journal-block">
          <div class="jblock-title">📊 Évolution douleur + stress (30 derniers jours)</div>
          <svg id="dol-chart" viewBox="0 0 600 200" preserveAspectRatio="none" style="width:100%;height:200px;"></svg>
          <div style="display:flex;gap:16px;justify-content:center;margin-top:8px;font-size:0.78rem;color:var(--text-mid);">
            <span>━ Douleur EVA</span>
            <span style="color:#d4a574;">┄ Stress</span>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- ================================================================
       NAV BOTTOM
       ================================================================ -->
  <nav id="bottom-nav">
    <button class="nav-btn active" onclick="showPage('accueil')" data-page="accueil">
      <span class="nav-icon">🏠</span>
      <span class="nav-label">Accueil</span>
    </button>
    <button class="nav-btn" onclick="showPage('journal')" data-page="journal">
      <span class="nav-icon">🌙</span>
      <span class="nav-label">Journal</span>
    </button>
    <button class="nav-btn" onclick="showPage('agenda')" data-page="agenda">
      <span class="nav-icon">📅</span>
      <span class="nav-label">Agenda</span>
    </button>
    <button class="nav-btn" onclick="showPage('placard')" data-page="placard">
      <span class="nav-icon">🗄️</span>
      <span class="nav-label">Placard</span>
    </button>
    <button class="nav-btn" onclick="showPage('recettes')" data-page="recettes">
      <span class="nav-icon">🥗</span>
      <span class="nav-label">Recettes</span>
    </button>
    <button class="nav-btn" onclick="showPage('profil')" data-page="profil">
      <span class="nav-icon">👤</span>
      <span class="nav-label">Profil</span>
    </button>
  </nav>
</div>

<!-- ================================================================
     PREMIUM MODAL (hors #app pour rester accessible)
     ================================================================ -->
<div id="premium-modal" class="modal hidden">
  <div class="modal-overlay" onclick="closePremium()"></div>
  <div class="modal-card premium-modal-card">
    <button class="modal-close" onclick="closePremium()">✕</button>
    <div class="premium-header">
      <div class="premium-logo">Flōra ⭐</div>
      <h2>Passez à Premium</h2>
      <p>Tout ce dont vous avez besoin pour votre bien-être</p>
    </div>
    <div class="premium-features">
      <div class="pf-item">✅ Bibliothèque complète (176 recettes)</div>
      <div class="pf-item">✅ Nouvelles recettes chaque mois</div>
      <div class="pf-item">✅ Générateur de menus illimité</div>
      <div class="pf-item">✅ Plan mensuel détaillé</div>
      <div class="pf-item">✅ Statistiques & tendances avancées</div>
      <div class="pf-item">✅ Export journal PDF</div>
      <div class="pf-item">✅ Rappels personnalisés</div>
    </div>
    <div class="premium-price">4,99€ <span>/mois</span></div>
    <a href="https://buy.stripe.com/eVqeVcbsX136eDj0rR9EI00"
       target="_blank"
       class="btn-premium large"
       style="display:block;text-align:center;text-decoration:none;margin-top:12px;"
       onclick="closePremium()">
      💳 S'abonner — 4,99€/mois
    </a>
    <div class="stripe-badge">
      🔒 Paiement sécurisé par <strong>Stripe</strong> · Résiliation à tout moment
    </div>
    <div class="code-separator">
      <span>— ou —</span>
    </div>
    <p style="font-size:0.8rem;color:var(--text-mid);text-align:center;margin-bottom:8px;">
      Déjà abonné·e ? Entrez votre code reçu par email :
    </p>
    <div class="code-unlock">
      <input type="text" class="field" id="promo-code"
             placeholder="FLORA-XXXXXXXX"
             oninput="this.value = this.value.toUpperCase()" />
      <button class="btn-link" onclick="checkCode()">Activer</button>
    </div>
    <div id="code-error" class="code-error hidden">❌ Code invalide. Vérifiez votre email.</div>
    <div id="code-success" class="code-success hidden">✅ Premium activé ! Bienvenue 🌿</div>
  </div>
</div>

<!-- Styles spécifiques au module Suivi douleurs -->
<style>
.admin-only.hidden { display: none !important; }

.dol-eva-scale {
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  gap: 3px;
  margin-top: 4px;
  width: 100%;
  box-sizing: border-box;
}
.dol-eva-btn {
  height: 38px;
  min-width: 0;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
  font-size: 0.78rem;
  color: #2d2820;
  padding: 0;
}
.dol-eva-btn[data-val="0"], .dol-eva-btn[data-val="1"], .dol-eva-btn[data-val="2"] { background: #d4e4cf; }
.dol-eva-btn[data-val="3"], .dol-eva-btn[data-val="4"] { background: #e8d9b8; }
.dol-eva-btn[data-val="5"], .dol-eva-btn[data-val="6"] { background: #ecc89a; }
.dol-eva-btn[data-val="7"], .dol-eva-btn[data-val="8"] { background: #d99b7a; color: #fff; }
.dol-eva-btn[data-val="9"], .dol-eva-btn[data-val="10"] { background: #b85450; color: #fff; }
.dol-eva-btn.selected { transform: scale(1.15); box-shadow: 0 0 0 2px var(--green-deep, #2d4a3e); }
.dol-eva-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  color: var(--text-mid);
  margin-top: 6px;
}
.dol-stress-slider {
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  height: 8px;
  background: linear-gradient(to right, #d4e4cf, #ecc89a, #b85450);
  border-radius: 4px;
  outline: none;
}
.dol-stress-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 22px;
  height: 22px;
  background: #fff;
  border: 2px solid var(--green-deep, #2d4a3e);
  border-radius: 50%;
  cursor: pointer;
}
.dol-stress-slider::-moz-range-thumb {
  width: 22px;
  height: 22px;
  background: #fff;
  border: 2px solid var(--green-deep, #2d4a3e);
  border-radius: 50%;
  cursor: pointer;
}
.dol-entry {
  background: var(--white, #fff);
  border-left: 4px solid #7a9070;
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.dol-entry.intensity-mid { border-left-color: #d4a574; }
.dol-entry.intensity-high { border-left-color: #b85450; }
.dol-entry-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.dol-entry-date { font-size: 0.85rem; color: var(--text-mid); }
.dol-entry-eva { font-size: 1.4rem; font-weight: 600; color: var(--green-deep, #2d4a3e); }
.dol-entry-eva .max { font-size: 0.85rem; color: var(--text-mid); font-weight: 400; }
.dol-entry-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0;
  font-size: 0.78rem;
}
.dol-tag { padding: 3px 9px; border-radius: 12px; background: #f5f1ea; color: var(--text-mid); }
.dol-tag-action { background: rgba(184, 84, 80, 0.12); color: #b85450; }
.dol-tag-stress { background: rgba(212, 165, 116, 0.18); color: #8a6f3a; }
.dol-tag-med { background: rgba(122, 144, 112, 0.15); color: #5a7050; }
.dol-entry-notes {
  font-size: 0.85rem;
  color: var(--text-mid);
  font-style: italic;
  margin-top: 6px;
}
.dol-entry-actions {
  display: flex;
  gap: 6px;
  margin-top: 10px;
}
.dol-btn-small {
  padding: 6px 10px;
  font-size: 0.78rem;
  background: transparent;
  color: var(--text-mid);
  border: 1px solid #e8e0d3;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
}
.dol-btn-small:hover { background: #f5f1ea; }
.dol-btn-danger { color: #b85450; border-color: rgba(184, 84, 80, 0.3); }
.dol-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}
.dol-stat-box {
  background: var(--white, #fff);
  padding: 14px;
  border-radius: 10px;
  text-align: center;
  border: 1px solid #e8e0d3;
}
.dol-stat-num { font-size: 1.8rem; font-weight: 600; color: var(--green-deep, #2d4a3e); }
.dol-stat-label { font-size: 0.72rem; color: var(--text-mid); margin-top: 4px; }
.dol-empty {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-mid);
  font-style: italic;
}
</style>

<script src="flora_recettes.js"></script>
<script src="app.js"></script>
<script src="flora-ghibli-anim.js"></script>
</body>
</html>
