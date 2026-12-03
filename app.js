"use strict";

const MODES = { photo: "📷", sound: "🎵", clue: "🔎", latin: "📜" };

const app = document.getElementById("app");
const byLatin = new Map(BIRDS.map((b) => [b.latin, b]));
const groups = [...new Set(BIRDS.map((b) => b.group))];

// Хранилище может быть недоступно (приватное окно): игра работает и без него.
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem("birdid." + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem("birdid." + key, JSON.stringify(value)); } catch {}
}

const settings = { level: "normal", length: 10, group: "all", scope: "all", effects: true, lang: "ru", ...load("settings", {}) };
if (!STRINGS[settings.lang]) settings.lang = "ru";
const stats = load("stats", {});   // latin -> { right, wrong, due }
const best = load("best", {});
const history = load("history", []); // законченные раунды, новые в начале
// Очки опыта. Тем, кто играл раньше, засчитываем прошлые верные ответы.
let xp = load("xp", Object.values(stats).reduce((n, s) => n + s.right * 10, 0));
// Серия дней, значки и самая длинная серия верных ответов (см. game.js).
const daily = { day: "", progress: {}, streak: 0, best: 0, last: "", ...load("daily", {}) };
const badges = load("badges", {});
let bestRun = load("bestRun", 0);
let game = null;
let onKey = null;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
    else if (name === "class") node.className = value;
    else if (value !== false && value != null) node.setAttribute(name, value);
  }
  node.append(...children.filter((c) => c != null && c !== false));
  return node;
}

