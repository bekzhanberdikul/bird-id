"use strict";
// Убираем из игры виды, которые нельзя считать документально подтверждёнными для Казахстана
// по книге A. Wassink (2025):
//  1) виды из Приложения 1 (в kzstatus.js у них флаг u): шкур, фото и описаний нет;
//  2) виды, которых в книге нет совсем (ни в основном списке, ни в приложении).
// Данные о них остаются в файлах; чтобы вернуть виды в игру, поставьте false.
const HIDE_UNCONFIRMED = true;

const NOT_IN_BOOK = new Set([
  "Porphyrio porphyrio", "Anarhynchus mongolus", "Sternula saundersi", "Puffinus yelkouan", "Gulosus aristotelis",
  "Buteo refectus", "Phylloscopus nitidus", "Anthus rubescens", "Serinus serinus", "Emberiza fucata",
]);

if (HIDE_UNCONFIRMED) {
  for (let i = BIRDS.length - 1; i >= 0; i--) {
    if (KZSTATUS[BIRDS[i].latin]?.u || NOT_IN_BOOK.has(BIRDS[i].latin)) BIRDS.splice(i, 1);
  }
}
