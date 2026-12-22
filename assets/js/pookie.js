/**
 * IVY STUDIO — GEN-Z AESTHETIC INTERACTIVE SUITE
 * 1. Live 3-Theme Switcher (Pookie Rose 🎀, Matcha Oat 🍵, Lavender Haze ☁️)
 * 2. Aesthetic Spotify Mini-Player Widget
 * 3. Daily Pookie Affirmation Generator
 * 4. Space Rental Hourly Calculator
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initHeroVideo();
  initMiniPlayer();
  initAffirmationGenerator();
  initRentalCalculator();
  initModals();
});

/* --- 0. FULL-SCREEN HERO BACKGROUND VIDEO & CONTROLS --- */
function initHeroVideo() {
  const bgVideo = document.getElementById('hero-bg-video');
  const fgVideo = document.getElementById('hero-reel-video');
  const playBtn = document.getElementById('hero-video-play');
  const muteBtn = document.getElementById('hero-video-mute');
  const clipBtns = document.querySelectorAll('[data-hero-clip]');
  const captionEl = document.getElementById('hero-reel-caption');

  if (!bgVideo && !fgVideo) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clips = {
    '0': {
      bgSrc: 'assets/videos/hero_bg.mp4',
      fgSrc: 'assets/videos/hero_reel_clean.mp4',
      poster: 'assets/images/hero_bg_poster.jpg',
      caption: '1st Class at our New Studio • Shastri Nagar'
    },
    '1': {
      bgSrc: 'assets/videos/studio_reel_1.mp4',
      fgSrc: 'assets/videos/studio_reel_1.mp4',
      poster: 'assets/images/thumb_studio_reel_1.jpg',
      caption: 'Bachata Dance Workshop • Ft. Girrish'
    },
    '2': {
      bgSrc: 'assets/videos/studio_reel_3.mp4',
      fgSrc: 'assets/videos/studio_reel_3.mp4',
      poster: 'assets/images/thumb_studio_reel_3.jpg',
      caption: 'Couple Choreography Highlight • @ivy_fitness_studio'
    }
  };

  function safePlay(v) {
    if (!v || prefersReduced) return;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

  if (prefersReduced) {
    if (bgVideo) bgVideo.pause();
    if (fgVideo) fgVideo.pause();
    if (playBtn) playBtn.innerHTML = '<i class="ph-fill ph-play"></i>';
  } else {
    safePlay(bgVideo);
    safePlay(fgVideo);
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      const refVideo = fgVideo || bgVideo;
      const shouldPlay = refVideo.paused;
      if (shouldPlay) {
        if (bgVideo) bgVideo.play().catch(() => {});
        if (fgVideo) fgVideo.play().catch(() => {});
        playBtn.innerHTML = '<i class="ph-fill ph-pause"></i>';
        playBtn.setAttribute('aria-label', 'Pause studio video');
      } else {
        if (bgVideo) bgVideo.pause();
        if (fgVideo) fgVideo.pause();
        playBtn.innerHTML = '<i class="ph-fill ph-play"></i>';
        playBtn.setAttribute('aria-label', 'Play studio video');
      }
    });
  }

  if (muteBtn && fgVideo) {
    muteBtn.addEventListener('click', () => {
      fgVideo.muted = !fgVideo.muted;
      if (!fgVideo.muted && fgVideo.paused) {
        if (bgVideo) bgVideo.play().catch(() => {});
        fgVideo.play().catch(() => {});
        if (playBtn) playBtn.innerHTML = '<i class="ph-fill ph-pause"></i>';
      }
      muteBtn.innerHTML = fgVideo.muted
        ? '<i class="ph-bold ph-speaker-slash"></i>'
        : '<i class="ph-bold ph-speaker-high"></i>';
      muteBtn.setAttribute('aria-label', fgVideo.muted ? 'Unmute video sound' : 'Mute video sound');
    });
  }

  clipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-hero-clip');
      const clip = clips[idx];
      if (!clip) return;

      clipBtns.forEach(b => b.classList.toggle('active', b === btn));
      const wasMuted = fgVideo ? fgVideo.muted : true;

      if (bgVideo) {
        bgVideo.poster = clip.poster;
        bgVideo.src = clip.bgSrc;
        bgVideo.load();
        safePlay(bgVideo);
      }
      if (fgVideo) {
        fgVideo.poster = clip.poster;
        fgVideo.src = clip.fgSrc;
        fgVideo.muted = wasMuted;
        fgVideo.load();
        safePlay(fgVideo);
      }
      if (captionEl) captionEl.textContent = clip.caption;
      if (playBtn && !prefersReduced) {
        playBtn.innerHTML = '<i class="ph-fill ph-pause"></i>';
      }
    });
  });

  // Pause background ambient video when scrolled far past hero to save battery
  if (bgVideo && 'IntersectionObserver' in window) {
    const heroSection = bgVideo.closest('.hero-video-section');
    if (heroSection) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) {
            bgVideo.pause();
          } else if (!prefersReduced && (!fgVideo || !fgVideo.paused)) {
            safePlay(bgVideo);
          }
        });
      }, { threshold: 0.05 });
      obs.observe(heroSection);
    }
  }
}