function show(...nodes) {
  onKey = null;
  // Убранный с экрана плеер сам не замолкает.
  for (const audio of app.querySelectorAll("audio")) audio.pause();
  app.replaceChildren(...nodes.filter(Boolean)); // иначе пустые блоки выводятся словом "null"
  document.body.classList.toggle("has-tabs", Boolean(app.querySelector(".tabbar")));
  window.scrollTo(0, 0);
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ---------- Язык ---------- */

// Строка на выбранном языке; {0}, {1} заменяются значениями.
function tr(key, ...values) {
  const value = STRINGS[settings.lang][key];
  return typeof value === "string" ? value.replace(/\{(\d)\}/g, (_, i) => values[i]) : value;
}
const modeName = (mode) => tr("modes")[mode][0];
const modeTitle = (mode) => `${MODES[mode]} ${modeName(mode)}`;
const groupName = (group) => tr("groups")[group] || group;

// Казахского названия нет примерно у сотни видов: тогда показываем русское.
function nameOf(bird) {
  if (settings.lang === "en") return bird.en;
  return (settings.lang === "kk" && bird.kk) || bird.ru;
}
// Второе название под латинским.
const otherName = (bird) => (settings.lang === "en" ? "" : bird.en);

const TEXTS = { kk: TEXTS_KK, ru: TEXTS_RU, en: TEXTS_EN };

// В приметах из Википедии прячем названия птицы, иначе они подсказывают ответ.
function mask(text, bird) {
  let result = text.replace(/\s*\([^()]*[A-Z][a-z]+ [a-z]+[^()]*\)/g, "");
  const names = [bird.ru, bird.kk, bird.en, bird.latin].filter(Boolean).map((n) => n.replace(/[()]/g, " "));
  const stems = new Set();
  for (const name of names) {
    const words = name.split(/[\s\-]+/).filter((w) => w.length > 2);
    // Последнее слово — само «имя» (цапля, heron), в латыни прячем оба.
    for (const word of name === bird.latin ? words : words.slice(-1)) {
      stems.add(word.length > 5 ? word.slice(0, -2) : word.length > 3 ? word.slice(0, -1) : word);
    }
  }
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const hide = (pattern) => { result = result.replace(new RegExp(`(?<![\\p{L}])${pattern}`, "giu"), "•••"); };
  // Сначала название целиком, в любом регистре и падеже: «красношейной поганки», «black-necked grebe».
  for (const name of names) {
    const words = name.split(/[\s\-]+/).filter(Boolean);
    if (words.length > 1) {
      hide(words.map((w) => escape(w.length > 4 ? w.slice(0, -2) : w) + "[\\p{L}]*").join("[\\s\\-]+"));
    }
  }
  for (const stem of stems) hide(escape(stem) + "[\\p{L}]*");
  return result.replace(/•••([\s\-]+•••)+/g, "•••");
}

// Отрывок годится в приметы, только если в нём есть хотя бы два признака внешности.
const LOOKS = {
  ru: /окраск|оперени|длина|размер|голов|клюв|крыл|хвост|брюх|спин|груд|горл|ног[аи]|лап|цвет|бур|сер[ыоа]|чёрн|черн|бел|рыж|жёлт|желт|красн/giu,
  en: /plumage|colou?r|brown|gr[ae]y|black|white|\bred|yellow|\bbill|beak|\bhead|wing|\btail|breast|belly|upperparts|underparts|throat|\blegs?\b|\blength|\d ?cm/giu,
  kk: /түсі|реңі|басы|тұмсығ|қанат|құйры|бауыр|арқасы|аяғы|аяқ|мойны|қара|(?<![\p{L}])ақ(?![\p{L}])|қоңыр|сары|сұр|қызыл|дене|мөлшер|салмағ|ұзындығ/giu,
};
// Отрывки о гнёздах и яйцах — не приметы, даже если в них названы цвета.
const NESTING = {
  ru: /гнезд|гнёзд|кладк|яиц|яйц|насижив/iu,
  en: /\bnests?\b|\beggs?\b|clutch|incubat/iu,
  kk: /(?<![\p{L}])ұя|жұмыртқа|балапан/iu,
};
const looksLikeDescription = (text) =>
  !NESTING[settings.lang].test(text) && (text.match(LOOKS[settings.lang]) || []).length >= 2;

// Приметы: для 88 видов на русском есть написанные вручную, остальное — из Википедии.
const clueCache = new Map();
function clueOf(bird) {
  const key = settings.lang + bird.latin;
  if (!clueCache.has(key)) {
    let clue = settings.lang === "ru" && bird.clue ? { text: bird.clue } : null;
    const wiki = TEXTS[settings.lang][bird.latin];
    if (!clue && wiki?.look && looksLikeDescription(wiki.look)) {
      const text = mask(wiki.look, bird);
      // Если спрятано слишком много, по остатку птицу не узнать.
      if (text.replaceAll("•••", "").length >= 60 && text.split("•••").length <= 5) {
        clue = { text, full: wiki.look, page: wiki.page };
      }
    }
    clueCache.set(key, clue);
  }
  return clueCache.get(key);
}

function wikiCredit(page) {
  return el("div", { class: "credit" }, tr("wiki") + " · ",
    el("a", { href: page, target: "_blank", rel: "noopener" }, tr("source")));
}

// Факт: отобранный вручную, иначе отрывок из Википедии об образе жизни.
function factBlock(bird) {
  const own = FACTS[bird.latin]?.[settings.lang];
  const wiki = TEXTS[settings.lang][bird.latin];
  if (own) return el("div", { class: "fact" }, el("b", {}, tr("fact")), el("p", {}, own));
  // В коротких статьях этот отрывок может повторять приметы: тогда не показываем.
  if (wiki?.life && wiki.life.slice(0, 60) !== wiki.look?.slice(0, 60)) return el("div", { class: "fact" }, el("b", {}, tr("life")), el("p", {}, wiki.life), wikiCredit(wiki.page));
  return null;
}

/* ---------- Фотографии ---------- */

// Ссылка на страницу файла раскрывает название, поэтому до ответа её не показываем.
function creditLine(info, withLink, label = tr("photo")) {
  // В поле автора иногда стоит имя файла с названием птицы: «Falco_….jpg: Автор».
  const author = withLink ? info.author : info.author.replace(/^\S+\.(jpe?g|png|tiff?):\s*/i, "");
  const line = el("div", { class: "credit" }, `${label}: ${author} · ${info.license}`);
  if (withLink && /^https:\/\/(commons\.wikimedia|en\.wikipedia)\.org\//.test(info.page)) {
    line.append(" · ", el("a", { href: info.page, target: "_blank", rel: "noopener" }, tr("source")));
  }
  return line;
}

function photoBlock(bird, onFail) {
  const info = PHOTOS[bird.latin];
  if (!info) return null; // для пары видов годного фото нет
  const box = el("div", { class: "photo" }, tr("loadingPhoto"));
  let credit = creditLine(info, false);
  const wrap = el("div", {}, box, credit);
  const img = el("img", { alt: tr("photoAlt"), crossorigin: "anonymous" });
  img.addEventListener("load", () => box.replaceChildren(img));
  img.addEventListener("error", () => {
    box.replaceChildren(el("div", {}, el("p", {}, tr("photoFail")),
      onFail ? el("button", { onclick: onFail }, tr("skip")) : ""));
  });
  img.src = info.url;
  wrap.reveal = () => {
    const line = creditLine(info, true);
    credit.replaceWith(line);
    credit = line;
  };
  return wrap;
}
/* ---------- Голоса ---------- */

// Скачиваем запись целиком: так её сохраняет sw.js, а в плеере не видно имени файла с названием птицы.
const soundCache = new Map(); // latin -> Promise<blob: URL>
function soundSource(latin) {
  if (!soundCache.has(latin)) {
    const source = fetch(SOUNDS[latin].url).then((response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.blob();
    }).then((blob) => URL.createObjectURL(blob));
    source.catch(() => soundCache.delete(latin)); // после ошибки пробуем снова
    soundCache.set(latin, source);
  }
  return soundCache.get(latin);
}

function soundBlock(bird, { autoplay = false, onFail } = {}) {
  const info = SOUNDS[bird.latin];
  const box = el("div", { class: "sound" }, tr("loadingSound"));
  let credit = creditLine(info, false, tr("record"));
  const wrap = el("div", {}, box, credit);
  const audio = el("audio", { controls: "", preload: "auto", controlslist: "nodownload", "aria-label": tr("soundAlt") });
  let failed = false;
  const fail = () => {
    failed = true;
    box.replaceChildren(el("p", {}, tr("soundFail")),
      onFail ? el("button", { onclick: onFail }, tr("skip")) : "");
  };
  audio.addEventListener("error", fail);
  soundSource(bird.latin).then((url) => {
    if (failed) return;
    audio.src = url;
    box.replaceChildren(tr("listen"), audio);
    // Пока файл грузился, игрок мог уйти с экрана. Браузер может и запретить автозапуск.
    if (autoplay && wrap.isConnected) audio.play().catch(() => {});
  }).catch(fail);
  wrap.toggle = () => { if (audio.src) audio.paused ? audio.play().catch(() => {}) : audio.pause(); };
  wrap.reveal = () => {
    const line = creditLine(info, true, tr("record"));
    credit.replaceWith(line);
    credit = line;
  };
  return wrap;
}

/* ---------- Игра ---------- */

// Какие виды годятся для режима: нужен материал для вопроса.
function fits(bird, mode) {
  if (mode === "photo") return Boolean(PHOTOS[bird.latin]);
  if (mode === "sound") return Boolean(SOUNDS[bird.latin]);
  if (mode === "clue") return Boolean(clueOf(bird));
  return true;
}

// Набор из настроек: основные (с приметами), без залётных или все.
function inScope(bird) {
  if (settings.scope === "basic") return Boolean(bird.clue);
  if (settings.scope === "regular") return !bird.vagrant;
  return true;
}

function pool(mode) {
  return BIRDS.filter((b) => inScope(b) && fits(b, mode) &&
    (settings.group === "all" || b.group === settings.group));
}

// AviList v2026 считает эти виды вымершими (в списке лаборатории у них ещё стоит категория МСОП).
const EXTINCT = new Set(["Numenius tenuirostris"]);

function familyLine(bird) {
  // Если статус есть в книге (kzstatus.js), он показан в карточке отдельным блоком, а пометку списка не повторяем.
  return [groupName(bird.group), tr("family", bird.family), !KZSTATUS[bird.latin] && tr(bird.vagrant ? "vagrant" : "resident"),
    EXTINCT.has(bird.latin) ? tr("extinctIucn") : bird.iucn && tr("iucn", bird.iucn)].filter(Boolean).join(" · ");
}

// Виды с ошибками выпадают чаще, ещё не встречавшиеся — чаще выученных.
function pickQuestions(birds, count) {
  const weight = (b) => {
    const s = stats[b.latin];
    if (!s) return 3;
    return s.due > 0 ? 8 : 1;
  };
  return birds
    .map((b) => ({ b, key: Math.random() ** (1 / weight(b)) }))
    .sort((x, y) => y.key - x.key)
    .slice(0, count)
    .map((x) => x.b);
}

function options(answer, mode) {
  // Неверные варианты тоже должны годиться для режима, иначе их легко отсеять.
  const others = shuffle(BIRDS.filter((b) => b !== answer && inScope(b) && fits(b, mode)));
  if (settings.level === "expert") {
    // Сначала тот же род и похожие виды (LOOKALIKES в tools/make_data.py),
    // затем то же семейство и та же группа.
    const genus = (b) => b.latin.split(" ")[0];
    const closeness = (b) => {
      if (genus(b) === genus(answer)) return 4;
      if (answer.similar.includes(b.latin)) return 3;
      if (b.family === answer.family) return 2;
      return b.group === answer.group ? 1 : 0;
    };
    others.sort((a, b) => closeness(b) - closeness(a));
  }
  return shuffle([answer, ...others.slice(0, 3)]);
}

function start(mode, questions) {
  const list = questions || pickQuestions(pool(mode), settings.length);
  sfx("tap", settings.effects);
  game = { mode, list, index: 0, right: 0, streak: 0, points: 0, startLevel: levelInfo(xp).level,
    mistakes: [], replay: Boolean(questions), cards: 0, badges: [] };
  ask();
}

function ask() {
  const { mode, list, index } = game;
  const bird = list[index];
  let prompt, media = null; // фото или запись: у них есть подпись с автором
  const skip = () => { game.list.splice(game.index, 1); game.index < game.list.length ? ask() : finish(); };
  if (mode === "photo") {
    prompt = media = photoBlock(bird, skip);
  } else if (mode === "sound") {
    prompt = media = soundBlock(bird, { autoplay: true, onFail: skip });
  } else if (mode === "clue") {
    const clue = clueOf(bird);
    prompt = el("div", { class: "question" }, clue.text,
      clue.page ? el("div", { class: "credit" }, tr("wiki")) : null);
  } else {
    // В английской версии английское название и есть ответ, поэтому показываем только латынь.
    prompt = el("div", { class: "question big" }, el("div", { class: "latin" }, bird.latin),
      settings.lang === "en" ? null : el("div", { class: "muted small" }, bird.en));
  }

  const after = el("div", { "aria-live": "polite" });
  const choices = options(bird, mode);
  let answered = false;
  const buttons = choices.map((choice, i) =>
    el("button", { onclick: () => answer(i) }, el("kbd", {}, String(i + 1)), nameOf(choice)));

  function answer(i) {
    if (answered) return;
    answered = true;
    const ok = choices[i] === bird;
    const s = stats[bird.latin] || (stats[bird.latin] = { right: 0, wrong: 0, due: 0 });
    if (ok) {
      game.right++; game.streak++; s.right++;
      s.due = Math.max(0, s.due - 1);
    } else {
      game.streak = 0; s.wrong++;
      s.due = 2; // нужно дважды ответить верно
      game.mistakes.push(bird);
    }
    save("stats", stats);
    let gained = 0;
    if (ok) {
      gained = pointsFor(game.streak, settings.level === "expert");
      game.points += gained; xp += gained; save("xp", xp);
    }
    const newCard = ok && s.right === 1; // первый верный ответ открывает карточку в альбоме
    if (newCard) game.cards++;
    if (game.streak > bestRun) { bestRun = game.streak; save("bestRun", bestRun); }
    const tasks = countAnswer(game.mode, ok, game.streak);
    const earned = checkBadges();
    game.badges.push(...earned);
    announce(tasks, earned);
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (choices[j] === bird) b.classList.add("right");
      else if (j === i) b.classList.add("wrong");
    });
    media?.reveal();
    if (mode === "sound") app.querySelector("audio")?.pause(); // чтобы не перебивать сигнал ответа
    sfx(!ok ? "wrong" : game.streak >= 3 ? "combo" : "right", settings.effects);
    if (ok) {
      floatPoints("+" + gained, buttons[i]);
      confetti(game.streak >= 3 ? 34 : 14);
    }
    scorePill.textContent = "⭐ " + game.points;
    paintStreak();
    progress.style.width = ((game.index + 1) / game.list.length) * 100 + "%";
    const last = game.index + 1 >= game.list.length;
    const next = el("button", { class: "primary next", onclick: advance }, tr(last ? "finish" : "next"));
    const clue = clueOf(bird);
    after.replaceChildren(
      el("div", { class: "feedback " + (ok ? "ok" : "no") },
        el("div", { class: "small" }, el("span", { class: "latin" }, bird.latin), otherName(bird) ? " · " + otherName(bird) : ""),
        newCard ? el("div", { class: "new-card" }, tr("newCard")) : null,
        clue ? el("p", {}, clue.full || clue.text) : el("p", { class: "small muted" }, familyLine(bird)),
        clue?.page ? wikiCredit(clue.page) : null,
        factBlock(bird),
        !ok ? el("p", { class: "small muted" }, tr("yours", nameOf(choices[i])) + ` (${choices[i].latin})`) : null,
        el("button", { class: "small", onclick: () => compare(ok ? [bird] : [bird, choices[i]]) },
          tr(ok ? "openCard" : "compare"))),
      // Нижняя полоса, как в Duolingo: зелёная при верном ответе, красная при ошибке.
      el("div", { class: "dock " + (ok ? "ok" : "no") },
        el("div", { class: "verdict" }, ok ? shuffle(tr("cheers"))[0] + " +" + gained : tr("miss", nameOf(bird))),
        next));

    next.scrollIntoView({ block: "nearest" });
    next.focus({ preventScroll: true });
  }

  // Карточки открываются поверх вопроса, «Назад» возвращает к тому же ответу.
  function compare(birds, shown = 0) {
    const view = [...app.childNodes];
    const keys = onKey;
    const back = () => { show(...view); onKey = keys; };
    const open = (n) => card(birds[n], back, birds.length > 1
      ? el("button", { onclick: () => open(1 - n) }, tr("show", nameOf(birds[1 - n]))) : null);
    open(shown);
  }

  function advance() {
    game.index++;
    game.index < game.list.length ? ask() : finish();
  }

  const progress = el("i", { style: `width:${(index / list.length) * 100}%` });
  const scorePill = el("span", { class: "pill" }, "⭐ " + game.points);
  const streakPill = el("span", { class: "pill" });
  function paintStreak() {
    streakPill.textContent = tr(game.streak > 1 ? "streak" : "correctCount", game.streak > 1 ? game.streak : game.right);
    streakPill.className = "pill" + (game.streak > 1 ? " fire" : "");
  }
  paintStreak();

  show(
    el("div", { class: "top" },
      el("button", { class: "icon-button", onclick: home, "aria-label": tr("menu") }, "✕"),
      el("div", { class: "progress" }, progress),
      scorePill),
    el("div", { class: "top" }, el("b", {}, tr("question", index + 1, list.length)), streakPill),
    prompt,
    el("div", { class: "ask" }, tr("modes")[mode][1]),
    el("div", { class: "answers" }, ...buttons),
    after);

  onKey = (event) => {
    const i = Number(event.key) - 1;
    if (i >= 0 && i < buttons.length) answer(i);
    if (event.key === "Escape") home();
    // Пробел на кнопке или плеере и так выполняет их действие.
    if (event.key === " " && mode === "sound" && !event.target.closest("button, audio")) {
      event.preventDefault();
      media.toggle();
    }
  };
}

