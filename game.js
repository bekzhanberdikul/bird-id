"use strict";
// Серия дней и задания дня, альбом птиц, значки.
// Функции вызываются из app.js и пользуются его данными (stats, history, daily, badges).

/* ---------- Серия дней и задания дня ---------- */

const DAILY_TASKS = [
  { id: "ten", goal: 10, reward: 30 },  // верные ответы за день
  { id: "run", goal: 5, reward: 20 },   // верные ответы подряд в одном раунде
  { id: "mode", goal: 5, reward: 20 },  // верные ответы в режиме дня
];

const dayKey = (date = new Date()) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
function yesterdayKey() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return dayKey(date);
}
// Режим дня меняется по кругу.
function modeOfDay() {
  const now = new Date();
  const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
  const modes = Object.keys(MODES);
  return modes[day % modes.length];
}

// С наступлением нового дня задания начинаются заново.
function today() {
  if (daily.day !== dayKey()) {
    daily.day = dayKey();
    daily.progress = {};
  }
  return daily;
}

// Возвращает задания, выполненные этим ответом; награда сразу идёт в опыт.
function countAnswer(mode, ok, run) {
  const progress = today().progress;
  const done = [];
  for (const task of DAILY_TASKS) {
    const before = progress[task.id] || 0;
    if (before >= task.goal || !ok) continue;
    let value = before;
    if (task.id === "ten") value++;
    else if (task.id === "run") value = Math.max(before, run);
    else if (mode === modeOfDay()) value++;
    progress[task.id] = Math.min(value, task.goal);
    if (progress[task.id] >= task.goal) {
      xp += task.reward;
      done.push(task);
    }
  }
  save("daily", daily);
  if (done.length) save("xp", xp);
  return done;
}

// День засчитывается, когда раунд пройден до конца.
function markPlayed() {
  const state = today();
  if (state.last === state.day) return;
  state.streak = state.last === yesterdayKey() ? state.streak + 1 : 1;
  state.last = state.day;
  state.best = Math.max(state.best, state.streak);
  save("daily", daily);
}

// Серия жива, если играли сегодня или вчера.
const currentStreak = () => (daily.last === dayKey() || daily.last === yesterdayKey() ? daily.streak : 0);

const taskText = (task) => tr("tasks")[task.id].replace("{0}", task.goal).replace("{1}", modeName(modeOfDay()));

function dailyPanel() {
  const progress = today().progress;
  const streak = currentStreak();
  const hint = daily.last === dayKey() ? "streakDone" : streak ? "streakKeep" : "streakStart";
  return el("div", { class: "panel daily" },
    el("h2", {}, tr("daily")),
    el("div", { class: "row" },
      el("b", { class: "flame" + (streak ? "" : " off") }, "🔥 " + tr("dayStreak", streak)),
      el("span", { class: "muted small" }, tr(hint))),
    ...DAILY_TASKS.map((task) => {
      const value = progress[task.id] || 0;
      const complete = value >= task.goal;
      return el("div", { class: "task" },
        el("div", { class: "row small" },
          el("span", {}, (complete ? "✅ " : "") + taskText(task)),
          el("b", {}, complete ? `+${task.reward} ⭐` : `${value}/${task.goal}`)),
        meter(value, task.goal));
    }));
}

const meter = (value, goal) =>
  el("div", { class: "meter" }, el("i", { style: `width:${Math.min(100, (value / goal) * 100)}%` }));

/* ---------- Статус вида в Казахстане ---------- */

// Данные из kzstatus.js (tools/make_kzstatus.py): только факты о встречаемости, без текста книги.
const STATUS_ORDER = ["r", "b", "p", "w", "s"];

function statusBlock(bird) {
  const status = KZSTATUS[bird.latin];
  if (!status) return null;
  let rows;
  if (status.u) rows = [el("p", {}, tr("statusUnconfirmed"))];
  else if (status.e) rows = [el("p", {}, tr("statusExtinct"))];
  else {
    rows = STATUS_ORDER.filter((kind) => status[kind]).map((kind) =>
      el("div", { class: "row" }, el("span", {}, tr("statusKinds")[kind]), el("b", {}, tr("statusLevels")[status[kind]])));
    if (status.v) rows.unshift(el("p", {}, tr("statusVagrant")));
  }
  return el("div", { class: "species status" }, ...rows, el("div", { class: "credit" }, tr("statusSource")));
}

/* ---------- Гнездование ---------- */

// Срок вроде «конец февраля»; для казахского и английского — «ақпан соңы», «late February».
function nestDate([month, part]) {
  const name = tr("nestMonths")[month - 1];
  const word = tr("nestParts")[part];
  if (!word) return name;
  return settings.lang === "ru" ? `${word} ${name}` : settings.lang === "en" ? `${word} ${name}` : `${name} ${word}`;
}