/* --- 1. DYNAMIC THEME SWITCHER --- */
function initThemeSwitcher() {
  const storageKey = 'ivy-studio-theme-v2';
  const savedTheme = localStorage.getItem(storageKey) || 'matcha-oat';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeButtons(savedTheme);

  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const theme = btn.getAttribute('data-set-theme');
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(storageKey, theme);
      updateThemeButtons(theme);
    });
  });
}

function updateThemeButtons(theme) {
  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    if (btn.getAttribute('data-set-theme') === theme) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/* --- 2. SPOTIFY AESTHETIC MINI-PLAYER --- */
function initMiniPlayer() {
  const playBtn = document.getElementById('spotify-play-toggle');
  const bars = document.querySelectorAll('.sound-bar');
  const trackTitle = document.getElementById('spotify-track-title');
  const trackArtist = document.getElementById('spotify-track-artist');

  const tracks = [
    { title: "Espresso (Pilates Remix)", artist: "Sabrina Carpenter" },
    { title: "Boy's a Liar Pt. 2 (Dance Flip)", artist: "PinkPantheress" },
    { title: "Greedy (High BPM Zumba)", artist: "Tate McRae" },
    { title: "Super Shy (Balletcore Chill)", artist: "NewJeans" }
  ];
  let trackIdx = 0;
  let isPlaying = true;

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      const icon = playBtn.querySelector('i');
      if (icon) {
        icon.className = isPlaying ? 'ph-fill ph-pause' : 'ph-fill ph-play';
      }
      bars.forEach(b => {
        b.style.animationPlayState = isPlaying ? 'running' : 'paused';
      });
    });
  }

  // Next Track on double click or song title click
  if (trackTitle) {
    trackTitle.parentElement.style.cursor = 'pointer';
    trackTitle.parentElement.addEventListener('click', () => {
      trackIdx = (trackIdx + 1) % tracks.length;
      trackTitle.textContent = tracks[trackIdx].title;
      if (trackArtist) trackArtist.textContent = tracks[trackIdx].artist;
    });
  }
}

/* --- 3. DAILY POOKIE AFFIRMATION GENERATOR --- */
function initAffirmationGenerator() {
  const btn = document.getElementById('btn-new-affirmation');
  const textEl = document.getElementById('pookie-affirmation-text');
  const emojiEl = document.getElementById('pookie-affirmation-emoji');

  const affirmations = [
    { text: "Romanticize your warm-up and hydrate like a queen ✨", emoji: "✨" },
    { text: "Strong, soft, and completely in your main character era 💖", emoji: "🎀" },
    { text: "Your posture is an aesthetic. Stand tall, pookie 🩰", emoji: "🩰" },
    { text: "Do your pilates, drink your matcha, protect your peace 🍵", emoji: "🍵" },
    { text: "Consistency looks gorgeous on you. You're glowing! 🌸", emoji: "🌸" },
    { text: "Mindful movements today, radiant energy forever ✨", emoji: "✨" }
  ];

  if (btn && textEl) {
    btn.addEventListener('click', () => {
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => btn.style.transform = '', 150);
      const randomItem = affirmations[Math.floor(Math.random() * affirmations.length)];
      textEl.style.opacity = '0';
      setTimeout(() => {
        textEl.textContent = `"${randomItem.text}"`;
        if (emojiEl) emojiEl.textContent = randomItem.emoji;
        textEl.style.opacity = '1';
      }, 200);
    });
  }
}

/* --- 4. SPACE RENTAL CALCULATOR --- */
function initRentalCalculator() {
  const hoursInput = document.getElementById('rental-hours');
  const planSelect = document.getElementById('rental-plan');
  const totalDisplay = document.getElementById('rental-total-display');

  function calculate() {
    if (!hoursInput || !totalDisplay) return;
    const hrs = Math.max(1, parseInt(hoursInput.value || '1', 10));
    const ratePerHr = planSelect ? parseInt(planSelect.value || '799', 10) : 799;
    const total = hrs * ratePerHr;
    totalDisplay.textContent = `₹${total.toLocaleString('en-IN')}`;
  }

  if (hoursInput) hoursInput.addEventListener('input', calculate);
  if (planSelect) planSelect.addEventListener('change', calculate);
}

/* --- 5. MODAL SYSTEM --- */
function initModals() {
  const openButtons = document.querySelectorAll('[data-open-booking]');
  const modal = document.getElementById('booking-modal');
  const closeButtons = document.querySelectorAll('[data-close-modal]');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }
}
