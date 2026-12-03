/* Video facade. Nothing loads until a click, and only one player runs at a
   time. Keyboard: the play control is a real button, Escape closes. */
(function () {
  var ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; ' +
              'gyroscope; picture-in-picture; web-share';
  var current = null;

  /* One facade, two hosts. A play control carries either data-yt or data-vimeo.
     Vimeo's branding is switched off and dnt is on, so an embedded Vimeo
     credit looks like your work rather than someone else's player. */
  function srcFor(btn) {
    var yt = btn.getAttribute('data-yt');
    if (yt) return 'https://www.youtube-nocookie.com/embed/' + yt +
                   '?autoplay=1&rel=0&modestbranding=1&playsinline=1&color=white';
    var vm = btn.getAttribute('data-vimeo');
    if (vm) return 'https://player.vimeo.com/video/' + vm +
                   '?autoplay=1&title=0&byline=0&portrait=0&dnt=1&pip=0';
    return null;
  }

  function target(e) { return e.target instanceof Element ? e.target : null; }

  function close(panel, refocus) {
    if (!panel) return;
    var frame = panel.querySelector('.facade-frame');
    if (frame) frame.remove();
    panel.classList.remove('playing');
    var card = panel.closest('.case');
    if (card) card.classList.remove('card-playing');
    var btn = panel.querySelector('.play');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (current === panel) current = null;
    if (refocus && btn) btn.focus();
  }

  function open(panel, btn) {
    if (!panel || !btn) return;
    if (current && current !== panel) close(current, false);
    var src = srcFor(btn);
    if (!src) return;
    var title = btn.getAttribute('data-episode') || 'Episode';

    var safe = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;');
    var frame = document.createElement('div');
    frame.className = 'facade-frame';
    frame.innerHTML =
      '<div class="facade-video"><iframe src="' + src +
        '" title="' + safe + '" loading="lazy" allow="' + ALLOW +
        '" allowfullscreen></iframe></div>' +
      '<div class="facade-bar"><span class="mono">Now playing</span>' +
        '<strong>' + safe + '</strong>' +
        '<button class="facade-close" type="button">Close player</button></div>';

    panel.appendChild(frame);
    panel.classList.add('playing');
    var card = panel.closest('.case');
    if (card) card.classList.add('card-playing');
    btn.setAttribute('aria-expanded', 'true');
    current = panel;
    var closer = frame.querySelector('.facade-close');
    if (closer) closer.focus();
  }

  document.addEventListener('click', function (e) {
    var t = target(e);
    if (!t) return;
    var btn = t.closest('.play[data-yt], .play[data-vimeo]');
    if (btn) { e.preventDefault(); open(btn.closest('.case-media'), btn); return; }
    var closer = t.closest('.facade-close');
    if (closer) { e.preventDefault(); close(closer.closest('.case-media'), true); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) close(current, true);
  });
})();