// Факты из nestfacts.js: строки «Обитание», «Гнездо», «Яиц в кладке» и так далее.
function nestRowsOf(facts) {
  const list = (codes, vocab) => codes.map((c) => tr(vocab)[c]).filter(Boolean).join(", ");
  const rows = [];
  if (facts.h) rows.push(["h", list(facts.h, "nestHabitat") + (facts.alt ? ` (${tr("nestAlt", facts.alt)})` : "")]);
  if (facts.n) rows.push(["n", list(facts.n, "nestSite") + (facts.col ? `, ${tr("nestColony")}` : "")]);
  if (facts.e) rows.push(["e", facts.e[0] === facts.e[1] ? String(facts.e[0]) : `${facts.e[0]}–${facts.e[1]}`]);
  if (facts.i) rows.push(["i", `${facts.i[0] === facts.i[1] ? facts.i[0] : facts.i.join("–")} ${tr("nestDays")}`]);
  if (facts.a) {
    const [from, to] = facts.a;
    rows.push(["a", nestDate(from) + (from[0] === to[0] && from[1] === to[1] ? "" : ` – ${nestDate(to)}`)]);
  }
  return rows;
}

// Для части видов — короткий текст из nests.js, для остальных — строки из nestfacts.js.
function nestBlock(bird) {
  const text = NESTS[bird.latin]?.[settings.lang];
  const facts = NESTFACTS[bird.latin];
  if (!text && !facts) return null;
  const body = text ? [text] : nestRowsOf(facts).map(([key, value]) =>
    el("div", { class: "nest-row" }, el("span", { class: "muted" }, tr("nestRows")[key]), el("span", {}, value)));
  return el("div", {},
    el("h2", {}, tr("nesting")),
    el("div", { class: "species" }, ...body, el("div", { class: "credit" }, tr("nestSource"))));
}

/* ---------- Пролёт и обитание (для видов без данных о гнездовании) ---------- */

const range = ([from, to]) => nestDate(from) + (from[0] === to[0] && from[1] === to[1] ? "" : ` – ${nestDate(to)}`);

// Данные из kzmoves.js (tools/make_moves.py, книга Wassink 2025).
function moveBlock(bird) {
  const facts = KZMOVES[bird.latin];
  if (!facts) return null;
  const rows = [];
  if (facts.h) {
    const places = facts.h.map((c) => tr("nestHabitat")[c]).filter(Boolean).join(", ");
    rows.push([tr("nestRows").h, places + (facts.alt ? ` (${tr("nestAlt", facts.alt)})` : "")]);
  }
  if (facts.s) rows.push([tr("moveSpring"), range(facts.s)]);
  if (facts.a) rows.push([tr("moveAutumn"), range(facts.a)]);
  // Залётные виды: сколько раз отмечены в Казахстане и в какие годы.
  if (facts.r) {
    rows.push([tr("recCount"), String(facts.r)]);
    rows.push([tr("recYears"), facts.y[0] === facts.y[1] ? String(facts.y[0]) : `${facts.y[0]}–${facts.y[1]}`]);
  }
  if (!rows.length) return null;
  return el("div", {},
    el("h2", {}, tr(facts.r ? "recTitle" : "moveTitle")),
    el("div", { class: "species" },
      ...rows.map(([label, value]) => el("div", { class: "nest-row" }, el("span", { class: "muted" }, label), el("span", {}, value))),
      el("div", { class: "credit" }, tr("statusSource"))));
}

/* ---------- Значки ---------- */

// Карточка птицы открыта, если её хотя бы раз угадали.
const collected = (bird) => stats[bird.latin]?.right > 0;
const cardCount = (group) => BIRDS.filter((b) => collected(b) && (!group || b.group === group)).length;
const finished = () => history.filter((r) => !r.replay && r.total >= 10);

const BADGES = [
  { id: "first", icon: "🐣", goal: 1, value: () => cardCount() },
  { id: "cards25", icon: "🃏", goal: 25, value: () => cardCount() },
  { id: "cards100", icon: "📚", goal: 100, value: () => cardCount() },
  { id: "cardsAll", icon: "👑", goal: BIRDS.length, value: () => cardCount() },
  { id: "raptors", icon: "🦅", goal: 20, value: () => cardCount("Хищные птицы и соколы") },
  { id: "waterfowl", icon: "🦆", goal: 15, value: () => cardCount("Гусеобразные") },
  { id: "waders", icon: "🌊", goal: 25, value: () => cardCount("Кулики, чайки и крачки") },
  { id: "owls", icon: "🦉", goal: 8, value: () => cardCount("Совы") },
  { id: "passerines", icon: "🐦", goal: 50, value: () => cardCount("Воробьиные") },
  { id: "voice", icon: "🎧", goal: 25,
    value: () => history.filter((r) => r.mode === "sound").reduce((n, r) => n + r.right, 0) },
  { id: "run", icon: "⚡", goal: 10, value: () => bestRun },
  { id: "perfect", icon: "🎯", goal: 1, value: () => finished().filter((r) => r.right === r.total).length },
  { id: "expert", icon: "🧠", goal: 1,
    value: () => finished().filter((r) => r.level === "expert" && r.right / r.total >= .9).length },
  { id: "days3", icon: "📅", goal: 3, value: () => daily.best },
  { id: "days7", icon: "🏆", goal: 7, value: () => daily.best },
];

