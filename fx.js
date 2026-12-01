"use strict";
// Игровая часть оформления: талисман, уровни, звуки и конфетти.

// Каждый следующий уровень требует на 50 очков больше предыдущего.
function levelInfo(xp) {
  let level = 1, need = 100, rest = xp;
  while (rest >= need) { rest -= need; level++; need += 50; }
  return { level, rest, need, rankIndex: Math.min(7, Math.floor((level - 1) / 2)) }; // названия званий в i18n.js
}

// Очки за верный ответ: основа плюс бонус за серию.
function pointsFor(streak, expert) {
  return (expert ? 15 : 10) + Math.min(Math.max(streak - 1, 0), 5) * 2;
}

const MASCOT = `<svg viewBox="150 220 780 640" aria-hidden="true">
  <path d="M190 610 390 520 420 640Z" fill="#f29f2d"/>
  <ellipse cx="535" cy="560" rx="205" ry="170" fill="#fff6e2" stroke="#173b33" stroke-width="18"/>
  <circle cx="680" cy="380" r="125" fill="#fff6e2" stroke="#173b33" stroke-width="18"/>
  <circle cx="662" cy="430" r="78" fill="#fff6e2"/>
  <path d="M385 550h265a132 112 0 0 1-265 0Z" fill="#f29f2d" stroke="#173b33" stroke-width="16"/>
  <path d="M780 345 905 390 775 432Z" fill="#f29f2d" stroke="#173b33" stroke-width="14" stroke-linejoin="round"/>
  <g class="eye"><circle cx="712" cy="357" r="34" fill="#173b33"/><circle cx="723" cy="345" r="11" fill="#fff"/></g>
  <circle cx="640" cy="425" r="25" fill="#ff9d8a" opacity=".75"/>
  <path d="M490 725l-18 95m128-95 18 95" stroke="#f29f2d" stroke-width="28" stroke-linecap="round"/>
</svg>`;

function mascot(mood = "") {
  const node = document.createElement("div");
  node.className = "mascot " + mood;
  node.innerHTML = MASCOT; // постоянная разметка из этого файла
  return node;
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let audioContext = null;
const TUNES = {
  right: [[660, 0], [880, .09]],
  combo: [[660, 0], [880, .08], [1175, .16]],
  wrong: [[220, 0], [165, .13]],
  tap: [[520, 0]],
  win: [[523, 0], [659, .12], [784, .24], [1047, .36]],
};

function sfx(name, enabled) {
  if (!enabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume?.();
    for (const [frequency, delay] of TUNES[name]) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + delay;
      oscillator.type = name === "wrong" ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.0001, start);
      gain.gain.exponentialRampToValueAtTime(.14, start + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, start + .18);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + .2);
    }
  } catch {} // без звука игра работает как обычно
  if (name === "wrong") navigator.vibrate?.(120);
}

function confetti(count = 60) {
  if (calm()) return;
  const layer = document.createElement("div");
  layer.className = "confetti";
  const colors = ["#ffcf33", "#ff6b57", "#35c27a", "#3d8bff", "#a46bff", "#ff8fcf"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("i");
    piece.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};` +
      `animation-delay:${Math.random() * .35}s;animation-duration:${1.2 + Math.random()}s;` +
      `--drift:${(Math.random() - .5) * 160}px;--spin:${(Math.random() - .5) * 900}deg`;
    layer.append(piece);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 2800);
}

function floatPoints(text, anchor) {
  if (calm()) return;
  const box = anchor.getBoundingClientRect();
  const node = document.createElement("div");
  node.className = "float-points";
  node.textContent = text;
  node.style.left = box.right - 70 + "px";
  node.style.top = box.top + "px";
  document.body.append(node);
  setTimeout(() => node.remove(), 1100);
}
