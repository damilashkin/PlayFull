// PlayFuel — стартовое состояние.
// При первом запуске (чистый localStorage) приложение стартует пустым:
// пользователь создаёт реальный профиль и команду с нуля.
// tips — справочный контент базы знаний (не демо-данные).

export function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Виды спорта для витрины тренировок
// poster — путь к локальному SVG или URL фото (по желанию)
export const sportCategories = [
  { id: 'football', name: 'Футбол', icon: '⚽', tagline: 'Дриблинг, пас, удар', g1: '#16a34a', g2: '#052e16', pattern: 'pitch', poster: '' },
  { id: 'basketball', name: 'Баскетбол', icon: '🏀', tagline: 'Бросок, ведение, защита', g1: '#f97316', g2: '#3b1206', pattern: 'court', poster: '' },
  { id: 'volleyball', name: 'Волейбол', icon: '🏐', tagline: 'Приём, подача, блок', g1: '#0ea5e9', g2: '#082744', pattern: 'net', poster: '' },
  { id: 'hockey', name: 'Хоккей', icon: '🏒', tagline: 'Катание, бросок, ОФП', g1: '#38bdf8', g2: '#0b1b3a', pattern: 'ice', poster: '' },
  { id: 'athletics', name: 'Лёгкая атлетика', icon: '🏃', tagline: 'Спринт, старт, темп', g1: '#eab308', g2: '#2b1a02', pattern: 'track', poster: '' },
  { id: 'weightlifting', name: 'Тяжёлая атлетика', icon: '🏋️', tagline: 'Рывок, толчок, база', g1: '#ef4444', g2: '#3a0a0a', pattern: 'bars', poster: '' },
  { id: 'swimming', name: 'Плавание', icon: '🏊', tagline: 'Кроль, брасс, дыхание', g1: '#06b6d4', g2: '#03283a', pattern: 'waves', poster: '' },
  { id: 'fullbody', name: 'Все группы мышц', icon: '💪', tagline: 'Фуллбоди за 20 минут', g1: '#a855f7', g2: '#2a0a4a', pattern: 'grid', poster: '' },
  { id: 'outdoor', name: 'Тренировка на улице', icon: '🌳', tagline: 'Парк, лестницы, кардио', g1: '#22c55e', g2: '#0a2a16', pattern: 'sun', poster: '' },
  { id: 'workout', name: 'Воркаут', icon: '🤸', tagline: 'Турник, брусья, выход силой', g1: '#84cc16', g2: '#1c2405', pattern: 'bars2', poster: '' },
  { id: 'match-demos', name: 'Демо-матчи и игры', icon: '🎬', tagline: 'Записи игр и разбор эпизодов', g1: '#9333ea', g2: '#1e1b4b', pattern: 'grid', poster: '' }
];

export const defaultState = {
  currentUser: null,
  selectedPlayerId: null,

  // Хранилище команд: тренер ведёт несколько команд,
  // activeTeamId — команда, с которой сейчас идёт работа
  activeTeamId: null,
  teams: [],

  // Профили создаются при первом входе (реальные пользователи)
  users: [],

  foodLogs: [],
  activityLogs: [],

  // Тренировки и события добавляет тренер — стартово пусто
  workouts: [],
  events: [],

  // Чат пуст до первого сообщения
  messages: [],

  // Новости загружаются из живых RSS-лент; при отсутствии сети — пусто
  news: [],

  notifications: [],

  // База знаний (справочный контент)
  tips: [
    { id: 't1', category: 'Питание', title: 'Вода до тренировки', content: 'Выпивайте 300-500 мл воды за 30 минут до тренировки. Это улучшает гидратацию и снижает риск спазмов.' },
    { id: 't2', category: 'Питание', title: 'Белок после нагрузки', content: 'В течение 30-60 минут после тренировки употребите 20-40 г белка для восстановления мышц.' },
    { id: 't3', category: 'Тренировки', title: 'Разминка обязательна', content: 'Пропуск разминки повышает риск травм на 40%. Уделяйте ей не менее 5-10 минут.' },
    { id: 't4', category: 'Тренировки', title: 'Прогрессия нагрузки', content: 'Увеличивайте веса или объём не более чем на 10% в неделю, чтобы избежать перетренированности.' },
    { id: 't5', category: 'Восстановление', title: 'Сон и рост мышц', content: 'Большая часть восстановления происходит во сне. Старайтесь спать 7-9 часов.' },
    { id: 't6', category: 'Кардио', title: 'Частота пульса', content: 'Для жиросжигания держите пульс в зоне 60-70% от максимального (220 минус возраст).' }
  ]
};

export let state = { ...defaultState };

export function loadState() {
  try {
    const raw = localStorage.getItem('playfuel_state');
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...defaultState, ...parsed };
      if (!Array.isArray(state.teams)) state.teams = [];
      if (!Array.isArray(state.users)) state.users = [];
      if (!Array.isArray(state.messages)) state.messages = [];
      if (!Array.isArray(state.workouts)) state.workouts = [];
      if (!Array.isArray(state.events)) state.events = [];
      if (!Array.isArray(state.foodLogs)) state.foodLogs = [];
      if (!Array.isArray(state.activityLogs)) state.activityLogs = [];
      if (!Array.isArray(state.news)) state.news = [];
      if (state.activeTeamId && !state.teams.find(t => t.id === state.activeTeamId)) {
        state.activeTeamId = state.teams.length ? state.teams[0].id : null;
      }
    }
  } catch (e) {}
  recalcGoals();
}

export function saveState() {
  try {
    const toSave = { ...state };
    delete toSave.currentUser;
    delete toSave.selectedPlayerId;
    localStorage.setItem('playfuel_state', JSON.stringify(toSave));
    // Сессия «Запомнить меня» — хранится отдельно, обновляется при каждом входе
    if (state.currentUser) {
      try {
        localStorage.setItem('playfuel_session', JSON.stringify({ userId: state.currentUser.id, teamId: state.activeTeamId || state.currentUser.teamId }));
      } catch (e) {}
    }
  } catch (e) {}
}

export function loadSession() {
  try {
    const raw = localStorage.getItem('playfuel_session');
    if (!raw) return null;
    const s = JSON.parse(raw);
    const user = state.users.find(u => u.id === s.userId);
    const team = state.teams.find(t => t.id === s.teamId);
    if (!user || !team) return null;
    return { user, team };
  } catch (e) { return null; }
}

export function clearSession() {
  try { localStorage.removeItem('playfuel_session'); } catch (e) {}
}

export function resetState() {
  try {
    localStorage.removeItem('playfuel_state');
    localStorage.removeItem('playfuel_session');
  } catch (e) {}
  state = JSON.parse(JSON.stringify(defaultState));
  recalcGoals();
}

export function recalcGoals() {
  state.users.forEach(u => {
    if (u.role !== 'player') return;
    const bmr = u.gender === 'male'
      ? 10 * u.weight + 6.25 * u.height - 5 * u.age + 5
      : 10 * u.weight + 6.25 * u.height - 5 * u.age - 161;
    let factor = 1.55;
    if (u.goal === 'loss') factor = 1.35;
    if (u.goal === 'gain') factor = 1.75;
    u.goalCalories = Math.round(bmr * factor);
  });
}

recalcGoals();
