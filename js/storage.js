// Minimal local persistence — zero accounts, zero points/scores, just clean level progress

const STORAGE_KEY = 'maths_4e3e_v2';

const DEFAULT_STATE = {
  exercisesSolved: 0,
  chapterProgress: {
    'algebre': { solved: 0, levelsDone: [] },
    'nombres': { solved: 0, levelsDone: [] },
    'equations': { solved: 0, levelsDone: [] },
    'fonctions': { solved: 0, levelsDone: [] },
    'geometrie': { solved: 0, levelsDone: [] },
    'espace': { solved: 0, levelsDone: [] },
    'stats': { solved: 0, levelsDone: [] }
  },
  prefs: {
    stepByStepDefault: true
  },
  recentLog: [] // { date, chapterId, label }
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      chapterProgress: {
        ...structuredClone(DEFAULT_STATE.chapterProgress),
        ...(parsed.chapterProgress || {})
      },
      prefs: {
        ...structuredClone(DEFAULT_STATE.prefs),
        ...(parsed.prefs || {})
      }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function resetState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveState(fresh);
  return fresh;
}

export function recordExerciseSolved(state, chapterId, levelId, label = '') {
  state.exercisesSolved += 1;
  if (!state.chapterProgress[chapterId]) {
    state.chapterProgress[chapterId] = { solved: 0, levelsDone: [] };
  }
  state.chapterProgress[chapterId].solved += 1;
  if (levelId && !state.chapterProgress[chapterId].levelsDone.includes(levelId)) {
    state.chapterProgress[chapterId].levelsDone.push(levelId);
  }
  if (label) {
    state.recentLog.unshift({
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }),
      chapterId,
      label
    });
    state.recentLog = state.recentLog.slice(0, 20);
  }
  saveState(state);
}