// Возвращает значки, полученные только что. Полученный значок остаётся до сброса результатов.
function checkBadges() {
  const earned = BADGES.filter((b) => !badges[b.id] && b.value() >= b.goal);
  for (const badge of earned) badges[badge.id] = Date.now();
  if (earned.length) save("badges", badges);
  return earned;
}

const badgeTitle = (badge) => tr("badgeList")[badge.id][0];

/* ---------- Всплывающие сообщения ---------- */

function toast(text) {
  let box = document.querySelector(".toasts");
  if (!box) {
    box = el("div", { class: "toasts", role: "status" });
    document.body.append(box);
  }
  const node = el("div", { class: "toast" }, text);
  box.append(node);
  setTimeout(() => node.remove(), 3500);
}

function announce(tasks, earned) {
  for (const task of tasks) toast(tr("taskDone", task.reward));
  for (const badge of earned) toast(`${badge.icon} ${tr("badgeNew", badgeTitle(badge))}`);
  if (tasks.length || earned.length) confetti(50);
}

/* ---------- Альбом ---------- */

// Маленькая копия фото: Викисклад отдаёт стандартные ширины, в том числе 330 точек.
const thumbOf = (url) => url.replace(/\/(lossy-page1-)?960px-/, "/$1330px-");

function albumTile(bird, group) {
  const number = el("span", { class: "number" }, String(BIRDS.indexOf(bird) + 1));
  if (!collected(bird)) {
    return el("div", { class: "tile locked", role: "img", "aria-label": tr("locked") },
      number, el("span", { class: "mystery" }, "?"));
  }
  const info = PHOTOS[bird.latin];
  let picture = el("span", { class: "mystery" }, "🐦");
  if (info) {
    picture = el("img", { src: thumbOf(info.url), alt: "", loading: "lazy", crossorigin: "anonymous" });
    // Если уменьшенной копии нет, берём обычную.
    picture.addEventListener("error", () => { picture.src = info.url; }, { once: true });
  }
  // Авторы фото и лицензии указаны в карточке вида, которая открывается по нажатию.
  return el("button", { class: "tile", onclick: () => card(bird, () => album(group)) },
    number, picture, el("span", { class: "name" }, nameOf(bird)));
}

function album(group = null) {
  game = null;
  const back = group ? () => album() : home;
  const birds = group ? BIRDS.filter((b) => b.group === group) : BIRDS;
  const have = cardCount(group);
  show(
    el("div", { class: "top" }, el("button", { onclick: back }, tr(group ? "back" : "home")),
      el("b", {}, group ? groupName(group) : tr("albumTitle"))),
    el("p", { class: "center" }, el("b", {}, tr("albumCount", have, birds.length))),
    meter(have, birds.length),
    el("p", { class: "muted small center" }, tr("albumHint")),
    group
      ? el("button", { class: "primary", onclick: () => {
        settings.group = group; settings.scope = "all"; save("settings", settings); home();
      } }, tr("playGroup"))
      : null,
    group
      ? el("div", { class: "album" }, ...birds.map((b) => albumTile(b, group)))
      : el("div", { class: "list" }, ...groups.map((g) => {
        const total = BIRDS.filter((b) => b.group === g).length;
        return el("button", { onclick: () => album(g) },
          el("div", { class: "row" }, el("span", {}, groupName(g)),
            el("span", { class: "muted small" }, `${cardCount(g)} / ${total}`)),
          meter(cardCount(g), total));
      })),
    group ? null : tabbar("album"));
  onKey = (event) => { if (event.key === "Escape") back(); };
}

function badgeScreen() {
  game = null;
  show(
    el("div", { class: "top" }, el("button", { onclick: home }, tr("home")), el("b", {}, tr("badgesTitle"))),
    el("p", { class: "center" }, el("b", {}, tr("badgeCount", Object.keys(badges).length, BADGES.length))),
    el("div", { class: "badge-grid" }, ...BADGES.map((badge) => {
      const done = Boolean(badges[badge.id]);
      const value = done ? badge.goal : Math.min(badge.value(), badge.goal);
      return el("div", { class: "medal" + (done ? " done" : "") },
        el("span", { class: "emoji", "aria-hidden": "true" }, badge.icon),
        el("b", {}, badgeTitle(badge)),
        el("span", { class: "small" }, tr("badgeList")[badge.id][1]),
        meter(value, badge.goal),
        el("span", { class: "small" }, done ? "✅" : `${value} / ${badge.goal}`));
    })),
    tabbar("badges"));
  onKey = (event) => { if (event.key === "Escape") home(); };
}
