
const FESTIVALS = {
  raya: {
    id: 'raya',
    name: 'Hari Raya Aidilfitri',
    shortName: 'Hari Raya',
    icon: '🌙',
    subtitle: 'Selamat Hari Raya',
    tagline: 'Maaf Zahir & Batin',
    defaultWish:
      'May this joyous Aidilfitri fill your home with peace, forgiveness, laughter, and endless blessings.',
    particles: ['🌙', '✨', '⭐', '🕌'],
    melody: [293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63]
  },
  cny: {
    id: 'cny',
    name: 'Chinese New Year',
    shortName: 'Chinese New Year',
    icon: '🏮',
    subtitle: 'Gong Xi Fa Cai',
    tagline: 'Wishing You Prosperity & Joy',
    defaultWish:
      'Wishing you and your family abundant health, happiness, harmony, and great prosperity in the new year!',
    particles: ['🏮', '✨', '🌸', '🧧'],
    melody: [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66]
  },
  deepavali: {
    id: 'deepavali',
    name: 'Deepavali',
    shortName: 'Deepavali',
    icon: '🪔',
    subtitle: 'Happy Deepavali',
    tagline: 'Festival of Lights',
    defaultWish:
      'May the warm glow of every diya brighten your life with peace, prosperity, and sweet moments with loved ones.',
    particles: ['🪔', '✨', '🌟', '🌺'],
    melody: [261.63, 277.18, 329.63, 349.23, 392.0, 349.23, 329.63, 277.18]
  },
  christmas: {
    id: 'christmas',
    name: 'Christmas',
    shortName: 'Christmas',
    icon: '🎄',
    subtitle: 'Merry Christmas',
    tagline: 'Peace, Love & Joy',
    defaultWish:
      'Sending you warm wishes for a magical Christmas filled with love, laughter, and wonderful memories.',
    particles: ['❄️', '✨', '⭐', '🎁'],
    melody: [329.63, 329.63, 329.63, 392.0, 261.63, 293.66, 329.63, 392.0]
  },
  gawai: {
    id: 'gawai',
    name: 'Gawai / Kaamatan',
    shortName: 'Gawai / Kaamatan',
    icon: '🌾',
    subtitle: 'Gayu Guru Gerai Nyamai',
    tagline: 'Kotobian Tadau Tagazo Do Kaamatan',
    defaultWish:
      'Celebrating a bountiful harvest! May the year ahead bring good health, unity, and abundant blessings.',
    particles: ['🌾', '✨', '🌟', '🎶'],
    melody: [293.66, 349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23]
  },
  merdeka: {
    id: 'merdeka',
    name: 'Merdeka & Malaysia Day',
    shortName: 'Merdeka Day',
    icon: '🇲🇾',
    subtitle: 'Selamat Hari Merdeka',
    tagline: 'Unity in Diversity',
    defaultWish:
      'Celebrating the spirit of unity, peace, and pride that brings all Malaysians together. Happy celebration!',
    particles: ['🎆', '✨', '⭐', '🎇'],
    melody: [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 392.0]
  }
};

let selectedFestival = 'raya';
let uploadedPhotoDataUrl = '';
let audioCtx = null;
let musicTimer = null;
let isMusicPlaying = false;
let noteIndex = 0;

// Elements
const builderView = document.getElementById('builderView');
const previewView = document.getElementById('previewView');
const festivalGrid = document.getElementById('festivalGrid');
const toInput = document.getElementById('toInput');
const fromInput = document.getElementById('fromInput');
const wishInput = document.getElementById('wishInput');
const photoInput = document.getElementById('photoInput');
const clearPhotoBtn = document.getElementById('clearPhotoBtn');
const autoWishBtn = document.getElementById('autoWishBtn');
const generateBtn = document.getElementById('generateBtn');

const editBtn = document.getElementById('editBtn');
const musicToggleBtn = document.getElementById('musicToggleBtn');
const musicIcon = document.getElementById('musicIcon');
const musicLabel = document.getElementById('musicLabel');

const festivalCard = document.getElementById('festivalCard');
const particleLayer = document.getElementById('particleLayer');
const cardIcon = document.getElementById('cardIcon');
const cardSubtitle = document.getElementById('cardSubtitle');
const cardTitle = document.getElementById('cardTitle');
const cardTo = document.getElementById('cardTo');
const cardWish = document.getElementById('cardWish');
const cardFrom = document.getElementById('cardFrom');
const cardTagline = document.getElementById('cardTagline');
const cardPhotoWrap = document.getElementById('cardPhotoWrap');
const cardPhoto = document.getElementById('cardPhoto');

const downloadBtn = document.getElementById('downloadBtn');
const nativeShareBtn = document.getElementById('nativeShareBtn');
const whatsappBtn = document.getElementById('whatsappBtn');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const statusToast = document.getElementById('statusToast');

function showToast(msg) {
  statusToast.textContent = msg;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    statusToast.textContent = '';
  }, 3000);
}

function renderFestivalSelector() {
  festivalGrid.innerHTML = '';
  Object.values(FESTIVALS).forEach((fest) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `festival-pill${fest.id === selectedFestival ? ' active' : ''}`;
    btn.innerHTML = `<span class="pill-emoji">${fest.icon}</span><span>${fest.shortName}</span>`;
    btn.addEventListener('click', () => {
      selectedFestival = fest.id;
      renderFestivalSelector();
      if (!wishInput.value.trim()) {
        wishInput.value = fest.defaultWish;
      }
    });
    festivalGrid.appendChild(btn);
  });
}

