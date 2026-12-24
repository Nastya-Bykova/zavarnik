// Видео играет, пока оно на экране. Без звука, потому что браузеры не дают включать звук самим
const video = document.querySelector('.video video');
const soundButton = document.querySelector('.video__sound');

new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) video.play().catch(() => {});
  else video.pause();
}, { threshold: 0.4 }).observe(video);

soundButton.addEventListener('click', () => {
  video.muted = !video.muted;
  if (!video.muted) video.play().catch(() => {});
  soundButton.textContent = video.muted ? 'Включить звук' : 'Выключить звук';
});
