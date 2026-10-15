// Бургер раздела «Статьи» - урезанная копия setMenu главной (Vitrina.dc.html).
(function () {
  var btn = document.getElementById('burger');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  function setMenu(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню');
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 720 && !menu.hidden) setMenu(false); });
})();
