"use strict";

const API = "https://en.wikipedia.org/w/api.php";
const MODES = {
  photo: { title: "📷 По фото", text: "Определите птицу на фотографии (нужен интернет)", ask: "Кто на фото?" },
  sound: { title: "🔊 По голосу", text: "Определите птицу по записи голоса (нужен интернет)", ask: "Чей это голос?" },
  clue: { title: "🔎 По приметам", text: "Определите птицу по описанию, работает без интернета", ask: "Кто это?" },
  latin: { title: "🔤 Латынь", text: "Найдите русское название по научному и английскому", ask: "Как называется по-русски?" },
};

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

const settings = { level: "normal", length: 10, group: "all", ...load("settings", {}) };
const stats = load("stats", {});   // latin -> { right, wrong, due }
const best = load("best", {});
const photos = load("photos", {}); // latin -> { url, author, license, page }
const history = load("history", []); // законченные раунды, новые в начале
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

/* ---------- Фотографии из Википедии ---------- */

async function query(params) {
  const url = API + "?" + new URLSearchParams({ action: "query", format: "json", formatversion: "2", origin: "*", ...params });
  const response = await fetch(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return (await response.json()).query;
}

// Ответ API называет страницы иначе, чем мы спрашивали: проходим по заменам.
function resolver(result) {
  const map = new Map();
  for (const step of [...(result.normalized || []), ...(result.redirects || [])]) map.set(step.from, step.to);
  return (title) => {
    for (let i = 0; i < 5 && map.has(title); i++) title = map.get(title);
    return title;
  };
}

function plainText(html) {
  const text = new DOMParser().parseFromString(html || "", "text/html").body.textContent;
  return text.replace(/\s+/g, " ").trim().slice(0, 80);
}

async function fetchPhotos(birds) {
  const need = birds.filter((b) => !photos[b.latin]).map((b) => b.latin);
  for (let i = 0; i < need.length; i += 20) {
    const part = need.slice(i, i + 20);
    const pages = await query({ titles: part.join("|"), redirects: "1", prop: "pageimages",
      piprop: "thumbnail|name", pithumbsize: "960", pilicense: "free", pilimit: "20" });
    const resolve = resolver(pages);
    const found = new Map(pages.pages.map((p) => [p.title, p]));
    const files = new Map();
    for (const latin of part) {
      const page = found.get(resolve(latin));
      if (page?.thumbnail) files.set(latin, { file: "File:" + page.pageimage, url: page.thumbnail.source });
    }
    if (!files.size) continue;
    // Автор и лицензия нужны по условиям свободных лицензий.
    const info = await query({ titles: [...files.values()].map((f) => f.file).join("|"),
      prop: "imageinfo", iiprop: "extmetadata|url", iiextmetadatafilter: "Artist|LicenseShortName" });
    const resolveFile = resolver(info);
    const details = new Map(info.pages.map((p) => [p.title, p.imageinfo?.[0]]));
    for (const [latin, { file, url }] of files) {
      const detail = details.get(resolveFile(file));
      if (!detail) continue;
      photos[latin] = {
        url,
        author: plainText(detail.extmetadata?.Artist?.value) || "автор указан на странице файла",
        license: plainText(detail.extmetadata?.LicenseShortName?.value) || "свободная лицензия",
        page: detail.descriptionurl,
      };
    }
    save("photos", photos);
  }
}

// Ссылка на страницу файла раскрывает название, поэтому до ответа её не показываем.
function creditLine(info, withLink, label = "Фото") {
  const line = el("div", { class: "credit" }, `${label}: ${info.author} · ${info.license}`);
  if (withLink && /^https:\/\/(commons\.wikimedia|en\.wikipedia)\.org\//.test(info.page)) {
    line.append(" · ", el("a", { href: info.page, target: "_blank", rel: "noopener" }, "источник"));
  }
  return line;
}

function photoBlock(bird, onFail) {
  const box = el("div", { class: "photo" }, "Загружаю фото…");
  const credit = el("div", { class: "credit" });
  const wrap = el("div", {}, box, credit);
  const fail = () => {
    box.replaceChildren(el("div", {}, el("p", {}, "Фото не загрузилось. Проверьте интернет."),
      onFail ? el("button", { onclick: onFail }, "Пропустить вопрос") : null));
  };
  fetchPhotos([bird]).then(() => {
    const info = photos[bird.latin];
    if (!info) return fail();
    const img = el("img", { alt: "Фотография птицы", crossorigin: "anonymous" });
    img.addEventListener("load", () => {
      box.replaceChildren(img);
      if (!credit.dataset.revealed) credit.replaceWith(wrap.credit = creditLine(info, false));
    });
    img.addEventListener("error", fail);
    img.src = info.url;
  }).catch(fail);
  wrap.credit = credit;
  wrap.reveal = () => {
    const info = photos[bird.latin];
    if (!info) return;
    const line = creditLine(info, true);
    wrap.credit.dataset.revealed = "1";
    wrap.credit.replaceWith(line);
    wrap.credit = line;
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
  const box = el("div", { class: "sound" }, "Загружаю запись…");
  let credit = creditLine(info, false, "Запись");
  const wrap = el("div", {}, box, credit);
  const audio = el("audio", { controls: "", preload: "auto", controlslist: "nodownload", "aria-label": "Запись голоса птицы" });
  let failed = false;
  const fail = () => {
    failed = true;
    box.replaceChildren(el("p", {}, "Запись не загрузилась. Проверьте интернет."),
      onFail ? el("button", { onclick: onFail }, "Пропустить вопрос") : "");
  };
  audio.addEventListener("error", fail);
  soundSource(bird.latin).then((url) => {
    if (failed) return;
    audio.src = url;
    box.replaceChildren("🔊 Нажмите ▶, чтобы слушать. Можно повторять.", audio);
    // Пока файл грузился, игрок мог уйти с экрана. Браузер может и запретить автозапуск.
    if (autoplay && wrap.isConnected) audio.play().catch(() => {});
  }).catch(fail);
  wrap.toggle = () => { if (audio.src) audio.paused ? audio.play().catch(() => {}) : audio.pause(); };
  wrap.reveal = () => {
    const line = creditLine(info, true, "Запись");
    credit.replaceWith(line);
    credit = line;
  };
  return wrap;
}

/* ---------- Игра ---------- */

function pool(mode) {
  const birds = settings.group === "all" ? BIRDS : BIRDS.filter((b) => b.group === settings.group);
  return mode === "sound" ? birds.filter((b) => SOUNDS[b.latin]) : birds;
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
  // По голосу неверные варианты тоже берём из видов с записями, иначе их легко отсеять.
  let others = shuffle(BIRDS.filter((b) => b !== answer && (mode !== "sound" || SOUNDS[b.latin])));
  if (settings.level === "expert") {
    // Сначала похожие виды (list в tools/make_data.py), среди них вперёд тот же род.
    // Если их не хватает (по голосу записи есть не у всех), добираем из той же группы.
    const genus = (b) => b.latin.split(" ")[0];
    const closeness = (b) => answer.similar.includes(b.latin)
      ? (genus(b) === genus(answer) ? 3 : 2)
      : (b.group === answer.group ? 1 : 0);
    others.sort((a, b) => closeness(b) - closeness(a));
  }
  return shuffle([answer, ...others.slice(0, 3)]);
}

function start(mode, questions) {
  const list = questions || pickQuestions(pool(mode), settings.length);
  game = { mode, list, index: 0, right: 0, streak: 0, mistakes: [], replay: Boolean(questions) };
  if (mode === "photo") fetchPhotos(list).catch(() => {});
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
    prompt = el("div", { class: "question" }, bird.clue);
  } else {
    prompt = el("div", { class: "question big" }, el("div", { class: "latin" }, bird.latin), el("div", { class: "muted small" }, bird.en));
  }

  const after = el("div", { "aria-live": "polite" });
  const choices = options(bird, mode);
  let answered = false;
  const buttons = choices.map((choice, i) =>
    el("button", { onclick: () => answer(i) }, el("kbd", {}, String(i + 1)), choice.ru));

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
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (choices[j] === bird) b.classList.add("right");
      else if (j === i) b.classList.add("wrong");
    });
    media?.reveal();
    const last = game.index + 1 >= game.list.length;
    const next = el("button", { class: "primary next", onclick: advance }, last ? "Итоги" : "Дальше");
    after.replaceChildren(
      el("div", { class: "feedback " + (ok ? "ok" : "no") },
        el("div", { class: "verdict" }, ok ? "✓ Верно!" : "✗ Неверно. Это " + bird.ru),
        el("div", { class: "small" }, el("span", { class: "latin" }, bird.latin), " · " + bird.en),
        el("p", {}, bird.clue),
        !ok ? el("p", { class: "small muted" }, `Ваш ответ — ${choices[i].ru}: ${choices[i].clue}`) : null),
      next);
    next.scrollIntoView({ block: "nearest" });
    next.focus({ preventScroll: true });
  }

  function advance() {
    game.index++;
    game.index < game.list.length ? ask() : finish();
  }

  show(
    el("div", { class: "top" },
      el("button", { onclick: home }, "← Меню"),
      el("span", {}, `${index + 1} из ${list.length}`),
      el("span", {}, `✓ ${game.right}` + (game.streak > 2 ? `  🔥 ${game.streak}` : ""))),
    el("div", { class: "bar" }, el("i", { style: `width:${(index / list.length) * 100}%` })),
    prompt,
    el("h2", {}, MODES[mode].ask),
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
  const mistakes = [...new Set(game.mistakes)];
  const mode = game.mode;
  show(
    el("div", { class: "score" }, `${game.right} / ${total}`),
    el("p", { style: "text-align:center" },
      percent >= 90 ? "Отлично! Глаз орнитолога." : percent >= 60 ? "Хороший результат." : "Есть что повторить — загляните в атлас."),
    record ? el("p", { style: "text-align:center" }, "🏆 Новый рекорд!") : null,
    el("button", { class: "primary", onclick: () => start(mode) }, "Играть ещё"),
    mistakes.length ? el("button", { class: "next", style: "width:100%", onclick: () => start(mode, shuffle(mistakes)) }, `Повторить ошибки (${mistakes.length})`) : null,
    el("button", { class: "next", style: "width:100%", onclick: () => results() }, "📊 Все результаты"),
    el("button", { class: "next", style: "width:100%", onclick: home }, "В меню"),
    mistakes.length ? el("h2", {}, "Ошибки") : null,
    el("div", { class: "list" }, ...mistakes.map((b) => el("button", { onclick: () => card(b, finishView) }, b.ru))));
  const view = [...app.childNodes];
  function finishView() { show(...view); }
}

