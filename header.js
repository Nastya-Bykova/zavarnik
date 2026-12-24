// Шапка: светлая на тёмных фото и видео, коричневая на светлом фоне
const header = document.querySelector('header');
const darkBlocks = document.querySelectorAll('.hero__bg, .video, .moment--left, .order > img');

function colorHeader() {
  const unit = Math.min(window.innerWidth, 1440) / 1440;
  const line = 58 * unit; // середина строки меню

  const onDark = [...darkBlocks].some(block => {
    const rect = block.getBoundingClientRect();
    // верх кухни за формой светлый (шкафы), поэтому считаем его светлым фоном
    const skip = block.matches('.order > img') ? 150 * unit : 0;
    return rect.top + skip <= line - 30 * unit && rect.bottom >= line + 30 * unit;
  });
  header.classList.toggle('on-light', !onDark);
}

window.addEventListener('scroll', colorHeader, { passive: true });
window.addEventListener('resize', colorHeader);
colorHeader();