function finish() {
  const total = game.list.length;
  if (!total) return home();
  const percent = Math.round((game.right / total) * 100);
  const bestKey = `${game.mode}.${settings.level}`;
  // Повтор ошибок и короткие раунды не считаются рекордом.
  const record = !game.replay && total >= 10 && percent > (best[bestKey] ?? -1);
  if (record) { best[bestKey] = percent; save("best", best); }
  history.unshift({ time: Date.now(), mode: game.mode, level: settings.level,
    right: game.right, total, replay: game.replay });
  history.length = Math.min(history.length, 500);
  save("history", history);
  markPlayed();
  game.badges.push(...checkBadges());
  const mistakes = [...new Set(game.mistakes)];
  const mode = game.mode;
  const stars = starsFor(percent);
  const now = levelInfo(xp);
  const levelUp = now.level > game.startLevel;
  show(
    el("div", { class: "finish" }, mascot(),
      el("div", { class: "big-stars", role: "img", "aria-label": tr("stars", stars) },
        ...[0, 1, 2].map((i) => el("span", { class: i < stars ? "" : "off" }, "★"))),
      el("div", { class: "score" }, `${game.right} / ${total}`),
      el("p", { class: "center" },
        tr("praise")[percent >= 90 ? 0 : percent >= 60 ? 1 : 2]),
      el("p", { class: "center" }, el("span", { class: "pill" }, tr("points", game.points)))),
    levelUp ? el("div", { class: "banner" }, tr("levelUp", now.level, tr("ranks")[now.rankIndex])) : null,
    record ? el("div", { class: "banner" }, tr("newRecord")) : null,
    game.cards ? el("div", { class: "banner" }, tr("newCards", game.cards)) : null,
    ...game.badges.map((b) => el("div", { class: "banner" }, `${b.icon} ${tr("badgeNew", badgeTitle(b))}`)),
    el("p", { class: "center" }, el("span", { class: "pill" }, "🔥 " + tr("dayStreak", currentStreak()))),
    levelBar(),
    el("button", { class: "primary next", onclick: () => start(mode) }, tr("again")),
    mistakes.length ? el("button", { class: "wide", onclick: () => start(mode, shuffle(mistakes)) }, tr("repeat", mistakes.length)) : null,
    el("div", { class: "tiles" },
      el("button", { onclick: () => results() }, tr("results")),
      el("button", { onclick: home }, tr("home"))),
    mistakes.length ? el("h2", {}, tr("mistakes")) : null,
    el("div", { class: "list" }, ...mistakes.map((b) => el("button", { onclick: () => card(b, finishView) }, nameOf(b)))));
  if (stars >= 2 || levelUp) { confetti(110); sfx("win", settings.effects); }
  const view = [...app.childNodes];
  function finishView() { show(...view); }
}

