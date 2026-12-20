(() => {
  const htmlEl = document.documentElement;

  // 1. Day / Night Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  themeToggle?.addEventListener('click', () => {
    const isNight = htmlEl.getAttribute('data-theme') === 'night';
    const next = isNight ? 'day' : 'night';
    htmlEl.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'night' ? '🌙' : '☀️';
    themeLabel.textContent = next === 'night' ? 'Starry Night' : 'Sunny Day';
  });

  // 2. Mobile Nav Menu
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  menuBtn?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Hero Character Interactions + Gentle Pupil Tracking
  const heroStage = document.getElementById('heroStage');
  const heroSpeech = document.getElementById('heroSpeech');
  const heroChars = document.querySelectorAll('.hero-char');
  const pupils = document.querySelectorAll('.pupil');

  function triggerHeroGreeting(charEl) {
    const name = charEl.dataset.name || 'Friend';
    const quote = charEl.dataset.quote || 'Hello!';
    heroSpeech.textContent = `${name}: “${quote}”`;
    heroSpeech.classList.remove('pop');
    void heroSpeech.offsetWidth;
    heroSpeech.classList.add('pop');

    charEl.classList.remove('boing');
    void charEl.offsetWidth;
    charEl.classList.add('boing');
  }

  heroChars.forEach((charEl) => {
    charEl.addEventListener('click', () => triggerHeroGreeting(charEl));
    charEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerHeroGreeting(charEl);
      }
    });
  });

  heroStage?.addEventListener('pointermove', (e) => {
    const rect = heroStage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const dx = Math.max(-3.2, Math.min(3.2, nx * 3.5));
    const dy = Math.max(-2.6, Math.min(2.6, ny * 2.8));
    pupils.forEach((p) => {
      p.setAttribute('transform', `translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`);
    });
  });

  heroStage?.addEventListener('pointerleave', () => {
    pupils.forEach((p) => p.removeAttribute('transform'));
  });

  // 4. Crew Boop Buttons
  const crewQuotes = {
    pebble: [
      '“Boop accepted! Here is a high-five!” 🐾',
      '“Adventure awaits right after snack time!” 🗺️',
      '“My scarf is 100% aerodynamics.” 🧣'
    ],
    pip: [
      '“Eep! That tickled my ears!” 🐰',
      '“My lucky sprout just grew 2 millimeters!” 🌱',
      '“Anyone up for a hop-scotch marathon?” 🍓'
    ],
    bloop: [
      '“Poof! *sprinkles rainbow glitter*” 🌈',
      '“I tried lifting weights once. I floated away.” ☁️',
      '“Today’s forecast: 100% cozy!” ✨'
    ],
    mochi: [
      '“Purr-fect timing, I just woke up!” 🥞',
      '“Did I hear a cookie jar open?” 🍪',
      '“Meow-velous to meet you!” 💛'
    ]
  };
  const quoteIdx = { pebble: 0, pip: 0, bloop: 0, mochi: 0 };

  document.querySelectorAll('.btn-boop').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.char;
      const card = btn.closest('.char-card');
      const quoteBox = card?.querySelector('.char-quote');
      const list = crewQuotes[key] || ['“Hiya!”'];
      const msg = list[quoteIdx[key] % list.length];
      quoteIdx[key] = (quoteIdx[key] + 1) % list.length;

      if (quoteBox) quoteBox.textContent = msg;
      if (card) {
        card.classList.remove('booped');
        void card.offsetWidth;
        card.classList.add('booped');
      }
    });
  });

  // 5. Comic Strip Ending Remixer
  const comicEndings = [
    {
      caption: '9:05 AM — The Culprit!',
      bubble: '“I wasn’t eating them... I was keeping them safe inside my tummy!”',
      svg: `
        <rect width="220" height="150" rx="14" fill="#FFE5EC" />
        <ellipse cx="110" cy="126" rx="72" ry="18" fill="#9B5DE5" stroke="#1E1B4B" stroke-width="3" />
        <polygon points="82,58 86,34 102,48" fill="#FFD166" stroke="#1E1B4B" stroke-width="3" />
        <polygon points="138,58 134,34 118,48" fill="#FFD166" stroke="#1E1B4B" stroke-width="3" />
        <ellipse cx="110" cy="80" rx="34" ry="28" fill="#FFE066" stroke="#1E1B4B" stroke-width="3" />
        <path d="M92 76 Q98 70 104 76" fill="none" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
        <path d="M116 76 Q122 70 128 76" fill="none" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
        <circle cx="110" cy="88" r="6" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="2.5" />
        <circle cx="144" cy="96" r="10" fill="#D4A373" stroke="#1E1B4B" stroke-width="2.5" />
        <circle cx="141" cy="94" r="2" fill="#5C3A21" />
        <circle cx="147" cy="98" r="2" fill="#5C3A21" />
      `
    },
    {
      caption: '9:05 AM — Plot Twist!',
      bubble: '“Surprise! Bloop baked double-decker rainbow cookies for everyone!”',
      svg: `
        <rect width="220" height="150" rx="14" fill="#E0F7FF" />
        <path d="M58 82 C44 82 40 66 50 58 C48 42 66 34 78 42 C88 28 112 32 114 50 C128 52 130 72 118 80 Z" fill="#80DEEA" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="74" cy="60" r="3" fill="#1E1B4B" />
        <circle cx="94" cy="60" r="3" fill="#1E1B4B" />
        <path d="M78 68 Q84 74 90 68" fill="none" stroke="#1E1B4B" stroke-width="2.5" stroke-linecap="round" />
        <rect x="0" y="114" width="220" height="36" fill="#FFD166" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="136" cy="108" r="14" fill="#D4A373" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="158" cy="108" r="14" fill="#D4A373" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="147" cy="92" r="14" fill="#D4A373" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="143" cy="90" r="2.2" fill="#FF6B6B" />
        <circle cx="151" cy="94" r="2.2" fill="#4CC9F0" />
        <circle cx="134" cy="108" r="2.2" fill="#06D6A0" />
        <circle cx="160" cy="107" r="2.2" fill="#9B5DE5" />
      `
    },
    {
      caption: '9:05 AM — Mystery Solved!',
      bubble: '“Wait... I put them on my head for safekeeping and forgot?!”',
      svg: `
        <rect width="220" height="150" rx="14" fill="#EDE9FE" />
        <rect x="0" y="116" width="220" height="34" fill="#80ED99" stroke="#1E1B4B" stroke-width="3" />
        <polygon points="74,78 78,52 96,68" fill="#FF7B54" stroke="#1E1B4B" stroke-width="3" />
        <polygon points="146,78 142,52 124,68" fill="#FF7B54" stroke="#1E1B4B" stroke-width="3" />
        <ellipse cx="110" cy="94" rx="34" ry="27" fill="#FF8A5B" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="96" cy="90" r="4" fill="#1E1B4B" />
        <circle cx="124" cy="90" r="4" fill="#1E1B4B" />
        <path d="M100 104 Q110 98 120 104" fill="none" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
        <!-- Cookie stack balanced on Pebble's head -->
        <ellipse cx="110" cy="64" rx="22" ry="7" fill="#D4A373" stroke="#1E1B4B" stroke-width="2.5" />
        <ellipse cx="110" cy="54" rx="20" ry="7" fill="#C68B59" stroke="#1E1B4B" stroke-width="2.5" />
        <ellipse cx="110" cy="44" rx="17" ry="6.5" fill="#D4A373" stroke="#1E1B4B" stroke-width="2.5" />
      `
    }
  ];

  let endingIndex = 0;
  const remixComicBtn = document.getElementById('remixComicBtn');
  const endingCaption = document.getElementById('endingCaption');
  const endingBubble = document.getElementById('endingBubble');
  const endingSvg = document.getElementById('endingSvg');

  remixComicBtn?.addEventListener('click', () => {
    endingIndex = (endingIndex + 1) % comicEndings.length;
    const item = comicEndings[endingIndex];
    endingCaption.textContent = item.caption;
    endingBubble.textContent = item.bubble;
    endingSvg.innerHTML = item.svg;
  });

  // 6. Interactive Toon Studio
  const moodFace = document.getElementById('moodFace');
  const accessoryLayer = document.getElementById('accessoryLayer');
  const studioBgRect = document.getElementById('studioBgRect');
  const backdropDecor = document.getElementById('backdropDecor');
  const studioChar = document.getElementById('studioChar');
  const confettiLayer = document.getElementById('confettiLayer');

  const moods = {
    happy: `
      <circle cx="158" cy="136" r="8" fill="#1E1B4B" />
      <circle cx="160" cy="133" r="2.8" fill="#FFFFFF" />
      <circle cx="202" cy="136" r="8" fill="#1E1B4B" />
      <circle cx="204" cy="133" r="2.8" fill="#FFFFFF" />
      <path d="M168 164 Q180 174 192 164" fill="none" stroke="#1E1B4B" stroke-width="3.5" stroke-linecap="round" />
    `,
    starry: `
      <polygon points="158,125 161,133 169,133 162,138 165,146 158,141 151,146 154,138 147,133 155,133" fill="#FFD166" stroke="#1E1B4B" stroke-width="2.5" stroke-linejoin="round" />
      <polygon points="202,125 205,133 213,133 206,138 209,146 202,141 195,146 198,138 191,133 199,133" fill="#FFD166" stroke="#1E1B4B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M167 163 Q180 179 193 163 Z" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="3" stroke-linejoin="round" />
    `,
    cheeky: `
      <circle cx="158" cy="136" r="8" fill="#1E1B4B" />
      <circle cx="160" cy="133" r="2.8" fill="#FFFFFF" />
      <path d="M193 136 Q202 128 211 136" fill="none" stroke="#1E1B4B" stroke-width="4" stroke-linecap="round" />
      <path d="M168 164 Q180 172 192 164" fill="none" stroke="#1E1B4B" stroke-width="3.5" stroke-linecap="round" />
      <path d="M175 168 Q180 181 187 168" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="2.5" />
    `,
    sleepy: `
      <path d="M149 138 Q158 145 167 138" fill="none" stroke="#1E1B4B" stroke-width="4" stroke-linecap="round" />
      <path d="M193 138 Q202 145 211 138" fill="none" stroke="#1E1B4B" stroke-width="4" stroke-linecap="round" />
      <circle cx="180" cy="168" r="5" fill="#FF8FA3" stroke="#1E1B4B" stroke-width="2.5" />
      <text x="234" y="108" font-family="Fredoka, sans-serif" font-weight="700" font-size="18" fill="#1E1B4B">Zzz</text>
    `
  };

  const accessories = {
    none: '',
    shades: `
      <rect x="139" y="124" width="36" height="22" rx="7" fill="#1E1B4B" stroke="#1E1B4B" stroke-width="3" />
      <rect x="185" y="124" width="36" height="22" rx="7" fill="#1E1B4B" stroke="#1E1B4B" stroke-width="3" />
      <line x1="175" y1="133" x2="185" y2="133" stroke="#1E1B4B" stroke-width="4" />
      <line x1="145" y1="130" x2="155" y2="140" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round" />
      <line x1="191" y1="130" x2="201" y2="140" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round" />
    `,
    crown: `
      <polygon points="154,96 158,64 172,82 180,58 188,82 202,64 206,96" fill="#FFD166" stroke="#1E1B4B" stroke-width="3.5" stroke-linejoin="round" />
      <circle cx="180" cy="83" r="4" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="2" />
    `,
    party: `
      <polygon points="160,96 182,42 202,96" fill="#9B5DE5" stroke="#1E1B4B" stroke-width="3.5" stroke-linejoin="round" />
      <line x1="168" y1="78" x2="195" y2="78" stroke="#FFD166" stroke-width="5" />
      <circle cx="182" cy="40" r="8" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="3" />
    `,
    bowtie: `
      <polygon points="180,192 156,180 156,204" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="3" stroke-linejoin="round" />
      <polygon points="180,192 204,180 204,204" fill="#FF6B6B" stroke="#1E1B4B" stroke-width="3" stroke-linejoin="round" />
      <circle cx="180" cy="192" r="7" fill="#FFD166" stroke="#1E1B4B" stroke-width="3" />
    `
  };

  const scenes = {
    meadow: {
      bg: '#B8F2E6',
      decor: `
        <circle cx="62" cy="58" r="24" fill="#FFD166" stroke="#1E1B4B" stroke-width="3.5" />
        <path d="M0 245 Q90 215 180 245 T360 235 L360 320 L0 320 Z" fill="#80ED99" stroke="#1E1B4B" stroke-width="3.5" />
      `
    },
    candy: {
      bg: '#FFD6E8',
      decor: `
        <circle cx="70" cy="64" r="20" fill="#FFFFFF" stroke="#1E1B4B" stroke-width="3" />
        <circle cx="94" cy="64" r="16" fill="#FFFFFF" stroke="#1E1B4B" stroke-width="3" />
        <path d="M0 250 Q90 220 180 250 T360 245 L360 320 L0 320 Z" fill="#FFAFCC" stroke="#1E1B4B" stroke-width="3.5" />
        <circle cx="305" cy="70" r="18" fill="#BDE0FE" stroke="#1E1B4B" stroke-width="3" />
      `
    },
    space: {
      bg: '#2B2D6E',
      decor: `
        <circle cx="60" cy="64" r="22" fill="#4CC9F0" stroke="#1E1B4B" stroke-width="3" />
        <ellipse cx="60" cy="64" rx="34" ry="8" transform="rotate(-18 60 64)" fill="none" stroke="#FFD166" stroke-width="3.5" />
        <circle cx="290" cy="55" r="4" fill="#FDE68A" />
        <circle cx="315" cy="105" r="3" fill="#FDE68A" />
        <circle cx="42" cy="145" r="3.5" fill="#FDE68A" />
        <path d="M0 252 Q180 224 360 252 L360 320 L0 320 Z" fill="#5E548E" stroke="#1E1B4B" stroke-width="3.5" />
      `
    }
  };

  function selectChip(containerId, targetBtn) {
    const group = document.getElementById(containerId);
    group?.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    targetBtn.classList.add('active');
  }

  function bounceStudioChar() {
    studioChar?.classList.remove('party-bounce');
    void studioChar?.offsetWidth;
    studioChar?.classList.add('party-bounce');
  }

  document.getElementById('moodChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    selectChip('moodChips', btn);
    moodFace.innerHTML = moods[btn.dataset.mood] || moods.happy;
    bounceStudioChar();
  });

  document.getElementById('accessoryChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    selectChip('accessoryChips', btn);
    accessoryLayer.innerHTML = accessories[btn.dataset.acc] || '';
    bounceStudioChar();
  });

  document.getElementById('sceneChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    selectChip('sceneChips', btn);
    const s = scenes[btn.dataset.scene] || scenes.meadow;
    studioBgRect.setAttribute('fill', s.bg);
    backdropDecor.innerHTML = s.decor;
  });

  function popConfetti() {
    if (!confettiLayer) return;
    const colors = ['#FF6B6B', '#FFD166', '#06D6A0', '#4CC9F0', '#9B5DE5'];
    for (let i = 0; i < 28; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${45 + (Math.random() * 16 - 8)}%`;
      piece.style.top = `${26 + (Math.random() * 16 - 8)}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 260}px`);
      piece.style.setProperty('--dy', `${120 + Math.random() * 160}px`);
      confettiLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 1350);
    }
    bounceStudioChar();
  }

  document.getElementById('confettiBtn')?.addEventListener('click', popConfetti);

  document.getElementById('randomizeBtn')?.addEventListener('click', () => {
    const pick = (id) => {
      const btns = Array.from(document.querySelectorAll(`#${id} .chip`));
      const chosen = btns[Math.floor(Math.random() * btns.length)];
      chosen?.click();
    };
    pick('moodChips');
    pick('accessoryChips');
    pick('sceneChips');
    popConfetti();
  });
})();
