/* ==========================================================================
   CELEBRATION KEEPSAKE EDITION — INTERACTIVE SCRIPT
   Edit the CONFIG object below to personalize name, date, songs, and wishes.
   ========================================================================== */

const CONFIG = {
  siblingName: 'Adek Tersayang',
  celebrationDay: 18,
  celebrationMonth: 12, // 1 = January ... 12 = December
  celebrationYear: 2026,
  badgeLabel: 'PROUD OF YOU',
  tracks: [
    {
      title: 'One of the Girls',
      artist: 'The Weeknd, JENNIE & Lily-Rose Depp',
      duration: '4:04',
      src: 'assets/one-of-the-girls.mp3',
      melodyKey: 'oneOfTheGirls',
      youtubeUrl: 'https://www.youtube.com/results?search_query=One+of+the+Girls+The+Weeknd+Jennie+Lily-Rose+Depp'
    },
    {
      title: 'Golden Milestone (Music Box)',
      artist: 'Special For You',
      duration: '0:24',
      src: '',
      melodyKey: 'celebration',
      youtubeUrl: 'https://www.youtube.com/results?search_query=One+of+the+Girls+The+Weeknd+Jennie+Lily-Rose+Depp'
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  initPersonalization();
  initScrollHeaderAndReveals();
  initAmbientParticles();
  initTiltCards();
  initCalendar();
  initGiftBoxInteraction();
  initMusicPlayer();
  initPhotoUploads();
  initEnvelope();
});

/* --------------------------------------------------------------------------
   1. PERSONALIZATION
   -------------------------------------------------------------------------- */
function initPersonalization() {
  const nameHero = document.getElementById('sibling-name-hero');
  const plaque = document.getElementById('gift-plaque-text');
  const dateBadge = document.getElementById('hero-date-badge');
  const ageBadge = document.getElementById('hero-age-badge');

  if (nameHero) nameHero.textContent = CONFIG.siblingName;
  if (plaque) plaque.textContent = `For ${CONFIG.siblingName.split(' ')[0]} ♥`;

  const monthShort = new Date(CONFIG.celebrationYear, CONFIG.celebrationMonth - 1, 1)
    .toLocaleString('en-US', { month: 'short' })
    .toUpperCase();
  if (dateBadge) dateBadge.textContent = `${CONFIG.celebrationDay} ${monthShort}`;
  if (ageBadge) ageBadge.textContent = CONFIG.badgeLabel;
}

/* --------------------------------------------------------------------------
   2. SCROLL HEADER & SECTION REVEALS
   -------------------------------------------------------------------------- */
function initScrollHeaderAndReveals() {
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const sections = document.querySelectorAll('.reveal-section');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.14 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   3. AMBIENT FLOATING PARTICLES (Soft Dust Motes)
   -------------------------------------------------------------------------- */
function initAmbientParticles() {
  const container = document.getElementById('ambient-particles');
  if (!container) return;

  const count = 26;

  for (let i = 0; i < count; i++) {
    const mote = document.createElement('span');
    mote.className = 'ambient-particle';
    const size = 2.5 + Math.random() * 4;
    mote.style.width = `${size}px`;
    mote.style.height = `${size}px`;
    mote.style.left = `${Math.random() * 100}%`;
    mote.style.animationDuration = `${12 + Math.random() * 15}s`;
    mote.style.animationDelay = `${-Math.random() * 18}s`;
    container.appendChild(mote);
  }
}

/* --------------------------------------------------------------------------
   4. INTERACTIVE 3D TILT CARDS
   -------------------------------------------------------------------------- */
function initTiltCards() {
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* --------------------------------------------------------------------------
   5. DYNAMIC SCRAPBOOK CALENDAR
   -------------------------------------------------------------------------- */
function initCalendar() {
  const monthEl = document.getElementById('cal-month');
  const yearEl = document.getElementById('cal-year');
  const daysEl = document.getElementById('cal-days');
  if (!daysEl) return;

  const monthName = new Date(CONFIG.celebrationYear, CONFIG.celebrationMonth - 1, 1)
    .toLocaleString('en-US', { month: 'long' });
  monthEl.textContent = monthName;
  yearEl.textContent = CONFIG.celebrationYear;

  const firstDay = new Date(CONFIG.celebrationYear, CONFIG.celebrationMonth - 1, 1).getDay();
  const totalDays = new Date(CONFIG.celebrationYear, CONFIG.celebrationMonth, 0).getDate();

  daysEl.innerHTML = '';
  for (let i = 0; i < firstDay; i++) {
    daysEl.appendChild(document.createElement('span'));
  }

  for (let d = 1; d <= totalDays; d++) {
    const cell = document.createElement('span');
    cell.textContent = d;
    if (d === CONFIG.celebrationDay) {
      cell.className = 'bday-day';
      cell.title = 'Hari Spesial!';
    }
    daysEl.appendChild(cell);
  }
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE LUXURY GIFT BOX (Open / Celebrate / Reset)
   -------------------------------------------------------------------------- */
function initGiftBoxInteraction() {
  const openBtn = document.getElementById('open-gift-btn');
  const celebrateBtn = document.getElementById('celebrate-btn');
  const resetBtn = document.getElementById('reset-gift-btn');
  const giftContainer = document.getElementById('gift-container');
  const aura = document.getElementById('gift-aura');
  const statusMsg = document.getElementById('gift-status-msg');
  if (!openBtn || !giftContainer) return;

  let isOpened = false;

  function playSparkleChime(notes = [523.25, 659.25, 783.99, 1046.5]) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = ctx.currentTime + i * 0.085;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.46);
      });
    } catch {
      // AudioContext optional
    }
  }

  function openGift() {
    if (isOpened) {
      launchConfetti(110);
      playSparkleChime([659.25, 783.99, 1046.5]);
      return;
    }
    isOpened = true;
    giftContainer.classList.add('opened');
    if (aura) aura.classList.add('lit');
    resetBtn.hidden = false;
    openBtn.textContent = 'Beri Tepuk Tangan';
    statusMsg.textContent = 'Selamat! Medali kebanggaan ini khusus buat pencapaian hebatmu!';
    playSparkleChime();
    launchConfetti(150);
  }

  function closeGift() {
    isOpened = false;
    giftContainer.classList.remove('opened');
    if (aura) aura.classList.remove('lit');
    resetBtn.hidden = true;
    openBtn.textContent = 'Buka Kado';
    statusMsg.textContent = 'Kado spesial siap dibuka lagi — klik "Buka Kado" kapan saja!';
  }

  openBtn.addEventListener('click', openGift);
  giftContainer.addEventListener('click', openGift);
  giftContainer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGift();
    }
  });

  celebrateBtn.addEventListener('click', () => {
    playSparkleChime([587.33, 739.99, 880.0, 1174.66]);
    launchConfetti(130);
    statusMsg.textContent = 'Waktunya merayakan! Terus bersinar dan banggakan dirimu sendiri!';
  });

  resetBtn.addEventListener('click', closeGift);
}