function starsFor(percent) {
  return percent >= 90 ? 3 : percent >= 60 ? 2 : percent >= 30 ? 1 : 0;
}

function levelBar(extra = null) {
  const info = levelInfo(xp);
  return el("div", { class: "hud" },
    el("div", { class: "badge", "aria-label": tr("levelName", info.level) }, String(info.level)),
    el("div", { class: "grow" },
      el("div", { class: "rank" }, el("span", {}, tr("ranks")[info.rankIndex]), el("span", { class: "muted small" }, `${info.rest} / ${info.need} ⭐`)),
      el("div", { class: "meter" }, el("i", { style: `width:${(info.rest / info.need) * 100}%` }))),
    extra);
}

/* ---------- Экраны ---------- */

// Кнопки-переключатели; после выбора экран перерисовывается функцией rerender.
function segment(key, choices, rerender = home) {
  const row = el("div", { class: "segment" });
  const paint = () => row.replaceChildren(...choices.map(([value, label]) =>
    el("button", { "aria-pressed": String(settings[key] === value),
      onclick: () => { settings[key] = value; save("settings", settings); rerender(); } }, label)));
  paint();
  return row;
}

const LANG_SHORT = { kk: "ҚАЗ", ru: "РУС", en: "ENG" };

function setLanguage(code, rerender) {
  settings.lang = code;
  save("settings", settings);
  document.documentElement.lang = code;
  rerender();
}

