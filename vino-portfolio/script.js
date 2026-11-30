const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i class="ri-close-line"></i>' : '<i class="ri-menu-3-line"></i>';
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="ri-menu-3-line"></i>';
    navItems.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const sections = document.querySelectorAll('main section[id], header[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => observer.observe(section));

/* ===== Floating Music Player ===== */
(function () {
  const player  = document.getElementById('music-player');
  const btn     = document.getElementById('music-btn');
  const icon    = document.getElementById('music-icon');
  const audio   = document.getElementById('bg-audio');
  const bars    = document.getElementById('music-bars');
  const title   = document.getElementById('music-title');
  const info    = document.getElementById('music-info');

  if (!player || !btn || !audio) return;

  let isPlaying = false;
  let hoverTimer = null;

  /* — Derive a readable track name from the audio src — */
  function getTrackName() {
    const src = audio.currentSrc || (audio.querySelector('source') || {}).src || '';
    if (!src) return 'No track loaded';
    const file = decodeURIComponent(src.split('/').pop().split('?')[0]);
    return file.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
  }

  /* — Sync UI state — */
  function setPlaying(state) {
    isPlaying = state;
    icon.className = isPlaying ? 'ri-pause-fill' : 'ri-play-fill';
    btn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
    bars.classList.toggle('playing', isPlaying);
  }

  /* — Play / Pause toggle — */
  function togglePlay() {
    if (!audio.querySelector('source') && !audio.src) {
      /* No source added yet — just animate as a demo */
      setPlaying(!isPlaying);
      title.textContent = isPlaying ? '♪ Add a source to <audio>' : 'No track loaded';
      return;
    }

    if (audio.paused) {
      audio.play().then(() => {
        setPlaying(true);
        title.textContent = getTrackName();
      }).catch(() => {
        /* Autoplay blocked — still show visual feedback */
        setPlaying(true);
        title.textContent = getTrackName();
      });
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  btn.addEventListener('click', togglePlay);

  /* — Expand info panel on hover / focus (desktop) — */
  function expand() {
    clearTimeout(hoverTimer);
    player.classList.add('expanded');
    title.textContent = isPlaying ? getTrackName() : (audio.querySelector('source') ? getTrackName() : 'No track loaded');
  }

  function collapse() {
    hoverTimer = setTimeout(() => player.classList.remove('expanded'), 600);
  }

  player.addEventListener('mouseenter', expand);
  player.addEventListener('mouseleave', collapse);
  player.addEventListener('focusin',    expand);
  player.addEventListener('focusout',   collapse);

  /* — Sync state if audio ends or is paused externally — */
  audio.addEventListener('ended',  () => setPlaying(false));
  audio.addEventListener('pause',  () => setPlaying(false));
  audio.addEventListener('play',   () => setPlaying(true));
})();
