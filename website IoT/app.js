(() => {
  const course = window.IOT_COURSE;
  const storageKey = "mission-led-connectee-state-v1";

  const els = {
    home: document.querySelector("#accueil"),
    lesson: document.querySelector("#lesson"),
    completion: document.querySelector("#completion"),
    troubleshooting: document.querySelector("#troubleshooting"),
    stepNav: document.querySelector("#stepNav"),
    progressText: document.querySelector("#progressText"),
    progressBar: document.querySelector("#progressBar"),
    currentStepLabel: document.querySelector("#currentStepLabel"),
    topTroubleshootingButton: document.querySelector("#topTroubleshootingButton"),
    modal: document.querySelector("#imageModal"),
    modalImage: document.querySelector("#imageModal img"),
    modalCaption: document.querySelector("#imageModal figcaption"),
    modalClose: document.querySelector(".modal-close"),
    toast: document.querySelector("#toast"),
    stepCelebration: document.querySelector("#stepCelebration"),
    celebrationMessage: document.querySelector("#celebrationMessage"),
    siteShell: document.querySelector(".site-shell"),
    sidebar: document.querySelector(".sidebar"),
    sidebarToggle: document.querySelector("#sidebarToggle")
  };

  const state = loadState();
  let activeTroubleFilter = "Tous";
  let troubleSearch = "";
  const sidebarMedia = window.matchMedia("(max-width: 860px)");
  const celebrationMessages = [
    "Excellent départ ! Tu viens de poser la première pierre de ton objet connecté.",
    "Bravo ! Ton matériel est prêt et la mission avance.",
    "Super câblage ! Ton circuit commence à prendre vie.",
    "Compte créé ! Arduino Cloud est maintenant à ta portée.",
    "Bien joué ! Ton ESP32 a rejoint Arduino Cloud.",
    "Très bien ! Ton Thing est prêt à rassembler le projet.",
    "Parfait ! La variable led est prête à voyager dans le Cloud.",
    "Connexion configurée ! Le matériel et le Cloud se rapprochent.",
    "Agent installé ! Ton navigateur peut maintenant communiquer avec l'ESP32.",
    "Code compris ! Tu maîtrises maintenant la logique du projet.",
    "Téléversement réussi ! Ton ESP32 est prêt à agir.",
    "Dashboard prêt ! Le contrôle est entre tes mains.",
    "Commande mobile réussie ! Ton objet est vraiment connecté.",
    "Beau travail ! Tu sais maintenant vérifier ton projet avec méthode.",
    "Mission accomplie ! Tu as construit ton premier objet connecté."
  ];

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return {
        view: saved.view ?? "home",
        currentStep: Number.isInteger(saved.currentStep) ? saved.currentStep : 0,
        completed: Array.isArray(saved.completed) ? saved.completed : [],
        checks: saved.checks && typeof saved.checks === "object" ? saved.checks : {},
        quiz: saved.quiz && typeof saved.quiz === "object" ? saved.quiz : {}
      };
    } catch {
      return { view: "home", currentStep: 0, completed: [], checks: {}, quiz: {} };
    }
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function completedSet() {
    return new Set(state.completed);
  }

  function isStepUnlocked(index) {
    if (index === 0) return true;
    return completedSet().has(course.steps[index - 1].id);
  }

  function isStepComplete(stepId) {
    return completedSet().has(stepId);
  }

  function progressPercent() {
    return Math.round((state.completed.length / course.steps.length) * 100);
  }

  function updateProgress() {
    const percent = progressPercent();
    els.progressText.textContent = `${percent} %`;
    els.progressBar.style.width = `${percent}%`;

    if (state.view === "complete") {
      els.currentStepLabel.textContent = "Parcours terminé";
    } else if (state.view === "lesson") {
      els.currentStepLabel.textContent = `Étape ${state.currentStep + 1} sur ${course.steps.length}`;
    } else {
      els.currentStepLabel.textContent = "Accueil";
    }
  }

  function renderNav() {
    els.stepNav.innerHTML = course.steps
      .map((step, index) => {
        const complete = isStepComplete(step.id);
        const unlocked = isStepUnlocked(index);
        const active = state.view === "lesson" && state.currentStep === index;
        const stateText = complete ? "terminé" : active ? "en cours" : unlocked ? "prêt" : "verrouillé";
        const stateClass = complete ? "done" : active ? "current" : unlocked ? "ready" : "locked";
        return `
          <button
            type="button"
            class="${active ? "is-active" : ""} ${complete ? "is-complete" : ""} ${!unlocked ? "is-locked" : ""}"
            data-action="go-step"
            data-step-index="${index}"
            ${unlocked ? "" : "disabled"}
            aria-label="Étape ${index + 1}: ${escapeHtml(step.title)} - ${stateText}"
          >
            <span class="nav-meta">
              <span>Étape ${index + 1}</span>
              <span class="state-pill ${stateClass}">${stateText}</span>
            </span>
            <span class="nav-title">${escapeHtml(step.title)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderHome() {
    const materialCards = course.meta.materials
      .map((item) => {
        const media = item.image
          ? `<button type="button" data-action="open-image" data-image-src="${item.image}" data-image-alt="${escapeHtml(item.alt || item.name)}" data-image-caption="${escapeHtml(item.name)}">
              <img src="${item.image}" alt="${escapeHtml(item.alt || item.name)}" loading="lazy" />
            </button>`
          : `<div class="no-image" aria-hidden="true">${escapeHtml(item.quantity)}</div>`;
        return `
          <article class="material-card">
            ${media}
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <span>Quantité : ${escapeHtml(item.quantity)}</span>
            </div>
          </article>
        `;
      })
      .join("");

    els.home.innerHTML = `
      <div class="hero">
        <div>
          <p class="eyebrow">${escapeHtml(course.meta.level)}</p>
          <h1 class="hero-title">
            <span>Allume une LED</span>
            <span>depuis ton</span>
            <span>téléphone</span>
          </h1>
          <p class="hero-copy">${escapeHtml(course.meta.subtitle)}</p>
          <p class="hero-copy"><strong>Résultat final :</strong> ${escapeHtml(course.meta.finalResult)}</p>
          <div class="hero-actions">
            <button class="primary-button" type="button" data-action="start-course">Commencer le projet</button>
            <button class="secondary-button" type="button" data-action="jump-troubleshooting">Voir le dépannage</button>
          </div>
          <div class="hero-metrics" aria-label="Informations du parcours">
            <div class="metric"><span>Niveau</span><strong>${escapeHtml(course.meta.difficulty)}</strong></div>
            <div class="metric"><span>Durée estimée</span><strong>${escapeHtml(course.meta.duration)}</strong></div>
            <div class="metric"><span>Étapes</span><strong>${course.steps.length} modules</strong></div>
          </div>
        </div>
        <div class="circuit-stage" aria-label="${escapeHtml(course.meta.flow)}">
          <span class="flow-line" aria-hidden="true"></span>
          <div class="device-node device-phone"><span>Mobile</span><strong>Switch ON/OFF</strong></div>
          <div class="device-node device-cloud"><span>Cloud</span><strong>Variable led</strong></div>
          <div class="device-node device-board"><span>ESP32</span><strong>GPIO 4</strong></div>
          <div class="device-node device-led"><div class="led-bulb" aria-hidden="true"></div><strong>LED</strong></div>
        </div>
      </div>

      <div class="section-grid">
        <section class="info-section">
          <h2>Compétences acquises</h2>
          <ul class="skill-list">${course.meta.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul>
        </section>
        <section class="info-section">
          <h2>Logiciels</h2>
          <ul class="plain-list">${course.meta.software.map((item) => `<li>${linkify(escapeHtml(item))}</li>`).join("")}</ul>
        </section>
      </div>

      <section class="info-section" style="margin-top: 18px">
        <h2>Matériel nécessaire</h2>
        <div class="material-grid">${materialCards}</div>
      </section>
    `;
  }

  function linkify(text) {
    return text.replace(
      /(https:\/\/[^\s.]+(?:\.[^\s.]+)+)/g,
      '<a href="$1" target="_blank" rel="noreferrer">$1</a>'
    );
  }

  function renderLesson() {
    const step = course.steps[state.currentStep];
    const index = state.currentStep;
    const checkValues = state.checks[step.id] || [];
    const complete = isStepComplete(step.id);
    const quizStatus = state.quiz[step.id];
    const nextLabel = index === course.steps.length - 1 ? "Terminer le parcours" : complete ? "Continuer" : "Étape terminée";
    const showTroubleshooting = index < course.steps.length - 2;

    els.lesson.innerHTML = `
      <header class="lesson-header">
        <div>
          <span class="step-count">Étape ${index + 1} / ${course.steps.length}</span>
          <h2>${escapeHtml(step.title)}</h2>
          <p class="hero-copy">${escapeHtml(step.intro)}</p>
        </div>
        <aside class="objective-box">
          <span>Objectif</span>
          <p>${escapeHtml(step.objective)}</p>
          <p><strong>Durée :</strong> ${escapeHtml(step.duration)}</p>
        </aside>
      </header>

      <div class="lesson-layout">
        ${renderKeyPoints(step)}
        ${hasInstructionImages(step) ? "" : renderImages(step.images, step.imageTitle)}
        ${renderInstructions(step)}
        ${renderTables(step.tables)}
        ${renderCode(step)}
        ${renderCodeExplanation(step)}
        ${renderCallout(step.attention)}
        ${renderTips(step.troubleshooting)}
        ${renderChallengeList(step.challengeList)}
        ${renderQuiz(step, quizStatus)}
        ${renderChecklist(step, checkValues)}
        <div class="badge-card ${complete ? "show" : ""}">
          <strong>${escapeHtml(step.badge || "Étape validée")}</strong>
          <p>Cette étape est terminée et la suivante est déverrouillée.</p>
        </div>
        <div class="lesson-actions">
          <button class="nav-button" type="button" data-action="previous-step">${index === 0 ? "Retour à l'accueil" : "Étape précédente"}</button>
          <div>
            ${showTroubleshooting ? '<button class="secondary-button" type="button" data-action="jump-troubleshooting">Dépannage</button>' : ""}
            <button class="primary-button" type="button" data-action="complete-step">${nextLabel}</button>
          </div>
        </div>
        <p class="step-message" id="stepMessage" aria-live="polite"></p>
      </div>
    `;
  }

  function renderKeyPoints(step) {
    if (!step.keyPoints?.length) return "";
    return `
      <section class="content-block">
        <h3>À retenir</h3>
        <ul class="plain-list">${step.keyPoints.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
    `;
  }

  function hasInstructionImages(step) {
    return Object.values(step.instructionImageMap || {}).some((imageRefs) => imageRefs?.length);
  }

  function renderImages(images = [], title = "Captures et montage") {
    if (!images.length) return "";
    return `
      <section class="content-block">
        <h3>${escapeHtml(title)}</h3>
        <div class="image-grid">
          ${renderImageCards(images)}
        </div>
      </section>
    `;
  }

  function renderImageCards(images = []) {
    return images
      .map(
        (image) => `
          <figure class="image-card">
            <button type="button" data-action="open-image" data-image-src="${image.src}" data-image-alt="${escapeHtml(image.alt)}" data-image-caption="${escapeHtml(image.caption)}">
              <img src="${image.src}" alt="${escapeHtml(image.alt)}" loading="lazy" />
            </button>
            <figcaption>${escapeHtml(image.caption)}</figcaption>
          </figure>
        `
      )
      .join("");
  }

  function resolveInstructionImages(step, instructionIndex) {
    const imageRefs = step.instructionImageMap?.[instructionIndex + 1] || [];
    return imageRefs.map((imageNumber) => step.images?.[imageNumber - 1]).filter(Boolean);
  }

  function renderInstructionImages(images = []) {
    if (!images.length) return "";
    return `
      <div class="instruction-media">
        ${images
          .map(
            (image) => `
              <figure class="instruction-image">
                <button type="button" data-action="open-image" data-image-src="${image.src}" data-image-alt="${escapeHtml(image.alt)}" data-image-caption="${escapeHtml(image.caption)}">
                  <img src="${image.src}" alt="${escapeHtml(image.alt)}" loading="lazy" />
                </button>
                <figcaption>${escapeHtml(image.caption)}</figcaption>
              </figure>
            `
          )
          .join("")}
      </div>
    `;
  }

  function renderInstructions(step) {
    const instructions = step.instructions || [];
    if (!instructions.length) return "";
    return `
      <section class="content-block">
        <h3>Instructions pas à pas</h3>
        <ol class="instruction-list">
          ${instructions
            .map(
              (item, index) => `
                <li>
                  <span class="instruction-text">${escapeHtml(item)}</span>
                  ${renderInstructionImages(resolveInstructionImages(step, index))}
                </li>
              `
            )
            .join("")}
        </ol>
      </section>
    `;
  }

  function renderTables(tables = []) {
    if (!tables.length) return "";
    return tables
      .map(
        (table) => `
          <section class="content-block">
            <h3>${escapeHtml(table.title)}</h3>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>${table.headers.map((head) => `<th>${escapeHtml(head)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${table.rows
                    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
      )
      .join("");
  }

  function renderCode(step) {
    if (!step.code) return "";
    const code = course[step.code.contentKey] || "";
    return `
      <section class="content-block">
        <h3>${escapeHtml(step.code.title)}</h3>
        <div class="code-card">
          <div class="code-toolbar">
            <strong>${escapeHtml(step.code.language)}</strong>
            <button class="copy-button" type="button" data-action="copy-code" data-code-key="${step.code.contentKey}">Copier le code</button>
          </div>
          <pre><code>${highlightCode(code)}</code></pre>
        </div>
      </section>
    `;
  }

  function highlightCode(code) {
    let source = escapeHtml(code);
    const stash = [];
    const hold = (pattern, cls) => {
      source = source.replace(pattern, (match) => {
        const id = stash.push({ cls, match }) - 1;
        return `@@TOKEN_${id}@@`;
      });
    };

    hold(/\/\*[\s\S]*?\*\//g, "token-comment");
    hold(/\/\/.*$/gm, "token-comment");
    hold(/"[^"\n]*"/g, "token-string");
    source = source
      .replace(/\b(#include|const|int|void|if|else|return)\b/g, '<span class="token-keyword">$1</span>')
      .replace(/\b(HIGH|LOW|OUTPUT|true|false)\b/g, '<span class="token-constant">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="token-number">$1</span>');
    stash.forEach((token, index) => {
      source = source.replace(`@@TOKEN_${index}@@`, `<span class="${token.cls}">${token.match}</span>`);
    });
    return source;
  }

  function renderCodeExplanation(step) {
    if (!step.codeExplanation) return "";
    return `
      <section class="content-block">
        <h3>Explication du code ligne par ligne</h3>
        <div class="explain-grid">
          ${course.codeExplanation
            .map(
              (item) => `
                <article class="explain-item">
                  <code>${escapeHtml(item.instruction)}</code>
                  <p>${escapeHtml(item.role)}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderCallout(callout) {
    if (!callout) return "";
    return `
      <section class="callout">
        <strong>Attention - ${escapeHtml(callout.title)}</strong>
        <p>${escapeHtml(callout.text)}</p>
      </section>
    `;
  }

  function renderTips(tips = []) {
    if (!tips.length) return "";
    return `
      <section class="content-block">
        <h3>Conseils de dépannage</h3>
        <ul class="tips-list">${tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}</ul>
      </section>
    `;
  }

  function renderChallengeList(challenges = []) {
    if (!challenges.length) return "";
    return `
      <section class="content-block">
        <h3>Défis pour aller plus loin</h3>
        <ul class="challenge-list">${challenges.map((challenge) => `<li>${escapeHtml(challenge)}</li>`).join("")}</ul>
      </section>
    `;
  }

  function renderQuiz(step, quizStatus) {
    if (!step.quiz) return "";
    let selectedIndex = -1;
    if (quizStatus?.answerText) {
      selectedIndex = step.quiz.choices.findIndex((choice) => choice.text === quizStatus.answerText);
    }
    if (selectedIndex < 0 && quizStatus?.correct) {
      selectedIndex = step.quiz.choices.findIndex((choice) => choice.correct);
    }
    if (selectedIndex < 0 && Number.isInteger(quizStatus?.selected)) {
      selectedIndex = quizStatus.selected;
    }

    return `
      <section class="content-block quiz-card">
        <h3>Quiz de validation</h3>
        <p>${escapeHtml(step.quiz.question)}</p>
        <div class="quiz-options">
          ${step.quiz.choices
            .map((choice, index) => {
              const selected = selectedIndex === index;
              const cls = selected ? (choice.correct ? "correct" : "incorrect") : "";
              return `
                <button class="choice-button ${cls}" type="button" data-action="answer-quiz" data-choice-index="${index}">
                  ${escapeHtml(choice.text)}
                </button>
              `;
            })
            .join("")}
        </div>
        <div class="quiz-feedback">${selectedIndex >= 0 ? escapeHtml(step.quiz.choices[selectedIndex].feedback) : ""}</div>
      </section>
    `;
  }

  function renderChecklist(step, checkValues) {
    return `
      <section class="content-block">
        <h3>Checklist de validation</h3>
        <div class="checklist">
          ${step.checklist
            .map(
              (item, index) => `
                <label class="check-row">
                  <input type="checkbox" data-action="toggle-check" data-check-index="${index}" ${checkValues[index] || isStepComplete(step.id) ? "checked" : ""} />
                  <span>${escapeHtml(item)}</span>
                </label>
              `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderCompletion() {
    const confetti = Array.from({ length: 84 }, (_, index) => {
      const colors = ["#37e6ff", "#70fff0", "#ff9f2e", "#64f29a", "#b48cff"];
      const left = Math.round(Math.random() * 100);
      const speed = (2.4 + Math.random() * 2.6).toFixed(2);
      const delay = (Math.random() * 2.2).toFixed(2);
      const drift = Math.round(-90 + Math.random() * 180);
      const color = colors[index % colors.length];
      return `<span class="confetti" style="left:${left}%;--speed:${speed}s;--delay:${delay}s;--drift:${drift}px;background:${color}"></span>`;
    }).join("");

    els.completion.innerHTML = `
      <div class="confetti-layer" aria-hidden="true">${confetti}</div>
      <div class="completion-panel">
        <div>
          <p class="eyebrow">Mission accomplie</p>
          <h2>Félicitations, ton premier objet connecté fonctionne !</h2>
          <p>Tu as relié un circuit réel, un programme ESP32, une variable Arduino Cloud et une commande mobile.</p>
          <h3>Compétences validées</h3>
          <ul class="skill-list">${course.meta.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul>
          <p class="completion-creator">Créé par : Mohamed Rayen Borgi</p>
          <div class="hero-actions">
            <button class="primary-button" type="button" data-action="review-steps">Revoir les étapes</button>
            <button class="secondary-button" type="button" data-action="reset-progress">Recommencer</button>
          </div>
        </div>
        <div class="big-led" aria-label="LED virtuelle allumée"></div>
      </div>
      <section class="feedback-section" aria-labelledby="feedbackTitle">
        <div>
          <p class="eyebrow">Votre avis compte</p>
          <h3 id="feedbackTitle">Aidez-nous à améliorer ce parcours</h3>
          <p>Visitez notre formulaire et partagez votre expérience en quelques instants.</p>
        </div>
        <a
          class="primary-button feedback-button"
          href="https://forms.gle/kUY2KVY7VR1gboUR6"
          target="_blank"
          rel="noreferrer"
        >Donner mon avis</a>
      </section>
    `;
  }

  function renderTroubleshootingShell() {
    const categories = ["Tous", ...new Set(course.troubleshooting.map((item) => item.category))];
    els.troubleshooting.innerHTML = `
      <div class="troubleshooting-head">
        <div>
          <p class="eyebrow">Dépannage</p>
          <h2>Problème → cause → solution</h2>
        </div>
        <div class="search-box">
          <label for="troubleSearch">Rechercher une erreur</label>
          <input id="troubleSearch" type="search" value="${escapeHtml(troubleSearch)}" placeholder="Ex. OFFLINE, BOOT, Wi-Fi, Switch" />
        </div>
      </div>
      <div class="filters">
        ${categories
          .map(
            (category) => `
              <button class="filter-button ${category === activeTroubleFilter ? "active" : ""}" type="button" data-action="filter-trouble" data-filter="${escapeHtml(category)}">
                ${escapeHtml(category)}
              </button>
            `
          )
          .join("")}
      </div>
      <div class="problem-grid" id="problemGrid"></div>
    `;
    updateTroubleshootingResults();
  }

  function updateTroubleshootingResults() {
    const grid = document.querySelector("#problemGrid");
    if (!grid) return;

    const query = troubleSearch.trim().toLowerCase();
    const items = course.troubleshooting.filter((item) => {
      const inCategory = activeTroubleFilter === "Tous" || item.category === activeTroubleFilter;
      const haystack = [item.category, item.problem, ...item.causes, ...item.solutions].join(" ").toLowerCase();
      return inCategory && (!query || haystack.includes(query));
    });

    grid.innerHTML = items.length
      ? items
          .map(
            (item) => `
              <article class="problem-card">
                <span class="category">${escapeHtml(item.category)}</span>
                <h3>${escapeHtml(item.problem)}</h3>
                <h4>Causes possibles</h4>
                <ul>${item.causes.map((cause) => `<li>${escapeHtml(cause)}</li>`).join("")}</ul>
                <h4>Solutions</h4>
                <ul>${item.solutions.map((solution) => `<li>${escapeHtml(solution)}</li>`).join("")}</ul>
              </article>
            `
          )
          .join("")
      : `<p class="empty-state">Aucun résultat pour cette recherche.</p>`;
  }

  function render() {
    const troubleshootingHidden =
      state.view === "complete" ||
      (state.view === "lesson" && state.currentStep >= course.steps.length - 2);

    renderNav();
    updateProgress();
    els.home.hidden = state.view !== "home";
    els.lesson.hidden = state.view !== "lesson";
    els.completion.hidden = state.view !== "complete";
    els.troubleshooting.hidden = troubleshootingHidden;
    els.topTroubleshootingButton.hidden = troubleshootingHidden;

    if (state.view === "home") renderHome();
    if (state.view === "lesson") renderLesson();
    if (state.view === "complete") renderCompletion();
    if (!troubleshootingHidden) renderTroubleshootingShell();
  }

  function startCourse() {
    state.view = "lesson";
    state.currentStep = nextAvailableStep();
    saveState();
    render();
    scrollToTop();
  }

  function nextAvailableStep() {
    const firstIncomplete = course.steps.findIndex((step) => !isStepComplete(step.id));
    return firstIncomplete === -1 ? course.steps.length - 1 : firstIncomplete;
  }

  function goToStep(index) {
    if (!isStepUnlocked(index)) {
      showToast("Cette étape est encore verrouillée.");
      return;
    }
    state.view = "lesson";
    state.currentStep = index;
    saveState();
    render();
    closeMobileMenu();
    scrollToTop();
  }

  function previousStep() {
    if (state.currentStep === 0) {
      state.view = "home";
    } else {
      state.currentStep -= 1;
    }
    saveState();
    render();
    scrollToTop();
  }

  function completeCurrentStep() {
    const step = course.steps[state.currentStep];
    const completedStepIndex = state.currentStep;
    const alreadyComplete = isStepComplete(step.id);
    const checksReady = alreadyComplete || areChecksComplete(step);
    const quizReady = alreadyComplete || !step.quiz || state.quiz[step.id]?.correct;
    const message = document.querySelector("#stepMessage");

    if (!checksReady) {
      if (message) message.textContent = "Valide tous les points de la checklist avant de continuer.";
      showToast("Checklist incomplète.");
      return;
    }

    if (!quizReady) {
      if (message) message.textContent = "Réponds correctement au quiz pour déverrouiller la suite.";
      showToast("Quiz à valider.");
      return;
    }

    if (!alreadyComplete) {
      state.completed.push(step.id);
      state.checks[step.id] = step.checklist.map(() => true);
    }

    if (state.currentStep === course.steps.length - 1) {
      state.view = "complete";
    } else {
      state.currentStep += 1;
      state.view = "lesson";
    }

    saveState();
    render();
    scrollToTop();
    if (!alreadyComplete) showStepCelebration(completedStepIndex);
  }

  function areChecksComplete(step) {
    const checks = state.checks[step.id] || [];
    return step.checklist.every((_, index) => Boolean(checks[index]));
  }

  function toggleCheck(index, checked) {
    const step = course.steps[state.currentStep];
    const checks = state.checks[step.id] || [];
    checks[index] = checked;
    state.checks[step.id] = checks;
    saveState();
  }

  function answerQuiz(choiceIndex) {
    const step = course.steps[state.currentStep];
    const choice = step.quiz.choices[choiceIndex];
    state.quiz[step.id] = { selected: choiceIndex, answerText: choice.text, correct: Boolean(choice.correct) };
    saveState();
    renderLesson();
    if (choice.correct) {
      showToast("Bonne réponse.");
    }
  }

  async function copyCode(key, button) {
    const text = course[key] || "";
    let copied = fallbackCopy(text);

    try {
      if (!copied && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (copied) {
      button.textContent = "Code copié";
      showToast("Code copié dans le presse-papiers.");
      window.setTimeout(() => {
        button.textContent = "Copier le code";
      }, 1600);
    } else {
      showToast("La copie automatique n'a pas fonctionné.");
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  function openImage(src, alt, caption) {
    els.modalImage.src = src;
    els.modalImage.alt = alt;
    els.modalCaption.textContent = caption || alt;
    els.modal.setAttribute("aria-hidden", "false");
    els.modalClose.focus();
  }

  function closeImage() {
    els.modal.setAttribute("aria-hidden", "true");
    els.modalImage.src = "";
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  function showStepCelebration(stepIndex) {
    const message = celebrationMessages[stepIndex] || "Bravo ! Continue, tu progresses très bien.";
    window.clearTimeout(showToast.timer);
    els.toast.classList.remove("show");
    els.stepCelebration.classList.remove("show");
    els.stepCelebration.setAttribute("aria-hidden", "false");
    els.celebrationMessage.textContent = message;
    void els.stepCelebration.offsetWidth;
    els.stepCelebration.classList.add("show");

    window.clearTimeout(showStepCelebration.timer);
    showStepCelebration.timer = window.setTimeout(() => {
      els.stepCelebration.classList.remove("show");
      els.stepCelebration.setAttribute("aria-hidden", "true");
    }, 4000);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpTroubleshooting() {
    els.troubleshooting.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetProgress() {
    const ok = window.confirm("Recommencer le parcours depuis le début ?");
    if (!ok) return;
    state.view = "home";
    state.currentStep = 0;
    state.completed = [];
    state.checks = {};
    state.quiz = {};
    saveState();
    render();
    scrollToTop();
  }

  function reviewSteps() {
    state.view = "lesson";
    state.currentStep = 0;
    saveState();
    render();
    scrollToTop();
  }

  function updateSidebarToggle(open) {
    els.sidebarToggle.setAttribute("aria-expanded", String(open));
    els.sidebarToggle.setAttribute("aria-label", open ? "Masquer le menu des étapes" : "Afficher le menu des étapes");
  }

  function toggleSidebar() {
    if (sidebarMedia.matches) {
      els.siteShell.classList.remove("sidebar-collapsed");
      const open = els.sidebar.classList.toggle("open");
      updateSidebarToggle(open);
      return;
    }

    els.sidebar.classList.remove("open");
    const collapsed = els.siteShell.classList.toggle("sidebar-collapsed");
    updateSidebarToggle(!collapsed);
  }

  function closeMobileMenu() {
    if (!sidebarMedia.matches) return;
    els.sidebar.classList.remove("open");
    updateSidebarToggle(false);
  }

  function syncSidebarToViewport() {
    els.sidebar.classList.remove("open");

    if (sidebarMedia.matches) {
      els.siteShell.classList.remove("sidebar-collapsed");
      updateSidebarToggle(false);
      return;
    }

    updateSidebarToggle(!els.siteShell.classList.contains("sidebar-collapsed"));
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const action = target.dataset.action;
    if (action === "start-course") startCourse();
    if (action === "go-step") goToStep(Number(target.dataset.stepIndex));
    if (action === "previous-step") previousStep();
    if (action === "complete-step") completeCurrentStep();
    if (action === "answer-quiz") answerQuiz(Number(target.dataset.choiceIndex));
    if (action === "copy-code") copyCode(target.dataset.codeKey, target);
    if (action === "open-image") openImage(target.dataset.imageSrc, target.dataset.imageAlt, target.dataset.imageCaption);
    if (action === "jump-troubleshooting") jumpTroubleshooting();
    if (action === "reset-progress") resetProgress();
    if (action === "review-steps") reviewSteps();
    if (action === "filter-trouble") {
      activeTroubleFilter = target.dataset.filter;
      renderTroubleshootingShell();
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-action='toggle-check']")) {
      toggleCheck(Number(target.dataset.checkIndex), target.checked);
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "troubleSearch") {
      troubleSearch = event.target.value;
      updateTroubleshootingResults();
    }
  });

  els.sidebarToggle.addEventListener("click", toggleSidebar);
  sidebarMedia.addEventListener?.("change", syncSidebarToViewport);
  els.modalClose.addEventListener("click", closeImage);
  els.modal.addEventListener("click", (event) => {
    if (event.target === els.modal) closeImage();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeImage();
      closeMobileMenu();
    }
  });

  syncSidebarToViewport();
  render();
})();
