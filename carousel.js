// Карусель моделей: стрелки, свайп или перетаскивание мышью, клавиши ← →
const models = document.querySelector('.models');
const carousel = document.querySelector('.carousel');
const items = [...document.querySelectorAll('.model')];
const count = items.length;
const slots = { '-1': 10, 0: 500, 1: 984, 2: 1474 }; // left из макета, 2 — за краем

let center = 2;      // в центре сначала «Металлик»
let hovered = null;  // карточка под курсором
const positions = [];

const phoneScreen = window.matchMedia('(max-width: 600px)');
const phoneSlots = { '-1': -60, 0: 102, 1: 307, 2: 460 };
const unitValue = x => `calc(${x} * var(${phoneScreen.matches ? '--m' : '--u'}))`;

// увеличена карточка под курсором, а без наведения — центральная
function highlight() {
  const active = hovered ?? center;
  items.forEach((item, i) => item.classList.toggle('is-active', i === active));
}

function place() {
  items.forEach((item, i) => {
    const pos = (i - center + count + 1) % count - 1; // -1, 0, 1, 2
    const old = positions[i];

    // переход через край: карточка заезжает с нужной стороны, а не летит через весь экран
    if (old !== undefined && Math.abs(pos - old) > 1) {
      item.style.transition = 'none';
      item.style.left = unitValue(pos === -1 ? (phoneScreen.matches ? -220 : -450) : (phoneScreen.matches ? 460 : 1474));
      item.offsetWidth; // применить позицию до включения анимации
      item.style.transition = '';
    }

    positions[i] = pos;
    item.style.left = unitValue((phoneScreen.matches ? phoneSlots : slots)[pos]);
    item.style.opacity = pos === 2 ? 0 : 1;
    item.inert = pos === 2;
  });
  highlight();
}

function move(step) {
  center = (center + step + count) % count;
  hovered = null;
  place();
}

document.querySelector('.arrow--prev').addEventListener('click', () => move(-1));
document.querySelector('.arrow--next').addEventListener('click', () => move(1));

models.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});

items.forEach((item, i) => {
  item.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && hovered !== i) { hovered = i; highlight(); }
  });
});
carousel.addEventListener('pointerleave', () => { hovered = null; highlight(); });

// свайп; короткий тап по боковой карточке переносит её в центр
let startX = null;
carousel.addEventListener('pointerdown', e => {
  startX = e.target.closest('button, a') ? null : e.clientX;
});
window.addEventListener('pointerup', e => {
  if (startX === null) return;
  const shift = e.clientX - startX;
  startX = null;

  if (Math.abs(shift) > 50) return move(shift < 0 ? 1 : -1);

  const item = e.target.closest('.model');
  if (item && positions[items.indexOf(item)] !== 0) move(positions[items.indexOf(item)]);
});
window.addEventListener('pointercancel', () => { startX = null; });

phoneScreen.addEventListener('change', place);
place();

// Тачпад: движение двумя пальцами влево или вправо — один жест листает на одну карточку
let wheelSum = 0;
let wheelDone = false;
let wheelTimer;

models.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // вертикальная прокрутка как обычно
  e.preventDefault(); // чтобы браузер не переходил «назад»

  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => { wheelSum = 0; wheelDone = false; }, 180);
  if (wheelDone) return;

  wheelSum += e.deltaX;
  if (Math.abs(wheelSum) > 40) {
    wheelDone = true;
    move(wheelSum > 0 ? 1 : -1);
  }
}, { passive: false });