/* ---------- Экраны ---------- */

function segment(key, choices) {
  const row = el("div", { class: "segment" });
  const paint = () => row.replaceChildren(...choices.map(([value, label]) =>
    el("button", { "aria-pressed": String(settings[key] === value),
      onclick: () => { settings[key] = value; save("settings", settings); home(); } }, label)));
  paint();
  return row;
}

function home() {
  game = null;
  if (settings.group !== "all" && !groups.includes(settings.group)) settings.group = "all";
  const scroll = window.scrollY;
  const learned = BIRDS.filter((b) => stats[b.latin]?.right > 0 && !stats[b.latin].due).length;
  const select = el("select", { "aria-label": "Группа птиц",
    onchange: (e) => { settings.group = e.target.value; save("settings", settings); home(); } },
    el("option", { value: "all" }, `Все птицы (${BIRDS.length})`),
    ...groups.map((g) => el("option", { value: g }, `${g} (${BIRDS.filter((b) => b.group === g).length})`)));
  select.value = settings.group;
  show(
    el("h1", {}, "🐦 Bird ID"),
    el("p", { class: "muted" }, `Вопросы по птицам Казахстана. Освоено видов: ${learned} из ${BIRDS.length}.`),
    el("div", { class: "modes" }, ...Object.entries(MODES).map(([key, m]) => {
      const record = best[`${key}.${settings.level}`];
      const count = pool(key).length;
      return el("button", { class: "mode", onclick: () => start(key), disabled: !count },
        el("b", {}, m.title),
        el("span", { class: "muted small" }, m.text + (key === "sound" ? ` · видов: ${count}` : "") +
          (record != null ? ` · рекорд ${record}%` : "")));
    })),
    el("h2", {}, "Сложность"),
    segment("level", [["normal", "Обычная"], ["expert", "Эксперт"]]),
    el("p", { class: "muted small" }, settings.level === "expert" ? "Варианты ответа — похожие виды, которые легко спутать." : "Варианты ответа — любые виды."),
    el("h2", {}, "Вопросов в раунде"),
    segment("length", [[10, "10"], [20, "20"], [40, "40"]]),
    el("h2", {}, "Группа"),
    select,
    el("h2", {}, "Мои успехи"),
    el("button", { style: "width:100%", onclick: () => results() }, "📊 Результаты"),
    el("h2", {}, "Учить"),
    el("button", { style: "width:100%", onclick: () => atlas() }, "📖 Атлас птиц"),
    el("p", { class: "about muted small" }, "Фотографии и записи голосов загружаются из Википедии и Викисклада (многие записи — с xeno-canto). Автор и лицензия указаны под каждым файлом."));
  window.scrollTo(0, scroll);
}

