/* Visit counting is opt-in: nothing is stored for analytics until the reader says yes. */
(function () {
  var STORE = 'as_analytics';
  var read = function () { try { return window.localStorage.getItem(STORE); } catch (err) { return null; } };
  var write = function (val) { try { window.localStorage.setItem(STORE, val); } catch (err) {} };
  var tell = function (val) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', { analytics_storage: val === 'on' ? 'granted' : 'denied' });
  };
  function ask() {
    if (document.querySelector('.as-cookie')) return;
    var box = document.createElement('aside');
    box.className = 'as-cookie';
    box.setAttribute('aria-label', 'Analytics cookies');
    box.innerHTML =
      '<p>OK to count your visit? It uses analytics cookies and nothing else. <a href="/privacy.html">Privacy</a></p>' +
      '<div class="as-cookie-btns"><button type="button" data-v="off">No thanks</button>' +
      '<button type="button" data-v="on" class="as-cookie-yes">OK</button></div>';
    box.addEventListener('click', function (ev) {
      var v = ev.target && ev.target.getAttribute && ev.target.getAttribute('data-v');
      if (!v) return;
      write(v); tell(v); box.parentNode.removeChild(box);
    });
    document.body.appendChild(box);
  }
  function start() {
    if (read() === null) ask();
    Array.prototype.forEach.call(document.querySelectorAll('.cookie-choice'), function (link) {
      link.addEventListener('click', function (ev) { ev.preventDefault(); ask(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