// Нижняя панель разделов, как в мобильных приложениях.
function tabbar(active) {
  const items = [["home", "🏠", "tabHome", home], ["album", "🃏", "tabAlbum", () => album()],
    ["badges", "🏅", "tabBadges", badgeScreen], ["results", "📊", "tabResults", () => results()],
    ["more", "⚙️", "tabMore", settingsScreen]];
  return el("nav", { class: "tabbar", "aria-label": tr("nav") }, ...items.map(([id, icon, key, open]) =>
    el("button", { class: "tab" + (id === active ? " on" : ""), "aria-current": id === active ? "page" : null, onclick: open },
      el("span", { class: "ti", "aria-hidden": "true" }, icon), el("span", { class: "tl" }, tr(key)))));
}

// Эти настройки живут на экране «Настройки»; на главной напоминаем, если что-то включено.
function filterNote() {
  const parts = [];
  if (settings.group !== "all") parts.push(groupName(settings.group));
  if (settings.scope !== "all") {
    parts.push(settings.scope === "basic" ? tr("basic", BIRDS.filter((b) => b.clue).length) : tr("regular"));
  }
  if (settings.length !== 10) parts.push(tr("lengthShort", settings.length));
  return parts.length ? el("button", { class: "filter-chip", onclick: settingsScreen }, "⚙ " + parts.join(" · ")) : null;
}

