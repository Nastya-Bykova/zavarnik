const form = document.querySelector('.order__form');
const phone = form.querySelector('.field--phone');

// маска телефона +7 (___) ___-__-__
phone.addEventListener('input', () => {
  let digits = phone.value.replace(/\D/g, '');
  if (phone.value.startsWith('+7') || (digits.length === 11 && /^[78]/.test(digits))) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  const [a, b, c, d] = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8)];
  phone.value = digits && '+7 (' + a + (b && ') ' + b) + (c && '-' + c) + (d && '-' + d);
});

// учебный проект: данные никуда не отправляются и не сохраняются
form.addEventListener('submit', e => {
  e.preventDefault();
  form.reset();
  form.querySelector('.order__done').textContent = 'Это учебный проект: заявка никуда не отправлена.';
});