function percentOf(right, total) {
  return total ? Math.round((right / total) * 100) : 0;
}

function results() {
  game = null;
  const answers = history.reduce((n, r) => n + r.total, 0);
  const right = history.reduce((n, r) => n + r.right, 0);

  const modeRows = Object.entries(MODES).map(([key, m]) => {
    const rounds = history.filter((r) => r.mode === key);
    if (!rounds.length) return null;
    const total = rounds.reduce((n, r) => n + r.total, 0);
    const good = rounds.reduce((n, r) => n + r.right, 0);
    const records = [["normal", "обычная"], ["expert", "эксперт"]]
      .filter(([level]) => best[`${key}.${level}`] != null)
      .map(([level, label]) => `${label} ${best[`${key}.${level}`]}%`);
    return el("div", { class: "species" },
      el("div", { class: "row" }, el("b", {}, m.title), el("b", {}, percentOf(good, total) + "%")),
      el("div", { class: "meter" }, el("i", { style: `width:${percentOf(good, total)}%` })),
      el("div", { class: "muted small" }, `Раундов: ${rounds.length} · верно ${good} из ${total}` +
        (records.length ? ` · рекорд: ${records.join(", ")}` : "")));
  });

  const hard = BIRDS.filter((b) => stats[b.latin]?.wrong > 0)
    .sort((a, b) => {
      const x = stats[a.latin], y = stats[b.latin];
      return y.wrong - x.wrong || x.right - y.right || a.ru.localeCompare(b.ru, "ru");
    })
    .slice(0, 10);

  const recent = history.slice(0, 20).map((r) => {
    const when = new Date(r.time).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    return el("div", { class: "species row" },
      el("div", {}, el("div", {}, MODES[r.mode]?.title || r.mode),
        el("div", { class: "muted small" }, [when, r.level === "expert" ? "эксперт" : "обычная",
          r.replay && "повтор ошибок"].filter(Boolean).join(" · "))),
      el("b", {}, `${r.right} / ${r.total}`));
  });

  // Сброс в два нажатия, чтобы не стереть всё случайно.
  let armed = false;
  const reset = el("button", { style: "width:100%; margin-top:22px", onclick: () => {
    if (!armed) { armed = true; reset.textContent = "Нажмите ещё раз: всё будет удалено"; reset.classList.add("danger"); return; }
    history.length = 0;
    for (const store of [stats, best]) for (const key of Object.keys(store)) delete store[key];
    save("history", history); save("stats", stats); save("best", best);
    results();
  } }, "Сбросить результаты");

  const empty = !history.length && !Object.keys(stats).length;
  show(
    el("div", { class: "top" }, el("button", { onclick: home }, "← Меню"), el("b", {}, "Результаты")),
    empty ? el("p", { class: "muted" }, "Пока нет результатов. Сыграйте раунд до конца.") : null,
    history.length ? el("div", { class: "score" }, percentOf(right, answers) + "%") : null,
    history.length ? el("p", { class: "muted", style: "text-align:center" },
      `Законченных раундов: ${history.length} · верно ${right} из ${answers}`) : null,
    history.length ? el("h2", {}, "По режимам") : null,
    el("div", { class: "list" }, ...modeRows.filter(Boolean)),
    hard.length ? el("h2", {}, "Трудные виды") : null,
    el("div", { class: "list" }, ...hard.map((b) => el("button", { class: "row", onclick: () => card(b, results) },
      el("span", {}, b.ru),
      el("span", { class: "muted small" }, `неверно ${stats[b.latin].wrong} · верно ${stats[b.latin].right}`)))),
    recent.length ? el("h2", {}, "Последние раунды") : null,
    el("div", { class: "list" }, ...recent),
    empty ? null : reset,
    el("p", { class: "muted small" }, "Результаты хранятся только на этом устройстве, в этом браузере."));
  onKey = (event) => { if (event.key === "Escape") home(); };
}