function home() {
  game = null;
  if (settings.group !== "all" && !groups.includes(settings.group)) settings.group = "all";
  const scroll = window.scrollY;
  const learned = BIRDS.filter((b) => stats[b.latin]?.right > 0 && !stats[b.latin].due).length;
  document.documentElement.lang = settings.lang;
  const streak = currentStreak();
  // Кнопка языка по кругу переключает казахский, русский, английский.
  const nextLang = LANGUAGES[(LANGUAGES.findIndex(([code]) => code === settings.lang) + 1) % LANGUAGES.length];
  const effects = el("button", { class: "icon-button", "aria-label": tr(settings.effects ? "soundOff" : "soundOn"),
    onclick: () => { settings.effects = !settings.effects; save("settings", settings); sfx("tap", settings.effects); home(); } },
    settings.effects ? "🔔" : "🔕");
  show(
    el("div", { class: "topbar" },
      el("button", { class: "stat", lang: nextLang[0], "aria-label": `${tr("language")}: ${nextLang[1]}`,
        onclick: () => setLanguage(nextLang[0], home) }, "🌐 " + LANG_SHORT[settings.lang]),
      el("span", { class: "grow" }),
      el("span", { class: "stat" + (streak ? " fire" : " off"), title: tr("dayStreak", streak) }, "🔥 " + streak),
      el("span", { class: "stat" }, "⭐ " + xp),
      effects),
    el("div", { class: "level-pick" },
      el("h2", {}, tr("difficulty")),
      segment("level", [["normal", tr("normal")], ["expert", tr("expert")]]),
      el("p", { class: "muted small" }, tr(settings.level === "expert" ? "expertHint" : "normalHint"))),
    levelBar(),
    el("div", { class: "hero" }, mascot(),
      el("div", {}, el("h1", {}, "Bird ID"),
        el("div", { class: "bubble" }, learned ? tr("learned", learned, BIRDS.length) : tr("hello")))),
    filterNote(),
    el("div", { class: "modes" }, ...Object.entries(MODES).map(([key, icon]) => {
      const record = best[`${key}.${settings.level}`];
      const count = pool(key).length;
      const stars = record == null ? 0 : starsFor(record);
      return el("button", { class: "mode m-" + key, onclick: () => start(key), disabled: !count },
        el("span", { class: "emoji", "aria-hidden": "true" }, icon),
        el("span", { class: "mode-text" },
          el("b", {}, modeName(key)),
          el("span", { class: "count" }, tr("birds", count))),
        el("span", { class: "stars", role: "img", "aria-label": tr("stars", stars) }, "★".repeat(stars) + "☆".repeat(3 - stars)));
    })),
    el("p", { class: "muted small center" }, tr("online")),
    dailyPanel(),
    tabbar("home"));

  window.scrollTo(0, scroll);
}

