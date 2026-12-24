// Белые надписи постепенно проявляются, когда доходишь до них прокруткой
const growTexts = document.querySelectorAll('.moments__card h2, .moments__card p, .emotions__card h2');
growTexts.forEach(text => text.classList.add('grow'));

function growOnScroll() {
  growTexts.forEach(text => {
    // положение считаем по карточке: так надёжнее, пока надпись проявляется
    const top = text.parentElement.getBoundingClientRect().top + text.offsetTop;
    if (top < window.innerHeight * 0.8) text.classList.add('is-grown');
    else if (top > window.innerHeight) text.classList.remove('is-grown'); // повторится при следующей прокрутке
  });
}

window.addEventListener('scroll', growOnScroll, { passive: true });
window.addEventListener('resize', growOnScroll);
growOnScroll();