function spawnParticles(emojis) {
  particleLayer.innerHTML = '';
  for (let i = 0; i < 14; i++) {
    const span = document.createElement('span');
    span.className = 'particle';
    span.textContent = emojis[i % emojis.length];
    span.style.left = `${(i * 7 + (i % 3) * 4) % 94}%`;
    span.style.fontSize = `${1 + (i % 3) * 0.35}rem`;
    span.style.animationDuration = `${7 + (i % 5) * 1.8}s`;
    span.style.animationDelay = `${-(i * 0.9)}s`;
    particleLayer.appendChild(span);
  }
}

function updateCardContent() {
  const fest = FESTIVALS[selectedFestival] || FESTIVALS.raya;
  festivalCard.setAttribute('data-festival', fest.id);
  cardIcon.textContent = fest.icon;
  cardSubtitle.textContent = fest.subtitle;
  cardTitle.textContent = fest.name;
  cardTagline.textContent = fest.tagline;

  cardTo.textContent = toInput.value.trim() || 'Dear Friend';
  cardWish.textContent = wishInput.value.trim() || fest.defaultWish;
  cardFrom.textContent = fromInput.value.trim() || 'Warm Wishes';

  if (uploadedPhotoDataUrl) {
    cardPhoto.src = uploadedPhotoDataUrl;
    cardPhotoWrap.classList.remove('hidden');
  } else {
    cardPhotoWrap.classList.add('hidden');
    cardPhoto.removeAttribute('src');
  }

  spawnParticles(fest.particles);
}

function buildShareUrl() {
  const params = new URLSearchParams({
    f: selectedFestival,
    to: toInput.value.trim(),
    from: fromInput.value.trim(),
    msg: wishInput.value.trim() || FESTIVALS[selectedFestival].defaultWish
  });
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

/* Browser-safe Web Audio Ambient Melody */
function playSoftNote(freq) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.07, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.95);
}

function startMusic() {
  const fest = FESTIVALS[selectedFestival] || FESTIVALS.raya;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  stopMusic();
  isMusicPlaying = true;
  noteIndex = 0;
  playSoftNote(fest.melody[noteIndex % fest.melody.length]);
  musicTimer = setInterval(() => {
    noteIndex += 1;
    playSoftNote(fest.melody[noteIndex % fest.melody.length]);
  }, 560);
  musicIcon.textContent = '🔊';
  musicLabel.textContent = 'Mute Music';
  musicToggleBtn.setAttribute('aria-pressed', 'true');
}

function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  isMusicPlaying = false;
  musicIcon.textContent = '🔇';
  musicLabel.textContent = 'Play Music';
  musicToggleBtn.setAttribute('aria-pressed', 'false');
}

function openPreview(autoPlayMusic = false) {
  updateCardContent();
  builderView.classList.add('hidden');
  previewView.classList.remove('hidden');
  if (autoPlayMusic) {
    startMusic();
  }
}

/* Event Listeners */
autoWishBtn.addEventListener('click', () => {
  wishInput.value = FESTIVALS[selectedFestival].defaultWish;
});

photoInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedPhotoDataUrl = reader.result;
    clearPhotoBtn.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

clearPhotoBtn.addEventListener('click', () => {
  uploadedPhotoDataUrl = '';
  photoInput.value = '';
  clearPhotoBtn.classList.add('hidden');
});

generateBtn.addEventListener('click', () => {
  openPreview(true);
});

editBtn.addEventListener('click', () => {
  stopMusic();
  previewView.classList.add('hidden');
  builderView.classList.remove('hidden');
});

musicToggleBtn.addEventListener('click', () => {
  if (isMusicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

downloadBtn.addEventListener('click', async () => {
  if (typeof html2canvas === 'undefined') {
    showToast('Export tool still loading—please try again in a second.');
    return;
  }
  showToast('Generating 9:16 PNG...');
  try {
    const canvas = await html2canvas(festivalCard, {
      scale: 3,
      useCORS: true,
      backgroundColor: null
    });
    const link = document.createElement('a');
    link.download = `${selectedFestival}-greeting-card-9x16.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Card downloaded!');
  } catch (err) {
    showToast('Could not export image. Please try again.');
  }
});

nativeShareBtn.addEventListener('click', async () => {
  const url = buildShareUrl();
  const fest = FESTIVALS[selectedFestival];
  const shareText = `${fest.subtitle}! Open my festival greeting card:`;
  if (navigator.share) {
    try {
      await navigator.share({ title: fest.name, text: shareText, url });
    } catch (_) {
      // user cancelled
    }
  } else {
    await navigator.clipboard.writeText(url);
    showToast('Share link copied to clipboard!');
  }
});

whatsappBtn.addEventListener('click', () => {
  const url = buildShareUrl();
  const fest = FESTIVALS[selectedFestival];
  const text = `${fest.icon} ${fest.subtitle}! Open your 9:16 greeting card here:\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

copyLinkBtn.addEventListener('click', async () => {
  const url = buildShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    showToast('Shareable link copied!');
  } catch (_) {
    showToast('Copy failed—copy the link from the address bar.');
  }
});

/* Auto-open shared links straight into 9:16 preview */
function initFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const f = params.get('f');
  if (f && FESTIVALS[f]) {
    selectedFestival = f;
    toInput.value = params.get('to') || '';
    fromInput.value = params.get('from') || '';
    wishInput.value = params.get('msg') || FESTIVALS[f].defaultWish;
    renderFestivalSelector();
    openPreview(false); // recipient taps Play Music due to browser autoplay rules
  } else {
    wishInput.value = FESTIVALS[selectedFestival].defaultWish;
    renderFestivalSelector();
  }
}

initFromUrl();