function settingsScreen() {
  game = null;
  const available = BIRDS.filter(inScope);
  const select = el("select", { "aria-label": tr("group"),
    onchange: (e) => { settings.group = e.target.value; save("settings", settings); settingsScreen(); } },
    el("option", { value: "all" }, tr("allGroups", available.length)),
    ...groups.map((g) => el("option", { value: g }, `${groupName(g)} (${available.filter((b) => b.group === g).length})`)));
  select.value = settings.group;
  show(
    el("div", { class: "top" }, el("b", {}, tr("settingsTitle"))),
    el("div", { class: "panel" },
      el("h2", {}, tr("language")),
      el("div", { class: "segment languages" }, ...LANGUAGES.map(([code, label]) =>
        el("button", { "aria-pressed": String(settings.lang === code), lang: code,
          onclick: () => setLanguage(code, settingsScreen) }, label))),
      el("h2", {}, tr("sound")),
      el("button", { class: "wide-toggle", "aria-pressed": String(settings.effects),
        onclick: () => { settings.effects = !settings.effects; save("settings", settings); sfx("tap", settings.effects); settingsScreen(); } },
        (settings.effects ? "🔔 " : "🔕 ") + tr(settings.effects ? "soundOff" : "soundOn")),
      el("h2", {}, tr("length")),
      segment("length", [[10, "10"], [20, "20"], [40, "40"]], settingsScreen),
      el("h2", {}, tr("species")),
      segment("scope", [["basic", tr("basic", BIRDS.filter((b) => b.clue).length)],
        ["regular", tr("regular")], ["all", tr("all", BIRDS.length)]], settingsScreen),
      el("h2", {}, tr("group")),
      select),
    el("button", { class: "wide", onclick: () => atlas() }, tr("atlas")),
    el("p", { class: "about muted small" }, tr("about")),
    el("p", { class: "muted small" }, el("b", {}, tr("sourcesTitle") + ": "), tr("sourcesText")),
    tabbar("more"));
  onKey = (event) => { if (event.key === "Escape") home(); };
}

function percentOf(right, total) {
  return total ? Math.round((right / total) * 100) : 0;
}

