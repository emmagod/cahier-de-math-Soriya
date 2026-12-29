// Main App Controller & Router — MATHS · 4e → Cap Brevet
import { loadState, saveState, resetState, recordExerciseSolved } from './storage.js';
import { generateExercise, generateSeries } from './curriculum.js';
import { mountToolsPanel } from './tools.js';
import {
  renderHomeView,
  renderChapterDetailView,
  renderFichesView,
  renderDecomposerView,
  renderLabsView,
  renderExerciseView,
  renderSeriesSummaryView,
  renderSignMemoModal,
  renderInfoModal,
  showToast
} from './ui.js';

const state = loadState();
let currentRoute = 'home'; // 'home' | 'chapter-detail' | 'decompose' | 'labs' | 'exercise' | 'summary'
let activeChapterId = 'algebre';
let activeFicheId = 'hacks';
let activeLabId = 'distributivity';
let activeSession = null;

const mainEl = document.getElementById('main-content');
const navButtons = document.querySelectorAll('.nav-item');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalSheet = document.getElementById('modal-sheet');
const toolsPanel = mountToolsPanel(document.getElementById('tools-root'));

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

function syncNav() {
  navButtons.forEach((btn) => {
    const r = btn.dataset.route;
    const isActive =
      r === currentRoute ||
      (r === 'home' && (currentRoute === 'chapter-detail' || currentRoute === 'exercise' || currentRoute === 'summary'));
    btn.classList.toggle('active', isActive);
  });
}

function openModal(html, onBind) {
  modalSheet.innerHTML = html;
  modalBackdrop.classList.remove('hidden');
  modalSheet.querySelectorAll('[data-close-modal]').forEach((b) => {
    b.addEventListener('click', closeModal);
  });
  if (onBind) onBind(modalSheet);
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
}

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

const actions = {
  navigate(route) {
    currentRoute = route;
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  openChapter(chapterId) {
    activeChapterId = chapterId;
    currentRoute = 'chapter-detail';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  openFiche(chapterId) {
    activeFicheId = chapterId || activeFicheId || 'algebre';
    currentRoute = 'fiches';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  openLab(labId) {
    activeLabId = labId;
    currentRoute = 'labs';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  startSingleLevel(chapterId, levelId) {
    activeChapterId = chapterId;
    activeSession = {
      mode: 'single',
      chapterId,
      levelId,
      exercises: [generateExercise(chapterId, levelId)],
      index: 0
    };
    currentRoute = 'exercise';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  startSeries(mode = 'algebre') {
    activeSession = {
      mode,
      chapterId: 'algebre',
      levelId: null,
      exercises: generateSeries(mode),
      index: 0
    };
    currentRoute = 'exercise';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  onSolved(ex) {
    recordExerciseSolved(state, ex.chapterId, ex.levelId, ex.badge);
  },

  nextExercise() {
    if (!activeSession) return;
    if (activeSession.mode === 'single') {
      activeSession.exercises = [generateExercise(activeSession.chapterId, activeSession.levelId)];
      activeSession.index = 0;
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (activeSession.index < activeSession.exercises.length - 1) {
      activeSession.index += 1;
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      currentRoute = 'summary';
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  },

  exitExercise(chapterId) {
    if (activeSession && activeSession.mode === 'single') {
      actions.openChapter(chapterId);
    } else {
      actions.navigate('home');
    }
  },

  savePrefs() {
    saveState(state);
  },

  openSignMemo() {
    openModal(renderSignMemoModal());
  },

  openTools(tab) {
    toolsPanel.toggle(tab);
  },

  openInfoModal() {
    openModal(renderInfoModal(state), (sheet) => {
      const resetBtn = sheet.querySelector('#btn-reset-progress');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (confirm('Remettre à zéro le suivi local sur cet appareil ?')) {
            Object.assign(state, resetState());
            closeModal();
            renderCurrentView();
            showToast('Suivi remis à zéro.');
          }
        });
      }
    });
  }
};

function renderCurrentView() {
  syncNav();
  switch (currentRoute) {
    case 'home':
      renderHomeView(mainEl, state, actions);
      break;
    case 'chapter-detail':
      renderChapterDetailView(mainEl, activeChapterId, state, actions);
      break;
    case 'fiches':
      renderFichesView(mainEl, activeFicheId, actions);
      break;
    case 'decompose':
      renderDecomposerView(mainEl, '(x - 2)(3x + 3)', actions);
      break;
    case 'labs':
      renderLabsView(mainEl, activeLabId, actions);
      break;
    case 'exercise':
      renderExerciseView(mainEl, activeSession, state, actions);
      break;
    case 'summary':
      renderSeriesSummaryView(
        mainEl,
        { count: activeSession?.exercises.length || 5, mode: activeSession?.mode || 'algebre' },
        actions
      );
      break;
    default:
      renderHomeView(mainEl, state, actions);
  }
}

document.getElementById('btn-brand').addEventListener('click', () => actions.navigate('home'));
document.getElementById('btn-top-tools').addEventListener('click', () => actions.openTools());
document.getElementById('btn-top-signs').addEventListener('click', () => actions.openSignMemo());
document.getElementById('btn-top-info').addEventListener('click', () => actions.openInfoModal());

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => actions.navigate(btn.dataset.route));
});

renderCurrentView();
