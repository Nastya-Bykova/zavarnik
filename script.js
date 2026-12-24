// Картинки собраны в центре и разлетаются по местам при прокрутке
const section = document.querySelector('.brew');
const stage = document.querySelector('.brew__stage');
const photos = document.querySelectorAll('.photo');

// углы поворота, как на макете
const angles = [4.6, -10.1, -5.4, 7.1];

function update() {
  const phone = window.innerWidth <= 600;
  const unit = phone ? window.innerWidth / 390 : Math.min(window.innerWidth, 1440) / 1440; // 1px макета
  const distance = section.offsetHeight - stage.offsetHeight;
  const stickyTop = parseFloat(getComputedStyle(stage).top);
  const passed = stickyTop - section.getBoundingClientRect().top;

  // прогресс: 0 — картинки в кучке, 1 — на своих местах
  let progress = distance > 0 ? Math.min(Math.max(passed / distance, 0), 1) : 1;

  // плавное начало и конец движения
  const eased = progress * progress * (3 - 2 * progress);
  const rest = 1 - eased;

  // на широком экране картинки стоят у краёв окна, дальше от центра
  const extra = (stage.offsetWidth - 1440 * unit) / 2;

  photos.forEach((photo, i) => {
    const x = (phone ? photo.dataset.mx * unit : photo.dataset.x * unit + Math.sign(photo.dataset.x) * extra) * rest;
    const y = (phone ? photo.dataset.my : photo.dataset.y) * unit * rest;
    photo.style.transform = `translate(${x}px, ${y}px) rotate(${angles[i]}deg)`;
  });
}

window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update);
update();

// Карточки появляются по очереди при прокрутке: слева, справа, слева
const why = document.querySelector('.why');
const cards = document.querySelectorAll('.card');
// высота каждой карточки внутри блока (px макета)
const cardTops = [377, 526, 749];

function showCards() {
  const phone = window.innerWidth <= 600;
  const unit = why.offsetWidth / (phone ? 390 : 1440);
  const tops = phone ? [243, 669, 819] : cardTops;
  const top = why.getBoundingClientRect().top;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let queue = 0; // если открылись сразу несколько, показываем их друг за другом

  cards.forEach((card, i) => {
    const cardTop = top + tops[i] * unit;
    const visible = cardTop < window.innerHeight * 0.75 || atBottom;

    if (visible && !card.classList.contains('is-visible')) {
      card.style.transitionDelay = `${queue++ * 0.5}s`;
      card.classList.add('is-visible');
    } else if (!visible) {
      card.style.transitionDelay = '0s';
      card.classList.remove('is-visible');
    }
  });
}

document.documentElement.classList.add('js');
window.addEventListener('scroll', showCards, { passive: true });
window.addEventListener('resize', showCards);
showCards();