function results() {
  game = null;
  const answers = history.reduce((n, r) => n + r.total, 0);
  const right = history.reduce((n, r) => n + r.right, 0);

  const modeRows = Object.keys(MODES).map((key) => {
    const rounds = history.filter((r) => r.mode === key);
    if (!rounds.length) return null;
    const total = rounds.reduce((n, r) => n + r.total, 0);
    const good = rounds.reduce((n, r) => n + r.right, 0);
    const records = [["normal", tr("levelNormal")], ["expert", tr("levelExpert")]]
      .filter(([level]) => best[`${key}.${level}`] != null)
      .map(([level, label]) => `${label} ${best[`${key}.${level}`]}%`);
    return el("div", { class: "species" },
      el("div", { class: "row" }, el("b", {}, modeTitle(key)), el("b", {}, percentOf(good, total) + "%")),
      el("div", { class: "meter" }, el("i", { style: `width:${percentOf(good, total)}%` })),
      el("div", { class: "muted small" }, tr("totals", rounds.length, good, total) +
        (records.length ? " · " + tr("recordNote", records.join(", ")) : "")));
  });

  const hard = BIRDS.filter((b) => stats[b.latin]?.wrong > 0)
    .sort((a, b) => {
      const x = stats[a.latin], y = stats[b.latin];
      return y.wrong - x.wrong || x.right - y.right || nameOf(a).localeCompare(nameOf(b), settings.lang);
    })
    .slice(0, 10);

  const recent = history.slice(0, 20).map((r) => {
    const when = new Date(r.time).toLocaleString(tr("locale"), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    return el("div", { class: "species row" },
      el("div", {}, el("div", {}, MODES[r.mode] ? modeTitle(r.mode) : r.mode),
        el("div", { class: "muted small" }, [when, tr(r.level === "expert" ? "levelExpert" : "levelNormal"),
          r.replay && tr("replay")].filter(Boolean).join(" · "))),
      el("b", {}, `${r.right} / ${r.total}`));
  });

  // Сброс в два нажатия, чтобы не стереть всё случайно.
  let armed = false;
  const reset = el("button", { style: "width:100%; margin-top:22px", onclick: () => {
    if (!armed) { armed = true; reset.textContent = tr("resetSure"); reset.classList.add("danger"); return; }
    history.length = 0;
    for (const store of [stats, best]) for (const key of Object.keys(store)) delete store[key];
    xp = 0;
    bestRun = 0;
    Object.assign(daily, { day: "", progress: {}, streak: 0, best: 0, last: "" });
    for (const key of Object.keys(badges)) delete badges[key];
    save("history", history); save("stats", stats); save("best", best); save("xp", xp);
    save("daily", daily); save("badges", badges); save("bestRun", bestRun);
    results();
  } }, tr("reset"));

  const empty = !history.length && !Object.keys(stats).length;
  show(
    el("div", { class: "top" }, el("button", { onclick: home }, tr("home")), el("b", {}, tr("resultsTitle"))),
    empty ? el("p", { class: "muted" }, tr("noResults")) : null,
    history.length ? el("div", { class: "score" }, percentOf(right, answers) + "%") : null,
    history.length ? el("p", { class: "muted center" }, tr("totals", history.length, right, answers)) : null,
    history.length ? el("h2", {}, tr("byMode")) : null,
    el("div", { class: "list" }, ...modeRows.filter(Boolean)),
    hard.length ? el("h2", {}, tr("hard")) : null,
    el("div", { class: "list" }, ...hard.map((b) => el("button", { class: "row", onclick: () => card(b, results) },
      el("span", {}, nameOf(b)),
      el("span", { class: "muted small" }, tr("wrongRight", stats[b.latin].wrong, stats[b.latin].right))))),
    recent.length ? el("h2", {}, tr("recent")) : null,
    el("div", { class: "list" }, ...recent),
    empty ? null : reset,
    el("p", { class: "muted small" }, tr("stored")),
    tabbar("results"));

  onKey = (event) => { if (event.key === "Escape") home(); };
}

function atlas(text = "") {
  const list = el("div", { class: "list" });
  const search = el("input", { type: "search", placeholder: tr("search"), "aria-label": tr("search") });
  search.value = text;
  const plain = (s) => s.toLowerCase().replaceAll("ё", "е");
  const paint = () => {
    const q = plain(search.value.trim());
    // Ищем сразу по названиям на всех языках.
    const found = BIRDS.filter((b) => plain(`${b.ru} ${b.kk} ${b.en} ${b.latin}`).includes(q))
      .sort((a, b) => nameOf(a).localeCompare(nameOf(b), settings.lang));
    list.replaceChildren(...found.map((b) =>
      el("button", { onclick: () => card(b, () => atlas(search.value)) },
        el("div", {}, nameOf(b)), el("div", { class: "latin muted small" }, b.latin))));
    if (!found.length) list.replaceChildren(el("p", { class: "muted" }, tr("nothing")));
  };
  search.addEventListener("input", paint);
  show(el("div", { class: "top" }, el("button", { onclick: home }, tr("home")), el("b", {}, tr("atlasTitle"))), search, list);
  paint();
  onKey = (event) => { if (event.key === "Escape") home(); };
}

function card(bird, back, extra = null) {
  const picture = photoBlock(bird);
  picture?.reveal();
  const voice = SOUNDS[bird.latin] ? soundBlock(bird) : null;
  voice?.reveal();
  const s = stats[bird.latin];
  const clue = clueOf(bird);
  const wiki = TEXTS[settings.lang][bird.latin];
  // В карточке название уже видно, поэтому описание показываем целиком.
  const look = clue ? clue.full || clue.text : wiki?.look;
  show(
    el("div", { class: "top" }, el("button", { onclick: back }, tr("back"))),
    picture || el("p", { class: "muted small" }, tr("noPhoto")),
    el("h1", {}, nameOf(bird)),
    el("p", {}, el("span", { class: "latin" }, bird.latin), " · " +
      [bird.kk, bird.ru, bird.en].filter((n) => n && n !== nameOf(bird)).join(" · ")),
    el("h2", {}, tr("look")),
    el("div", { class: "species" }, look || tr("noLook")),
    look && (clue?.page || !clue) && wiki?.page ? wikiCredit(wiki.page) : null,
    factBlock(bird),
    nestBlock(bird) || moveBlock(bird),
    KZSTATUS[bird.latin] ? el("h2", {}, tr("kzStatus")) : null,
    statusBlock(bird),
    el("h2", {}, tr("voice")),
    voice || el("p", { class: "muted small" }, tr("noSound")),
    SOUNDS[bird.latin]?.auto ? el("p", { class: "muted small" }, tr("autoPick")) : null,
    el("p", { class: "muted small" }, [familyLine(bird),
      s && tr("yourStats", s.right, s.wrong)].filter(Boolean).join(" · ")),
    extra);
  onKey = (event) => { if (event.key === "Escape") back(); };
}

document.addEventListener("keydown", (event) => {
  if (!event.metaKey && !event.ctrlKey && !event.altKey) onKey?.(event);
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

checkBadges(); // заслуженное раньше засчитываем без всплывающих сообщений
home();
