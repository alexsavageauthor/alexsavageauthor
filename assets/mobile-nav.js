/* Shared mobile navigation toggle with keyboard focus trap. */
(function () {
  var toggle = document.querySelector('nav.site .nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!toggle || !menu || toggle.dataset.bound === '1') return;
  toggle.dataset.bound = '1';

  function getFocusable() {
    var items = [toggle];
    var links = menu.querySelectorAll('a[href], button:not([disabled])');
    for (var i = 0; i < links.length; i++) items.push(links[i]);
    return items;
  }

  function setOpen(open, restoreFocus) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.textContent = open ? '✕' : '☰';
    if (open) {
      var firstLink = menu.querySelector('a[href]');
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(!menu.classList.contains('open'), false);
  });

  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false, false);
  });

  document.addEventListener('keydown', function (e) {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false, true);
      return;
    }
    if (e.key === 'Tab') {
      var focusable = getFocusable();
      if (focusable.length < 2) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
