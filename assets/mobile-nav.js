/* Shared mobile navigation toggle for Pulp Editorial Dark header. */
(function () {
  var toggle = document.querySelector('nav.site .nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!toggle || !menu || toggle.dataset.bound === '1') return;
  toggle.dataset.bound = '1';

  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.textContent = open ? '✕' : '☰';
  }

  toggle.addEventListener('click', function () {
    setOpen(!menu.classList.contains('open'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false);
  });
})();
