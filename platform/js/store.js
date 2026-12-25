// 모아루트 (MOA ROUTE) — 상태 저장 및 XP·퀘스트 관리 모듈

window.MOA_STORE = (() => {
  const STORAGE_KEY = 'moa_route_v2_state';

  const DEFAULT_STATE = {
    studentName: '민수 (초5)',
    studentLang: 'vi',
    uiLang: 'ko',
    activeTab: 'home',
    videoLang: 'vi',
    xp: 240,
    seeds: 12,
    streak: 5,
    completedVideos: ['ep1'],
    completedSheets: ['ws-7'],
    completedQuizzes: ['q1'],
    mindChecks: [
      {
        date: '2026-12-23',
        moodId: 'light',
        label: '마음이 가벼워요',
        emoji: '😊',
        note: '받침 퀴즈를 3개나 맞혀서 기분이 좋았어요!'
      }
    ],
    bookings: [
      {
        id: 'BK-2026-01',
        createdAt: '2026-12-22',
        serviceTitle: '부모 1:1 심층 상담',
        parentName: '응우옌 티 란 (민수 어머니)',
        studentGrade: '초등 5학년',
        homeLang: '베트남어 (Tiếng Việt)',
        mode: '화상 상담 (Zoom)',
        concern: '기초 해독 · 발표 자신감',
        status: '리포트 연동 완료'
      }
    ],
    speechSlow: true
  };

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    listeners.forEach(fn => fn(state));
  }

  function get() {
    return state;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function update(patch) {
    state = { ...state, ...patch };
    persist();
  }

  function getLevelInfo() {
    const xp = state.xp || 0;
    const level = Math.floor(xp / 150) + 1;
    const currentLevelXp = xp % 150;
    const nextLevelXp = 150;
    const titles = [
      '새싹 탐험가',
      '소리 개척자',
      '단어 수집가',
      '문장 항해사',
      '한글 루트 대장',
      '한글 마스터'
    ];
    return {
      level,
      title: titles[Math.min(level - 1, titles.length - 1)],
      xp,
      currentLevelXp,
      nextLevelXp,
      percent: Math.round((currentLevelXp / nextLevelXp) * 100)
    };
  }

  function awardXP(amount, seedBonus = 1) {
    const prevLevel = getLevelInfo().level;
    state.xp = (state.xp || 0) + amount;
    state.seeds = (state.seeds || 0) + seedBonus;
    persist();
    const newLevel = getLevelInfo().level;
    return { leveledUp: newLevel > prevLevel, newLevel };
  }

  function markVideoDone(videoId, xp = 50) {
    if (state.completedVideos.includes(videoId)) return { alreadyDone: true };
    state.completedVideos = [...state.completedVideos, videoId];
    return { alreadyDone: false, ...awardXP(xp, 2) };
  }

  function markSheetDone(sheetId, xp = 80) {
    if (state.completedSheets.includes(sheetId)) return { alreadyDone: true };
    state.completedSheets = [...state.completedSheets, sheetId];
    return { alreadyDone: false, ...awardXP(xp, 3) };
  }

  function markQuizDone(quizId, xp = 35) {
    if (state.completedQuizzes.includes(quizId)) return { alreadyDone: true };
    state.completedQuizzes = [...state.completedQuizzes, quizId];
    return { alreadyDone: false, ...awardXP(xp, 1) };
  }

  function addMindCheck(entry) {
    const today = new Date().toISOString().slice(0, 10);
    state.mindChecks = [{ date: today, ...entry }, ...state.mindChecks].slice(0, 20);
    return awardXP(70, 2);
  }

  function addBooking(booking) {
    const id = `BK-2026-${String(state.bookings.length + 1).padStart(2, '0')}`;
    const createdAt = new Date().toISOString().slice(0, 10);
    const item = { id, createdAt, status: '접수 완료', ...booking };
    state.bookings = [item, ...state.bookings];
    persist();
    return item;
  }

  function getTodayQuestStatus() {
    const today = new Date().toISOString().slice(0, 10);
    const videoDone = state.completedVideos.length >= 2;
    const gameDone = state.completedQuizzes.length >= 2;
    const sheetDone = state.completedSheets.length >= 2;
    const mindDone = state.mindChecks.some(m => m.date === today);
    const count = [videoDone, gameDone, sheetDone, mindDone].filter(Boolean).length;
    return { videoDone, gameDone, sheetDone, mindDone, count, total: 4 };
  }

  function resetDemo() {
    state = structuredClone(DEFAULT_STATE);
    persist();
  }

  return {
    get,
    subscribe,
    update,
    getLevelInfo,
    awardXP,
    markVideoDone,
    markSheetDone,
    markQuizDone,
    addMindCheck,
    addBooking,
    getTodayQuestStatus,
    resetDemo
  };
})();
