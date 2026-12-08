/* =========================================================
   Minik Adımlar 1. Sınıf — Uygulama Mantığı
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_LESSONS_KEY = 'minikAdimlar_lessons_v1';
  const STORAGE_PROGRESS_KEY = 'minikAdimlar_progress_v1';
  const STORAGE_THEME_KEY = 'minikAdamlar_theme_v1';

  const PRAISE_WORDS = [
    'Harikasın! 🌟',
    'Süpersin! 🎉',
    'Aferin sana! 👏',
    'Çok güzel bildin! ⭐',
    'Müthişsin! 🚀'
  ];

  // Uygulama Durumu
  const state = {
    lessons: [],
    progress: { stars: 0, completedIds: [] },
    filterSubject: 'all',
    filterType: 'all',
    searchQuery: '',
    activeLessonId: null,
    activeGame: 'turkce-hece',
    isSpeaking: false,
    // Oyun durumları
    syllableIndex: 0,
    syllableChosen: [],
    syllableSolved: false,
    mathProblem: null,
    mathSolved: false,
    lifeIndex: 0,
    lifeSolved: false
  };

  // DOM Referansları
  const els = {
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeToggleIcon: document.getElementById('themeToggleIcon'),
    totalStars: document.getElementById('totalStars'),
    statTotalLessons: document.getElementById('statTotalLessons'),
    statCompletedLessons: document.getElementById('statCompletedLessons'),
    countTurkce: document.getElementById('countTurkce'),
    countMatematik: document.getElementById('countMatematik'),
    countHayat: document.getElementById('countHayat'),
    lessonsGrid: document.getElementById('lessonsGrid'),
    emptyState: document.getElementById('emptyState'),
    searchInput: document.getElementById('searchInput'),
    typeSelect: document.getElementById('typeSelect'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    letterGroupsContainer: document.getElementById('letterGroupsContainer'),
    letterSpotlight: document.getElementById('letterSpotlight'),
    externalGamesGrid: document.getElementById('externalGamesGrid'),
    gameBoard: document.getElementById('gameBoard'),
    gameCountTurkce: document.getElementById('gameCountTurkce'),
    gameCountMat: document.getElementById('gameCountMat'),
    gameCountHayat: document.getElementById('gameCountHayat'),
    gamePlayerModal: document.getElementById('gamePlayerModal'),
    gamePlayerDialog: document.getElementById('gamePlayerDialog'),
    gamePlayerTitle: document.getElementById('gamePlayerTitle'),
    gamePlayerSubjectBadge: document.getElementById('gamePlayerSubjectBadge'),
    gamePlayerFrame: document.getElementById('gamePlayerFrame'),
    claimGameStarBtn: document.getElementById('claimGameStarBtn'),
    fullscreenGameBtn: document.getElementById('fullscreenGameBtn'),
    openGameNewTabBtn: document.getElementById('openGameNewTabBtn'),
    lessonModal: document.getElementById('lessonModal'),
    lessonModalBody: document.getElementById('lessonModalBody'),
    modalBadges: document.getElementById('modalBadges'),
    speakLessonBtn: document.getElementById('speakLessonBtn'),
    printLessonBtn: document.getElementById('printLessonBtn'),
    publishModal: document.getElementById('publishModal'),
    openPublishBtn: document.getElementById('openPublishBtn'),
    footerPublishBtn: document.getElementById('footerPublishBtn'),
    exportDataJsBtn: document.getElementById('exportDataJsBtn'),
    publishForm: document.getElementById('publishForm'),
    editLessonId: document.getElementById('editLessonId'),
    submitLessonBtn: document.getElementById('submitLessonBtn'),
    cancelEditBtn: document.getElementById('cancelEditBtn'),
    manageCount: document.getElementById('manageCount'),
    manageList: document.getElementById('manageList'),
    backupExportJsBtn: document.getElementById('backupExportJsBtn'),
    backupExportJsonBtn: document.getElementById('backupExportJsonBtn'),
    importJsonInput: document.getElementById('importJsonInput'),
    resetDefaultDataBtn: document.getElementById('resetDefaultDataBtn'),
    toast: document.getElementById('toast')
  };

  // Yardımcı Fonksiyonlar
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function randomPraise() {
    return PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
  }

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 3200);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function extractYouTubeEmbedUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/
    ];
    for (const regex of patterns) {
      const match = trimmed.match(regex);
      if (match && match[1]) {
        return `https://www.youtube.com/embed/${match[1]}`;
      }
    }
    return '';
  }

  // Sesli Okuma (Web Speech API - Türkçe)
  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.isSpeaking = false;
    if (els.speakLessonBtn) {
      els.speakLessonBtn.textContent = '🔊 Sesli Dinle';
    }
  }

  function speakText(text, onEndCallback) {
    if (!('speechSynthesis' in window)) {
      showToast('Tarayıcınız sesli okuma özelliğini desteklemiyor.');
      return false;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'tr-TR';
    utter.rate = 0.92;
    utter.pitch = 1.05;
    utter.onend = () => {
      state.isSpeaking = false;
      if (onEndCallback) onEndCallback();
    };
    utter.onerror = () => {
      state.isSpeaking = false;
      if (onEndCallback) onEndCallback();
    };
    state.isSpeaking = true;
    window.speechSynthesis.speak(utter);
    return true;
  }

  // Veri Yükleme ve Kaydetme
  function loadState() {
    try {
      const savedLessons = localStorage.getItem(STORAGE_LESSONS_KEY);
      if (savedLessons) {
        const parsed = JSON.parse(savedLessons);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.lessons = parsed;
        } else {
          state.lessons = structuredClone(window.INITIAL_LESSONS || []);
        }
      } else {
        state.lessons = structuredClone(window.INITIAL_LESSONS || []);
      }
    } catch {
      state.lessons = structuredClone(window.INITIAL_LESSONS || []);
    }

    try {
      const savedProgress = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        state.progress = {
          stars: Number(parsed.stars) || 0,
          completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : []
        };
      }
    } catch {
      state.progress = { stars: 0, completedIds: [] };
    }
  }

  function saveLessons() {
    localStorage.setItem(STORAGE_LESSONS_KEY, JSON.stringify(state.lessons));
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(state.progress));
  }

  function addStars(amount) {
    state.progress.stars += amount;
    saveProgress();
    updateStats();
  }

  // İstatistikleri Güncelle
  function updateStats() {
    els.totalStars.textContent = state.progress.stars;
    els.statTotalLessons.textContent = state.lessons.length;

    const validCompleted = state.progress.completedIds.filter(id =>
      state.lessons.some(l => l.id === id)
    );
    els.statCompletedLessons.textContent = validCompleted.length;

    const countBy = subj => state.lessons.filter(l => l.subject === subj).length;
    els.countTurkce.textContent = `${countBy('turkce')} içerik`;
    els.countMatematik.textContent = `${countBy('matematik')} içerik`;
    els.countHayat.textContent = `${countBy('hayat')} içerik`;
    els.manageCount.textContent = state.lessons.length;
  }

  // Ders Kartlarını Listele
  function renderLessons() {
    const q = state.searchQuery.trim().toLocaleLowerCase('tr-TR');

    const filtered = state.lessons.filter(lesson => {
      if (state.filterSubject !== 'all' && lesson.subject !== state.filterSubject) {
        return false;
      }
      if (state.filterType !== 'all' && lesson.type !== state.filterType) {
        return false;
      }
      if (q) {
        const haystack = [
          lesson.title,
          lesson.unit,
          lesson.summary,
          lesson.type,
          (window.SUBJECT_META[lesson.subject]?.label || '')
        ]
          .join(' ')
          .toLocaleLowerCase('tr-TR');
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    els.lessonsGrid.innerHTML = '';

    if (filtered.length === 0) {
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');

    filtered.forEach(lesson => {
      const meta = window.SUBJECT_META[lesson.subject] || window.SUBJECT_META.turkce;
      const isDone = state.progress.completedIds.includes(lesson.id);
      const quizCount = Array.isArray(lesson.quiz) ? lesson.quiz.length : 0;
      const hasWorksheet = Array.isArray(lesson.worksheet) && lesson.worksheet.length > 0;

      const card = document.createElement('article');
      card.className = `lesson-card subject-${lesson.subject}`;
      card.innerHTML = `
        <div class="card-top">
          <div class="card-emoji" aria-hidden="true">${escapeHtml(lesson.emoji || meta.emoji)}</div>
          <div class="card-meta-badges">
            <span class="badge ${meta.badgeClass}">${escapeHtml(meta.label)}</span>
            <span class="badge badge-neutral">${escapeHtml(lesson.type)}</span>
            ${lesson.isCustom ? '<span class="badge badge-custom">Yeni Yayın</span>' : ''}
            ${isDone ? '<span class="badge badge-done">✓ Tamamlandı</span>' : ''}
          </div>
        </div>
        <div>
          <div class="card-unit">${escapeHtml(lesson.unit)}</div>
          <h3 class="card-title">${escapeHtml(lesson.title)}</h3>
        </div>
        <p class="card-summary">${escapeHtml(lesson.summary)}</p>
        <div class="card-footer">
          <div class="card-extras">
            ${quizCount > 0 ? `<span>🎯 ${quizCount} Soru</span>` : ''}
            ${hasWorksheet ? '<span>🖨️ Çalışma Kağıdı</span>' : ''}
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-open-lesson="${escapeHtml(lesson.id)}">
            Dersi Aç →
          </button>
        </div>
      `;
      els.lessonsGrid.appendChild(card);
    });
  }

  // Ders Okuma Modalını Aç
  function openLessonModal(lessonId) {
    const lesson = state.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    stopSpeaking();
    state.activeLessonId = lesson.id;
    const meta = window.SUBJECT_META[lesson.subject] || window.SUBJECT_META.turkce;
    const isDone = state.progress.completedIds.includes(lesson.id);
    const embedUrl = extractYouTubeEmbedUrl(lesson.videoUrl);

    els.modalBadges.innerHTML = `
      <span class="badge ${meta.badgeClass}">${meta.emoji} ${escapeHtml(meta.label)}</span>
      <span class="badge badge-neutral">${escapeHtml(lesson.type)}</span>
      <span class="badge badge-neutral">${escapeHtml(lesson.unit)}</span>
    `;

    let html = `
      <div class="print-header-info">
        <span>Minik Adamlar • 1. Sınıf ${escapeHtml(meta.label)} Çalışma Kağıdı</span>
        <span>Ad Soyad: ___________________ &nbsp; Tarih: ___/___/20__</span>
      </div>

      <div class="lesson-hero-box subject-${lesson.subject}">
        <div class="lesson-hero-emoji">${escapeHtml(lesson.emoji || meta.emoji)}</div>
        <div>
          <h2 id="modalLessonTitle">${escapeHtml(lesson.title)}</h2>
          <p style="margin:0;color:var(--text-muted);font-weight:700;">${escapeHtml(lesson.summary)}</p>
        </div>
      </div>
    `;

    if (embedUrl) {
      html += `
        <div class="video-wrapper">
          <iframe src="${escapeHtml(embedUrl)}" title="${escapeHtml(lesson.title)}" allowfullscreen loading="lazy"></iframe>
        </div>
      `;
    }

    if (Array.isArray(lesson.objectives) && lesson.objectives.length > 0) {
      html += `
        <div class="lesson-block">
          <h3>🎯 Bu Derste Neler Öğreneceğiz?</h3>
          <ul class="objectives-list">
            ${lesson.objectives.map(obj => `<li>${escapeHtml(obj)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    if (Array.isArray(lesson.sections) && lesson.sections.length > 0) {
      html += `<div class="lesson-block"><h3>📘 Konu Anlatımı</h3>`;
      lesson.sections.forEach(sec => {
        html += `
          <div class="content-card">
            ${sec.heading ? `<h4>${escapeHtml(sec.heading)}</h4>` : ''}
            <p>${escapeHtml(sec.body).replace(/\n/g, '<br>')}</p>
            ${
              Array.isArray(sec.examples) && sec.examples.length > 0
                ? `<div class="example-strip">${sec.examples
                    .map(ex => `<span class="example-pill">${escapeHtml(ex)}</span>`)
                    .join('')}</div>`
                : ''
            }
          </div>
        `;
      });
      html += `</div>`;
    }

    if (Array.isArray(lesson.worksheet) && lesson.worksheet.length > 0) {
      html += `
        <div class="lesson-block">
          <h3>🖨️ Yazdırılabilir Çalışma Kağıdı</h3>
          <div class="worksheet-box">
            <ol class="worksheet-list">
              ${lesson.worksheet
                .map(
                  q => `
                <li>
                  ${escapeHtml(q)}
                  <span class="worksheet-line"></span>
                </li>
              `
                )
                .join('')}
            </ol>
          </div>
        </div>
      `;
    }

    if (Array.isArray(lesson.quiz) && lesson.quiz.length > 0) {
      html += `
        <div class="lesson-block quiz-box">
          <h3>⭐ Kendini Dene (Mini Test)</h3>
          ${lesson.quiz
            .map(
              (q, qIdx) => `
            <div class="quiz-item" data-quiz-idx="${qIdx}">
              <div class="quiz-question">${qIdx + 1}. ${escapeHtml(q.question)}</div>
              <div class="quiz-options">
                ${q.options
                  .map(
                    (opt, oIdx) => `
                  <button type="button" class="quiz-opt-btn" data-q="${qIdx}" data-o="${oIdx}">
                    ${String.fromCharCode(65 + oIdx)}) ${escapeHtml(opt)}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <div class="quiz-feedback" style="margin-top:0.5rem;font-weight:800;"></div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    html += `
      <div class="complete-bar no-print">
        <span style="font-weight:800;color:var(--text-muted);">
          ${isDone ? '🎉 Bu dersi tamamladın! İstediğin zaman tekrar edebilirsin.' : 'Dersi bitirdiğinde tamamlandı olarak işaretle ve +3 Yıldız kazan!'}
        </span>
        <button type="button" class="btn ${isDone ? 'btn-soft' : 'btn-secondary'}" id="markCompleteBtn">
          ${isDone ? '✓ Tamamlandı' : '⭐ Dersi Tamamladım (+3 Yıldız)'}
        </button>
      </div>
    `;

    els.lessonModalBody.innerHTML = html;
    openModal(els.lessonModal);

    // Quiz tıklamaları
    els.lessonModalBody.querySelectorAll('.quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.o);
        const quizItem = lesson.quiz[qIdx];
        const parent = btn.closest('.quiz-item');
        if (!quizItem || !parent || parent.dataset.answered === '1') return;

        parent.dataset.answered = '1';
        const allBtns = parent.querySelectorAll('.quiz-opt-btn');
        const feedbackEl = parent.querySelector('.quiz-feedback');
        allBtns.forEach(b => (b.disabled = true));

        if (oIdx === quizItem.correct) {
          btn.classList.add('is-correct');
          feedbackEl.style.color = '#166534';
          feedbackEl.textContent = `✅ ${randomPraise()} +1 Yıldız kazandın!`;
          addStars(1);
        } else {
          btn.classList.add('is-wrong');
          if (allBtns[quizItem.correct]) {
            allBtns[quizItem.correct].classList.add('is-correct');
          }
          feedbackEl.style.color = '#B45309';
          feedbackEl.textContent = `💡 Doğru cevap: ${quizItem.options[quizItem.correct]}`;
        }
      });
    });

    // Dersi tamamla butonu
    const completeBtn = document.getElementById('markCompleteBtn');
    if (completeBtn && !isDone) {
      completeBtn.addEventListener('click', () => {
        if (!state.progress.completedIds.includes(lesson.id)) {
          state.progress.completedIds.push(lesson.id);
          addStars(3);
          renderLessons();
          completeBtn.textContent = '✓ Tamamlandı';
          completeBtn.classList.remove('btn-secondary');
          completeBtn.classList.add('btn-soft');
          completeBtn.disabled = true;
          showToast('Tebrikler! Dersi tamamladın ve +3 Yıldız kazandın! ⭐');
        }
      });
    }
  }

  // Harf Grupları Panosu
  function renderLetterGroups() {
    const groups = window.LETTER_GROUPS || [];
    els.letterGroupsContainer.innerHTML = '';

    groups.forEach((group, gIdx) => {
      const card = document.createElement('div');
      card.className = 'letter-group-card';
      card.innerHTML = `
        <div class="letter-group-title">
          <span>${escapeHtml(group.name)}</span>
          <span>${group.letters.length} ses</span>
        </div>
        <div class="letter-tiles">
          ${group.letters
            .map(
              (item, lIdx) => `
            <button type="button" class="letter-tile" data-g="${gIdx}" data-l="${lIdx}">
              <span>${escapeHtml(item.upper)}</span>
              <small>${escapeHtml(item.lower)}</small>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      els.letterGroupsContainer.appendChild(card);
    });

    els.letterGroupsContainer.querySelectorAll('.letter-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        els.letterGroupsContainer
          .querySelectorAll('.letter-tile.active')
          .forEach(t => t.classList.remove('active'));
        tile.classList.add('active');

        const item = groups[Number(tile.dataset.g)].letters[Number(tile.dataset.l)];
        showLetterSpotlight(item);
      });
    });
  }

  function showLetterSpotlight(item) {
    els.letterSpotlight.classList.remove('hidden');
    els.letterSpotlight.innerHTML = `
      <div class="spotlight-main">
        <div class="spotlight-big-letter">${escapeHtml(item.upper)}${escapeHtml(item.lower)}</div>
        <div>
          <div class="spotlight-word">${escapeHtml(item.emoji)} ${escapeHtml(item.word)}</div>
          <div class="spotlight-syllables">
            ${item.syllables.map(s => `<span class="syllable-chip">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-publish btn-sm" id="replayLetterVoiceBtn">🔊 Tekrar Dinle</button>
    `;

    const voiceLine = `${item.upper} sesi. ${item.word}. ${item.syllables.join(', ')}.`;
    speakText(voiceLine);

    document.getElementById('replayLetterVoiceBtn').addEventListener('click', () => {
      speakText(voiceLine);
    });
  }

  // =========================================================
  // Oyun & Alıştırma Köşesi
  // =========================================================
  function updateGameTabCounts() {
    const ext = window.EXTERNAL_GAMES || { turkce: [], matematik: [], hayat: [] };
    if (els.gameCountTurkce) els.gameCountTurkce.textContent = (ext.turkce?.length || 0) + 1;
    if (els.gameCountMat) els.gameCountMat.textContent = (ext.matematik?.length || 0) + 1;
    if (els.gameCountHayat) els.gameCountHayat.textContent = (ext.hayat?.length || 0) + 1;
  }

  function renderExternalGames(subjectKey) {
    const extMap = window.EXTERNAL_GAMES || {};
    const list = extMap[subjectKey] || [];
    const meta = window.SUBJECT_META[subjectKey] || window.SUBJECT_META.turkce;

    els.externalGamesGrid.innerHTML = '';
    if (list.length === 0) return;

    list.forEach(game => {
      const card = document.createElement('article');
      card.className = `ext-game-card theme-${subjectKey}`;
      card.innerHTML = `
        <div class="ext-game-top">
          <div class="ext-game-emoji" aria-hidden="true">${escapeHtml(game.emoji || '🎮')}</div>
          <span class="badge ${meta.badgeClass}">${escapeHtml(game.tag || meta.label)}</span>
        </div>
        <h3>${escapeHtml(game.title)}</h3>
        <p>${escapeHtml(game.description)}</p>
        <div class="ext-game-actions">
          <button type="button" class="btn btn-primary btn-sm btn-play-main" data-launch-game="${escapeHtml(game.id)}" data-launch-subject="${escapeHtml(subjectKey)}">
            ▶ Oyunu Oyna
          </button>
          <a href="${escapeHtml(game.url)}" target="_blank" rel="noopener" class="btn btn-soft btn-sm" title="Yeni sekmede tam ekran aç">
            ↗
          </a>
        </div>
      `;
      els.externalGamesGrid.appendChild(card);
    });
  }

  function openExternalGame(subjectKey, gameId) {
    const list = (window.EXTERNAL_GAMES && window.EXTERNAL_GAMES[subjectKey]) || [];
    const game = list.find(g => g.id === gameId);
    if (!game) return;

    const meta = window.SUBJECT_META[subjectKey] || window.SUBJECT_META.turkce;
    els.gamePlayerSubjectBadge.className = `badge ${meta.badgeClass}`;
    els.gamePlayerSubjectBadge.textContent = `${meta.emoji} ${meta.label}`;
    els.gamePlayerTitle.textContent = `${game.emoji || '🎮'} ${game.title}`;
    els.openGameNewTabBtn.href = game.url;
    els.gamePlayerFrame.src = game.url;

    els.claimGameStarBtn.disabled = false;
    els.claimGameStarBtn.textContent = '⭐ Oynadım (+2 Yıldız)';
    els.claimGameStarBtn.dataset.claimed = '0';

    openModal(els.gamePlayerModal);
  }

  function renderActiveGame() {
    if (state.activeGame === 'turkce-hece') {
      renderExternalGames('turkce');
      renderSyllableGame();
    } else if (state.activeGame === 'mat-islem') {
      renderExternalGames('matematik');
      if (!state.mathProblem) generateMathProblem();
      renderMathGame();
    } else {
      renderExternalGames('hayat');
      renderLifeGame();
    }
  }

  // 1) Türkçe Hece Birleştirme Oyunu
  function renderSyllableGame() {
    const list = window.GAME_DATA.syllableWords;
    const item = list[state.syllableIndex % list.length];
    const bank = shuffleArray([...item.syllables, ...item.distractors]);

    state.syllableChosen = [];
    state.syllableSolved = false;

    els.gameBoard.innerHTML = `
      <div class="game-stage">
        <div class="game-board-label">⚡ Hızlı Mini Alıştırma • Hece Birleştir</div>
        <div class="game-clue-emoji">${escapeHtml(item.emoji)}</div>
        <div class="game-prompt">Resimdeki kelimenin hecelerini sırayla seç!</div>
        <div class="word-slots" id="wordSlots">
          ${item.syllables.map(() => `<div class="word-slot">?</div>`).join('')}
        </div>
        <div class="syllable-bank" id="syllableBank">
          ${bank
            .map(
              (syl, idx) =>
                `<button type="button" class="choice-btn" data-syl="${escapeHtml(syl)}" data-idx="${idx}">${escapeHtml(syl)}</button>`
            )
            .join('')}
        </div>
        <div id="syllableFeedback"></div>
        <div style="display:flex;justify-content:center;gap:0.7rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-soft btn-sm" id="clearSyllablesBtn">↺ Temizle</button>
          <button type="button" class="btn btn-primary btn-sm" id="nextSyllableBtn">Sonraki Kelime →</button>
        </div>
      </div>
    `;

    const slotsEl = document.getElementById('wordSlots');
    const feedbackEl = document.getElementById('syllableFeedback');

    function updateSlots() {
      const slots = slotsEl.querySelectorAll('.word-slot');
      slots.forEach((slot, i) => {
        if (state.syllableChosen[i]) {
          slot.textContent = state.syllableChosen[i];
          slot.classList.add('filled');
        } else {
          slot.textContent = '?';
          slot.classList.remove('filled');
        }
      });
    }

    document.querySelectorAll('#syllableBank .choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.syllableSolved || state.syllableChosen.length >= item.syllables.length) return;
        state.syllableChosen.push(btn.dataset.syl);
        btn.disabled = true;
        updateSlots();

        if (state.syllableChosen.length === item.syllables.length) {
          const formed = state.syllableChosen.join('');
          if (formed === item.word) {
            state.syllableSolved = true;
            feedbackEl.innerHTML = `<div class="game-feedback ok">✅ ${randomPraise()} Kelime: <strong>${escapeHtml(item.word)}</strong> (+1 ⭐)</div>`;
            addStars(1);
            speakText(item.word.toLocaleLowerCase('tr-TR'));
          } else {
            feedbackEl.innerHTML = `<div class="game-feedback err">🤔 “${escapeHtml(formed)}” olmadı. Temizle butonuna basıp tekrar deneyelim!</div>`;
          }
        }
      });
    });

    document.getElementById('clearSyllablesBtn').addEventListener('click', () => {
      if (state.syllableSolved) return;
      state.syllableChosen = [];
      document.querySelectorAll('#syllableBank .choice-btn').forEach(b => (b.disabled = false));
      feedbackEl.innerHTML = '';
      updateSlots();
    });

    document.getElementById('nextSyllableBtn').addEventListener('click', () => {
      state.syllableIndex = (state.syllableIndex + 1) % list.length;
      renderSyllableGame();
    });
  }

  // 2) Matematik Görsel İşlem Oyunu
  function generateMathProblem() {
    const emojis = ['🍎', '⭐', '🎈', '🌼', '🍓', '🦋'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const isAddition = Math.random() >= 0.4;
    let a, b, answer, operator;

    if (isAddition) {
      a = Math.floor(Math.random() * 7) + 1;
      b = Math.floor(Math.random() * 6) + 1;
      answer = a + b;
      operator = '+';
    } else {
      a = Math.floor(Math.random() * 6) + 4; // 4..9
      b = Math.floor(Math.random() * (a - 1)) + 1;
      answer = a - b;
      operator = '−';
    }

    const optionSet = new Set([answer]);
    while (optionSet.size < 4) {
      const offset = Math.floor(Math.random() * 7) - 3;
      const candidate = Math.max(0, answer + offset);
      optionSet.add(candidate);
    }

    state.mathProblem = {
      emoji,
      a,
      b,
      operator,
      answer,
      options: shuffleArray(Array.from(optionSet))
    };
    state.mathSolved = false;
  }

  function renderMathGame() {
    const p = state.mathProblem;
    els.gameBoard.innerHTML = `
      <div class="game-stage">
        <div class="game-board-label">⚡ Hızlı Mini Alıştırma • Görsel Toplama &amp; Çıkarma</div>
        <div class="game-prompt">
          ${p.operator === '+' ? 'Nesneleri toplayalım! Kaç tane eder?' : 'Nesneleri çıkaralım! Kaç tane kalır?'}
        </div>
        <div class="math-visual-box">
          <div class="math-group">
            ${p.emoji.repeat(p.a)}
            <small>${p.a}</small>
          </div>
          <div class="math-operator">${p.operator}</div>
          <div class="math-group">
            ${p.emoji.repeat(p.b)}
            <small>${p.b}</small>
          </div>
          <div class="math-operator">=</div>
          <div class="math-operator" id="mathAnswerSlot">?</div>
        </div>
        <div class="math-options" id="mathOptions">
          ${p.options
            .map(opt => `<button type="button" class="choice-btn" data-val="${opt}">${opt}</button>`)
            .join('')}
        </div>
        <div id="mathFeedback"></div>
        <button type="button" class="btn btn-primary btn-sm" id="nextMathBtn">Yeni Soru →</button>
      </div>
    `;

    const feedbackEl = document.getElementById('mathFeedback');
    const answerSlot = document.getElementById('mathAnswerSlot');

    document.querySelectorAll('#mathOptions .choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.mathSolved) return;
        const val = Number(btn.dataset.val);
        if (val === p.answer) {
          state.mathSolved = true;
          btn.classList.add('correct');
          answerSlot.textContent = p.answer;
          feedbackEl.innerHTML = `<div class="game-feedback ok">✅ ${randomPraise()} ${p.a} ${p.operator} ${p.b} = ${p.answer} (+1 ⭐)</div>`;
          addStars(1);
        } else {
          btn.classList.add('wrong');
          btn.disabled = true;
          feedbackEl.innerHTML = `<div class="game-feedback err">Tekrar sayıp başka bir sayı deneyelim! 💪</div>`;
        }
      });
    });

    document.getElementById('nextMathBtn').addEventListener('click', () => {
      generateMathProblem();
      renderMathGame();
    });
  }

  // 3) Hayat Bilgisi Doğru / Yanlış Oyunu
  function renderLifeGame() {
    const list = window.GAME_DATA.lifeStatements;
    const item = list[state.lifeIndex % list.length];
    state.lifeSolved = false;

    els.gameBoard.innerHTML = `
      <div class="game-stage">
        <div class="game-board-label">⚡ Hızlı Mini Alıştırma • Doğru mu, Yanlış mı?</div>
        <div class="game-clue-emoji">${escapeHtml(item.emoji)}</div>
        <div class="game-prompt">${escapeHtml(item.text)}</div>
        <div class="dy-options" id="dyOptions">
          <button type="button" class="choice-btn" data-ans="true">✅ Doğru</button>
          <button type="button" class="choice-btn" data-ans="false">❌ Yanlış</button>
        </div>
        <div id="lifeFeedback"></div>
        <button type="button" class="btn btn-primary btn-sm" id="nextLifeBtn">Sonraki Soru →</button>
      </div>
    `;

    const feedbackEl = document.getElementById('lifeFeedback');

    document.querySelectorAll('#dyOptions .choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.lifeSolved) return;
        state.lifeSolved = true;
        const userAns = btn.dataset.ans === 'true';
        const isCorrect = userAns === item.answer;

        document.querySelectorAll('#dyOptions .choice-btn').forEach(b => (b.disabled = true));
        if (isCorrect) {
          btn.classList.add('correct');
          feedbackEl.innerHTML = `<div class="game-feedback ok">⭐ ${randomPraise()} ${escapeHtml(item.explanation)} (+1 ⭐)</div>`;
          addStars(1);
        } else {
          btn.classList.add('wrong');
          feedbackEl.innerHTML = `<div class="game-feedback err">💡 ${escapeHtml(item.explanation)}</div>`;
        }
      });
    });

    document.getElementById('nextLifeBtn').addEventListener('click', () => {
      state.lifeIndex = (state.lifeIndex + 1) % list.length;
      renderLifeGame();
    });
  }

  // =========================================================
  // Öğretmen / İçerik Yayınlama ve Yönetim Paneli
  // =========================================================
  function switchAdminTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.adminTab === tabName);
    });
    document.getElementById('adminTabCreate').classList.toggle('hidden', tabName !== 'create');
    document.getElementById('adminTabManage').classList.toggle('hidden', tabName !== 'manage');
    document.getElementById('adminTabBackup').classList.toggle('hidden', tabName !== 'backup');

    if (tabName === 'manage') {
      renderManageList();
    }
  }

  function resetPublishForm() {
    els.publishForm.reset();
    els.editLessonId.value = '';
    document.getElementById('formEmoji').value = '📘';
    els.submitLessonBtn.textContent = '🚀 İçeriği Yayınla';
    els.cancelEditBtn.classList.add('hidden');
  }

  function populateEditForm(lesson) {
    els.editLessonId.value = lesson.id;
    document.getElementById('formSubject').value = lesson.subject;
    document.getElementById('formType').value = lesson.type;
    document.getElementById('formEmoji').value = lesson.emoji || '📘';
    document.getElementById('formTitle').value = lesson.title;
    document.getElementById('formUnit').value = lesson.unit;
    document.getElementById('formSummary').value = lesson.summary;

    const fullText = (lesson.sections || [])
      .map(s => (s.heading ? `${s.heading}\n${s.body}` : s.body))
      .join('\n\n');
    document.getElementById('formContent').value = fullText;
    document.getElementById('formObjectives').value = (lesson.objectives || []).join('\n');
    document.getElementById('formWorksheet').value = (lesson.worksheet || []).join('\n');
    document.getElementById('formVideoUrl').value = lesson.videoUrl || '';

    const firstQuiz = Array.isArray(lesson.quiz) && lesson.quiz[0] ? lesson.quiz[0] : null;
    document.getElementById('formQuizQ').value = firstQuiz ? firstQuiz.question : '';
    document.getElementById('formQuizA').value = firstQuiz ? firstQuiz.options[0] || '' : '';
    document.getElementById('formQuizB').value = firstQuiz ? firstQuiz.options[1] || '' : '';
    document.getElementById('formQuizC').value = firstQuiz ? firstQuiz.options[2] || '' : '';
    document.getElementById('formQuizCorrect').value = firstQuiz ? String(firstQuiz.correct) : '0';

    els.submitLessonBtn.textContent = '💾 Değişiklikleri Kaydet';
    els.cancelEditBtn.classList.remove('hidden');
    switchAdminTab('create');
  }

  function renderManageList() {
    els.manageList.innerHTML = '';
    if (state.lessons.length === 0) {
      els.manageList.innerHTML = '<p>Henüz içerik bulunmuyor.</p>';
      return;
    }

    state.lessons.forEach(lesson => {
      const meta = window.SUBJECT_META[lesson.subject] || window.SUBJECT_META.turkce;
      const row = document.createElement('div');
      row.className = 'manage-item';
      row.innerHTML = `
        <div class="manage-item-info">
          <span style="font-size:1.5rem;">${escapeHtml(lesson.emoji || meta.emoji)}</span>
          <div>
            <strong>${escapeHtml(lesson.title)}</strong>
            <div style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">
              ${escapeHtml(meta.label)} • ${escapeHtml(lesson.unit)} • ${escapeHtml(lesson.type)}
            </div>
          </div>
        </div>
        <div class="manage-item-actions">
          <button type="button" class="btn btn-soft btn-sm" data-edit-id="${escapeHtml(lesson.id)}">✏️ Düzenle</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-delete-id="${escapeHtml(lesson.id)}">🗑️ Sil</button>
        </div>
      `;
      els.manageList.appendChild(row);
    });

    els.manageList.querySelectorAll('[data-edit-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lesson = state.lessons.find(l => l.id === btn.dataset.editId);
        if (lesson) populateEditForm(lesson);
      });
    });

    els.manageList.querySelectorAll('[data-delete-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteId;
        const target = state.lessons.find(l => l.id === id);
        if (!target) return;
        if (!confirm(`“${target.title}” içeriğini silmek istediğinize emin misiniz?`)) return;

        state.lessons = state.lessons.filter(l => l.id !== id);
        saveLessons();
        updateStats();
        renderLessons();
        renderManageList();
        showToast('İçerik silindi.');
      });
    });
  }

  function handlePublishSubmit(e) {
    e.preventDefault();

    const editId = els.editLessonId.value.trim();
    const subject = document.getElementById('formSubject').value;
    const type = document.getElementById('formType').value;
    const emoji = document.getElementById('formEmoji').value.trim() || window.SUBJECT_META[subject].emoji;
    const title = document.getElementById('formTitle').value.trim();
    const unit = document.getElementById('formUnit').value.trim();
    const summary = document.getElementById('formSummary').value.trim();
    const rawContent = document.getElementById('formContent').value.trim();
    const rawObjectives = document.getElementById('formObjectives').value.trim();
    const rawWorksheet = document.getElementById('formWorksheet').value.trim();
    const videoUrl = document.getElementById('formVideoUrl').value.trim();

    const paragraphs = rawContent
      .split(/\n{2,}/)
      .map(p => p.trim())
      .filter(Boolean);

    const sections = paragraphs.map((p, idx) => ({
      heading: paragraphs.length > 1 ? `${idx + 1}. Bölüm` : 'Konu Özeti',
      body: p,
      examples: []
    }));

    const objectives = rawObjectives
      ? rawObjectives.split('\n').map(s => s.trim()).filter(Boolean)
      : [];

    const worksheet = rawWorksheet
      ? rawWorksheet.split('\n').map(s => s.trim()).filter(Boolean)
      : [];

    const qText = document.getElementById('formQuizQ').value.trim();
    const qA = document.getElementById('formQuizA').value.trim();
    const qB = document.getElementById('formQuizB').value.trim();
    const qC = document.getElementById('formQuizC').value.trim();
    const qCorrect = Number(document.getElementById('formQuizCorrect').value) || 0;

    const quiz = [];
    if (qText && qA && qB) {
      const opts = [qA, qB];
      if (qC) opts.push(qC);
      quiz.push({
        question: qText,
        options: opts,
        correct: Math.min(qCorrect, opts.length - 1)
      });
    }

    if (editId) {
      const idx = state.lessons.findIndex(l => l.id === editId);
      if (idx !== -1) {
        state.lessons[idx] = {
          ...state.lessons[idx],
          subject,
          type,
          emoji,
          title,
          unit,
          summary,
          objectives,
          sections,
          worksheet,
          videoUrl,
          quiz: quiz.length > 0 ? quiz : state.lessons[idx].quiz || []
        };
      }
      showToast('İçerik güncellendi! ✅');
    } else {
      const newLesson = {
        id: `custom-${Date.now()}`,
        subject,
        unit,
        title,
        type,
        emoji,
        summary,
        objectives,
        sections,
        worksheet,
        quiz,
        videoUrl,
        isCustom: true,
        createdAt: new Date().toISOString().slice(0, 10)
      };
      state.lessons.unshift(newLesson);
      showToast('Yeni ders içeriği yayınlandı! 🎉');
    }

    saveLessons();
    updateStats();
    renderLessons();
    resetPublishForm();
    closeModal(els.publishModal);
  }

  // Dosya İndirme (data.js & JSON)
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportAsDataJs() {
    const content = `/* Minik Adamlar 1. Sınıf — Güncel Yayın Verisi (${new Date().toLocaleDateString('tr-TR')}) */\n\n` +
      `window.SUBJECT_META = ${JSON.stringify(window.SUBJECT_META, null, 2)};\n\n` +
      `window.LETTER_GROUPS = ${JSON.stringify(window.LETTER_GROUPS, null, 2)};\n\n` +
      `window.EXTERNAL_GAMES = ${JSON.stringify(window.EXTERNAL_GAMES, null, 2)};\n\n` +
      `window.GAME_DATA = ${JSON.stringify(window.GAME_DATA, null, 2)};\n\n` +
      `window.INITIAL_LESSONS = ${JSON.stringify(state.lessons, null, 2)};\n`;

    downloadFile('data.js', content, 'application/javascript;charset=utf-8');
    showToast('data.js indirildi! Proje klasöründeki dosyayla değiştirerek kalıcı yayınlayabilirsiniz.');
  }

  function exportAsJson() {
    downloadFile(
      `birinci-sinif-icerikler-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(state.lessons, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('JSON yedeği indirildi!');
  }

  function handleImportJson(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('Geçersiz format');
        state.lessons = parsed;
        saveLessons();
        updateStats();
        renderLessons();
        renderManageList();
        showToast(`${parsed.length} ders içeriği başarıyla yüklendi!`);
      } catch {
        showToast('JSON dosyası okunamadı. Lütfen geçerli bir yedek dosyası seçin.');
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  }

  // Modal Yardımcıları
  function openModal(modalEl) {
    modalEl.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.classList.add('hidden');
    document.body.style.overflow = '';
    if (modalEl === els.lessonModal) {
      stopSpeaking();
    }
    if (modalEl === els.gamePlayerModal) {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      els.gamePlayerFrame.src = 'about:blank';
    }
  }

  // Olay Dinleyicileri
  function bindEvents() {
    // Ders sekme filtreleri
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.filterSubject = btn.dataset.subject;
        renderLessons();
      });
    });

    // Hero hızlı ders kartları
    document.querySelectorAll('[data-jump-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        const subj = btn.dataset.jumpSubject;
        const targetTab = document.querySelector(`.tab-btn[data-subject="${subj}"]`);
        if (targetTab) targetTab.click();
        document.getElementById('dersler').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Tür ve arama
    els.typeSelect.addEventListener('change', () => {
      state.filterType = els.typeSelect.value;
      renderLessons();
    });

    els.searchInput.addEventListener('input', () => {
      state.searchQuery = els.searchInput.value;
      renderLessons();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.filterSubject = 'all';
      state.filterType = 'all';
      state.searchQuery = '';
      els.searchInput.value = '';
      els.typeSelect.value = 'all';
      document.querySelector('.tab-btn[data-subject="all"]').click();
    });

    // Ders kartı açma (event delegation)
    els.lessonsGrid.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-lesson]');
      if (btn) {
        openLessonModal(btn.dataset.openLesson);
      }
    });

    // Sesli dinle & Yazdır
    els.speakLessonBtn.addEventListener('click', () => {
      if (state.isSpeaking) {
        stopSpeaking();
        return;
      }
      const lesson = state.lessons.find(l => l.id === state.activeLessonId);
      if (!lesson) return;
      const speechBody = [
        lesson.title,
        lesson.summary,
        ...(lesson.sections || []).map(s => `${s.heading || ''}. ${s.body || ''}`)
      ].join('. ');

      const started = speakText(speechBody, () => {
        els.speakLessonBtn.textContent = '🔊 Sesli Dinle';
      });
      if (started) {
        els.speakLessonBtn.textContent = '⏹️ Durdur';
      }
    });

    els.printLessonBtn.addEventListener('click', () => {
      window.print();
    });

    // Oyun geçişleri
    document.querySelectorAll('.game-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.game-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeGame = btn.dataset.game;
        renderActiveGame();
      });
    });

    // Harici HTML oyun başlatma
    els.externalGamesGrid.addEventListener('click', e => {
      const btn = e.target.closest('[data-launch-game]');
      if (btn) {
        openExternalGame(btn.dataset.launchSubject, btn.dataset.launchGame);
      }
    });

    els.claimGameStarBtn.addEventListener('click', () => {
      if (els.claimGameStarBtn.dataset.claimed === '1') return;
      els.claimGameStarBtn.dataset.claimed = '1';
      els.claimGameStarBtn.disabled = true;
      els.claimGameStarBtn.textContent = '✓ +2 Yıldız Eklendi';
      addStars(2);
      showToast('Harika oyun! +2 Yıldız kazandın! ⭐');
    });

    els.fullscreenGameBtn.addEventListener('click', () => {
      const target = els.gamePlayerDialog;
      if (!document.fullscreenElement) {
        target.requestFullscreen?.().catch(() => {
          showToast('Tam ekran açılamadı, "Yeni Sekme" ile tam sayfa açabilirsiniz.');
        });
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    // Yayınlama modalı açma
    const openPublisher = () => {
      switchAdminTab('create');
      openModal(els.publishModal);
    };
    els.openPublishBtn.addEventListener('click', openPublisher);
    els.footerPublishBtn.addEventListener('click', openPublisher);

    // Admin sekmeleri
    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab));
    });

    // Form & Yedekleme
    els.publishForm.addEventListener('submit', handlePublishSubmit);
    els.cancelEditBtn.addEventListener('click', resetPublishForm);
    els.exportDataJsBtn.addEventListener('click', exportAsDataJs);
    els.backupExportJsBtn.addEventListener('click', exportAsDataJs);
    els.backupExportJsonBtn.addEventListener('click', exportAsJson);
    els.importJsonInput.addEventListener('change', handleImportJson);

    els.resetDefaultDataBtn.addEventListener('click', () => {
      if (!confirm('Tüm yerel değişiklikler silinip başlangıç müfredatına dönülsün mü?')) return;
      localStorage.removeItem(STORAGE_LESSONS_KEY);
      state.lessons = structuredClone(window.INITIAL_LESSONS || []);
      updateStats();
      renderLessons();
      renderManageList();
      showToast('Varsayılan 1. sınıf içeriklerine dönüldü.');
    });

    // Modal kapatma
    document.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', () => {
        const target = document.getElementById(el.dataset.closeModal);
        if (target) closeModal(target);
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!els.gamePlayerModal.classList.contains('hidden')) closeModal(els.gamePlayerModal);
        if (!els.lessonModal.classList.contains('hidden')) closeModal(els.lessonModal);
        if (!els.publishModal.classList.contains('hidden')) closeModal(els.publishModal);
      }
    });
  }

  // Tema Yönetimi (Açık / Koyu Mod)
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    if (els.themeToggleIcon) {
      els.themeToggleIcon.textContent = isDark ? '☀️' : '🌙';
    }
    if (els.themeToggleBtn) {
      els.themeToggleBtn.setAttribute('aria-label', isDark ? 'Açık moda geç' : 'Koyu moda geç');
      els.themeToggleBtn.setAttribute('title', isDark ? 'Açık Moda Geç' : 'Koyu Moda Geç');
    }
  }

  function initTheme() {
    const isDarkActive = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDarkActive ? 'dark' : 'light');

    if (els.themeToggleBtn) {
      els.themeToggleBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_THEME_KEY, next);
        } catch {}
        showToast(next === 'dark' ? '🌙 Koyu mod açıldı' : '☀️ Açık mod açıldı');
      });
    }
  }

  // Başlat
  function init() {
    initTheme();
    loadState();
    updateStats();
    updateGameTabCounts();
    renderLessons();
    renderLetterGroups();
    renderActiveGame();
    bindEvents();
  }

  init();
})();