function atlas(text = "") {
  const list = el("div", { class: "list" });
  const search = el("input", { type: "search", placeholder: "Поиск: русский, латинский, английский", "aria-label": "Поиск" });
  search.value = text;
  const paint = () => {
    const q = search.value.trim().toLowerCase().replaceAll("ё", "е");
    const found = BIRDS.filter((b) => `${b.ru} ${b.latin} ${b.en}`.toLowerCase().replaceAll("ё", "е").includes(q))
      .sort((a, b) => a.ru.localeCompare(b.ru, "ru"));
    list.replaceChildren(...found.map((b) =>
      el("button", { onclick: () => card(b, () => atlas(search.value)) },
        el("div", {}, b.ru), el("div", { class: "latin muted small" }, b.latin))));
    if (!found.length) list.replaceChildren(el("p", { class: "muted" }, "Ничего не найдено."));
  };
  search.addEventListener("input", paint);
  show(el("div", { class: "top" }, el("button", { onclick: home }, "← Меню"), el("b", {}, "Атлас")), search, list);
  paint();
  onKey = (event) => { if (event.key === "Escape") home(); };
}

function card(bird, back) {
  const picture = photoBlock(bird);
  const voice = SOUNDS[bird.latin] ? soundBlock(bird) : null;
  voice?.reveal();
  const s = stats[bird.latin];
  show(
    el("div", { class: "top" }, el("button", { onclick: back }, "← Назад")),
    picture,
    el("h1", {}, bird.ru),
    el("p", {}, el("span", { class: "latin" }, bird.latin), " · " + bird.en),
    el("div", { class: "species" }, bird.clue),
    el("h2", {}, "Голос"),
    voice || el("p", { class: "muted small" }, "Проверенной записи голоса пока нет."),
    el("p", { class: "muted small" }, [bird.group, bird.iucn && "МСОП: " + bird.iucn,
      s && `ваши ответы: верно ${s.right}, неверно ${s.wrong}`].filter(Boolean).join(" · ")));
  fetchPhotos([bird]).then(() => picture.reveal()).catch(() => {});
  onKey = (event) => { if (event.key === "Escape") back(); };
}

document.addEventListener("keydown", (event) => {
  if (!event.metaKey && !event.ctrlKey && !event.altKey) onKey?.(event);
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

home();