/* --------------------------------------------------------------------------
   7. VINYL MUSIC PLAYER (HTML5 Audio + Built-in Web Audio Fallback)
   -------------------------------------------------------------------------- */
function initMusicPlayer() {
  const audio = document.getElementById('bg-audio');
  const vinyl = document.getElementById('vinyl-record');
  const tonearm = document.getElementById('tonearm');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const prevBtn = document.getElementById('prev-track-btn');
  const nextBtn = document.getElementById('next-track-btn');
  const quickBtn = document.getElementById('quick-music-btn');
  const quickLabel = document.getElementById('quick-music-label');
  const heroPlayBtn = document.getElementById('hero-play-btn');
  const seekBar = document.getElementById('seek-bar');
  const currentTimeEl = document.getElementById('current-time');
  const totalTimeEl = document.getElementById('total-time');
  const titleEl = document.getElementById('track-title');
  const artistEl = document.getElementById('track-artist');
  const vinylLabelTitle = document.getElementById('vinyl-label-title');
  const tracklistEl = document.getElementById('tracklist');
  const customInput = document.getElementById('custom-audio-input');
  const ytLink = document.getElementById('youtube-song-link');

  let currentIndex = 0;
  let isPlaying = false;
  let synthTimer = null;
  let synthStep = 0;
  let audioCtx = null;

  // Built-in dreamy melodies (used when no local MP3 file is attached yet)
  const melodies = {
    oneOfTheGirls: [
      [277.18, 0.55], [329.63, 0.45], [369.99, 0.65], [329.63, 0.45], [277.18, 0.75],
      [246.94, 0.55], [277.18, 0.45], [329.63, 0.65], [293.66, 0.55], [246.94, 0.85],
      [220.00, 0.55], [277.18, 0.45], [329.63, 0.55], [415.30, 0.65], [369.99, 0.55],
      [329.63, 0.65], [277.18, 0.55], [246.94, 0.55], [220.00, 1.05]
    ],
    celebration: [
      [261.63, 0.35], [329.63, 0.35], [392.00, 0.5], [523.25, 0.75],
      [440.00, 0.4], [392.00, 0.4], [329.63, 0.6], [293.66, 0.6],
      [349.23, 0.35], [440.00, 0.35], [523.25, 0.6], [587.33, 0.5], [523.25, 1.0]
    ]
  };

  function getActiveMelody() {
    const key = CONFIG.tracks[currentIndex]?.melodyKey || 'oneOfTheGirls';
    return melodies[key] || melodies.oneOfTheGirls;
  }

  function renderTracklist() {
    tracklistEl.innerHTML = '';
    CONFIG.tracks.forEach((track, idx) => {
      const li = document.createElement('li');
      if (idx === currentIndex) li.classList.add('active');
      li.innerHTML = `
        <span><strong class="track-num">0${idx + 1}.</strong> ${track.title}</span>
        <span>${track.duration}</span>
      `;
      li.addEventListener('click', () => {
        loadTrack(idx, true);
      });
      tracklistEl.appendChild(li);
    });
  }

  function loadTrack(idx, autoPlay = false) {
    stopSynth();
    audio.pause();
    audio.currentTime = 0;
    synthStep = 0;
    currentIndex = idx;
    const track = CONFIG.tracks[idx];
    titleEl.textContent = track.title;
    artistEl.textContent = track.artist;
    vinylLabelTitle.textContent = track.title.slice(0, 10).toUpperCase();
    totalTimeEl.textContent = track.duration;
    currentTimeEl.textContent = '0:00';
    seekBar.value = 0;
    if (ytLink && track.youtubeUrl) {
      ytLink.href = track.youtubeUrl;
    }

    if (track.src) {
      audio.src = track.src;
      audio.load();
    } else {
      audio.removeAttribute('src');
      audio.load();
    }

    renderTracklist();
    if (autoPlay) {
      startPlayback();
    } else {
      setPlayingUI(false);
    }
  }

  function setPlayingUI(playing) {
    isPlaying = playing;
    playPauseBtn.textContent = playing ? '⏸' : '▶';
    quickLabel.textContent = playing ? 'PAUSE SONG' : 'PLAY SONG';
    quickBtn.classList.toggle('playing', playing);
    heroPlayBtn.textContent = playing ? 'JEDA LAGU' : 'PUTAR LAGU KESUKAANMU';
    vinyl.classList.toggle('spinning', playing);
    tonearm.classList.toggle('active', playing);
  }

  async function ensureAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
  }

  function playSynthNote() {
    if (!isPlaying) return;
    const melody = getActiveMelody();
    const [freq, dur] = melody[synthStep % melody.length];

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.9);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur);

    synthStep = (synthStep + 1) % melody.length;
    const pct = (synthStep / melody.length) * 100;
    seekBar.value = pct;
    const secs = Math.floor((pct / 100) * 24);
    currentTimeEl.textContent = `0:${secs.toString().padStart(2, '0')}`;

    synthTimer = setTimeout(playSynthNote, dur * 620);
  }

  function stopSynth() {
    if (synthTimer) {
      clearTimeout(synthTimer);
      synthTimer = null;
    }
  }

  async function startPlayback() {
    stopSynth();
    const track = CONFIG.tracks[currentIndex];
    if (track.src) {
      setPlayingUI(true);
      try {
        await audio.play();
        return;
      } catch {
        // Fallback to built-in synth melody if local MP3 is not present
      }
    }

    if (track.melodyKey) {
      setPlayingUI(true);
      await ensureAudioCtx();
      if (isPlaying) playSynthNote();
    } else {
      setPlayingUI(false);
      customInput.click();
    }
  }

  function pausePlayback() {
    setPlayingUI(false);
    audio.pause();
    stopSynth();
  }

  function togglePlayback() {
    if (isPlaying) pausePlayback();
    else startPlayback();
  }

  playPauseBtn.addEventListener('click', togglePlayback);
  quickBtn.addEventListener('click', togglePlayback);
  heroPlayBtn.addEventListener('click', togglePlayback);

  prevBtn.addEventListener('click', () => {
    const prev = (currentIndex - 1 + CONFIG.tracks.length) % CONFIG.tracks.length;
    loadTrack(prev, true);
  });

  nextBtn.addEventListener('click', () => {
    const next = (currentIndex + 1) % CONFIG.tracks.length;
    loadTrack(next, true);
  });

  audio.addEventListener('loadedmetadata', () => {
    if (!audio.duration || !Number.isFinite(audio.duration)) return;
    const formatted = formatTime(audio.duration);
    CONFIG.tracks[currentIndex].duration = formatted;
    totalTimeEl.textContent = formatted;
    renderTracklist();
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    totalTimeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('ended', () => {
    const next = (currentIndex + 1) % CONFIG.tracks.length;
    loadTrack(next, true);
  });

  seekBar.addEventListener('input', () => {
    const track = CONFIG.tracks[currentIndex];
    if (track.src && audio.duration) {
      audio.currentTime = (seekBar.value / 100) * audio.duration;
    } else {
      const melody = getActiveMelody();
      synthStep = Math.floor((seekBar.value / 100) * melody.length) % melody.length;
      const secs = Math.floor((seekBar.value / 100) * 24);
      currentTimeEl.textContent = `0:${secs.toString().padStart(2, '0')}`;
    }
  });

  // Allow user to pick a local MP3/WAV file right in browser and replace track 0
  customInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    CONFIG.tracks[0] = {
      title: cleanName || 'One of the Girls',
      artist: 'The Weeknd, JENNIE & Lily-Rose Depp',
      duration: '...',
      src: url,
      melodyKey: 'oneOfTheGirls',
      youtubeUrl: CONFIG.tracks[0].youtubeUrl
    };
    loadTrack(0, true);
  });

  loadTrack(0, false);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/* --------------------------------------------------------------------------
   8. INTERACTIVE PHOTO UPLOADS FOR SCRAPBOOK FRAMES
   -------------------------------------------------------------------------- */
function initPhotoUploads() {
  const slots = [
    { trigger: document.getElementById('photo-slot-1'), input: document.getElementById('upload-photo-1'), img: document.getElementById('memory-img-1'), ph: document.getElementById('photo-ph-1') },
    { trigger: document.querySelector('[data-photo="2"]'), input: document.getElementById('upload-photo-2'), img: document.getElementById('memory-img-2'), ph: document.getElementById('photo-ph-2') },
    { trigger: document.querySelector('[data-photo="3"]'), input: document.getElementById('upload-photo-3'), img: document.getElementById('memory-img-3'), ph: document.getElementById('photo-ph-3') },
    { trigger: document.querySelector('[data-photo="4"]'), input: document.getElementById('upload-photo-4'), img: document.getElementById('memory-img-4'), ph: document.getElementById('photo-ph-4') },
    { trigger: document.getElementById('photo-slot-5'), input: document.getElementById('upload-photo-5'), img: document.getElementById('memory-img-5'), ph: null },
    { trigger: document.getElementById('photo-slot-6'), input: document.getElementById('upload-photo-6'), img: document.getElementById('memory-img-6'), ph: null }
  ];

  slots.forEach(({ trigger, input, img, ph }) => {
    if (!trigger || !input) return;
    trigger.addEventListener('click', () => input.click());
    input.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      img.src = URL.createObjectURL(file);
      img.hidden = false;
      if (ph) ph.style.display = 'none';
    });
  });
}

/* --------------------------------------------------------------------------
   9. INTERACTIVE ENVELOPE & LETTER
   -------------------------------------------------------------------------- */
function initEnvelope() {
  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('envelope-hint');
  if (!envelope) return;

  const toggle = () => {
    envelope.classList.toggle('open');
    const isOpen = envelope.classList.contains('open');
    hint.textContent = isOpen ? 'Klik lagi untuk menutup amplop' : 'Klik amplop untuk membuka surat';
    if (isOpen) launchConfetti(60);
  };

  envelope.addEventListener('click', toggle);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
}

/* --------------------------------------------------------------------------
   10. CONFETTI BURST ENGINE (Canvas)
   -------------------------------------------------------------------------- */
function launchConfetti(count = 100) {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#faf3e8', '#d91b2e', '#dfc07c', '#e9c5c9', '#881325'];
  const pieces = Array.from({ length: count }, () => ({
    x: canvas.width * (0.25 + Math.random() * 0.5),
    y: canvas.height * 0.55,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 13 - 4,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vRot;
      if (p.y < canvas.height + 30) alive = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });

    frame++;
    if (alive && frame < 180) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}
