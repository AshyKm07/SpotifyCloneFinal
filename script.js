// Simple Spotify-like interactions
const audio = document.getElementById('audio');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');
const seek = document.getElementById('seek');
const volume = document.getElementById('volume');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const trackInfo = document.getElementById('track-info');

const homeSection = document.getElementById('home-section');
const searchSection = document.getElementById('search-section');
const librarySection = document.getElementById('library-section');
const searchInput = document.getElementById('search-input');
const newPlaylistBtn = document.getElementById('new-playlist');
const playlistList = document.getElementById('playlist-list');
const quickRows = document.getElementById('quick-rows');
const cardsGrid = document.getElementById('cards-grid');
const chipsWrap = document.getElementById('chips');
const searchGrid = document.getElementById('search-grid');

const views = {
  home: homeSection,
  search: searchSection,
  library: librarySection,
};
let historyStack = ['home'];
let historyIndex = 0;

const tracks = [
  { id: 1, title: 'Neon Skyline', artist: 'The Samplets', cover: '#22c55e', src: './assets/tone.wav' },
  { id: 2, title: 'Moonlit City', artist: 'Lofi Bots', cover: '#60a5fa', src: './assets/tone.wav' },
  { id: 3, title: 'Stardust Bloom', artist: 'Echo Nova', cover: '#f59e0b', src: './assets/tone.wav' },
  { id: 4, title: 'Velvet Night', artist: 'Ghost Car', cover: '#ef4444', src: './assets/tone.wav' },
  { id: 5, title: 'Sunrise Drive', artist: 'Polychrome', cover: '#a855f7', src: './assets/tone.wav' },
  { id: 6, title: 'Cascade', artist: 'Aqua Field', cover: '#14b8a6', src: './assets/tone.wav' },
];

let queue = [...tracks];
let current = 0;
let repeat = false;
let shuffle = false;

function formatTime(s) {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60).toString().padStart(2,'0');
  return `${m}:${r}`;
}

function renderTrackInfo(track) {
  trackInfo.innerHTML = `
    <div class="cover" style="background: linear-gradient(135deg, ${track.cover}, #111827)"></div>
    <div class="meta">
      <div class="title">${track.title}</div>
      <div class="subtitle">${track.artist}</div>
    </div>
  `;
}

function load(index) {
  current = index;
  const t = queue[current];
  audio.src = t.src;
  renderTrackInfo(t);
  if (audio.readyState >= 2) {
    durationEl.textContent = formatTime(audio.duration);
  } else {
    durationEl.textContent = '0:00';
  }
}

function playPause() {
  if (audio.paused) {
    audio.play();
    btnPlay.textContent = '⏸';
  } else {
    audio.pause();
    btnPlay.textContent = '▶';
  }
}

function next() {
  if (shuffle) {
    current = Math.floor(Math.random() * queue.length);
  } else {
    current = (current + 1) % queue.length;
  }
  load(current);
  audio.play();
}

function prev() {
  current = (current - 1 + queue.length) % queue.length;
  load(current);
  audio.play();
}

btnPlay.addEventListener('click', playPause);
btnNext.addEventListener('click', next);
btnPrev.addEventListener('click', prev);

btnShuffle.addEventListener('click', () => {
  shuffle = !shuffle;
  btnShuffle.classList.toggle('primary', shuffle);
});

btnRepeat.addEventListener('click', () => {
  repeat = !repeat;
  btnRepeat.classList.toggle('primary', repeat);
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    seek.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

seek.addEventListener('input', () => {
  if (audio.duration) {
    audio.currentTime = (seek.value / 100) * audio.duration;
  }
});

volume.addEventListener('input', () => {
  audio.volume = parseFloat(volume.value);
});
audio.volume = parseFloat(volume.value);

audio.addEventListener('ended', () => {
  if (repeat) {
    audio.currentTime = 0;
    audio.play();
  } else {
    next();
  }
});

// UI Data Builders
function createQuickRows() {
  quickRows.innerHTML = '';
  tracks.slice(0,6).forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'quick';
    div.innerHTML = `<div class="sq" style="background: linear-gradient(135deg, ${t.cover}, #111827)"></div>
      <div>
        <div class="title">${t.title}</div>
        <div class="subtitle">${t.artist}</div>
      </div>`;
    div.addEventListener('click', () => { load(i); audio.play(); btnPlay.textContent='⏸'; });
    quickRows.appendChild(div);
  });
}

function createCardsGrid() {
  cardsGrid.innerHTML = '';
  tracks.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="cover" style="background: linear-gradient(135deg, ${t.cover}, #111827)"></div>
      <div class="title">${t.title}</div>
      <div class="subtitle">${t.artist}</div>
    `;
    card.addEventListener('click', () => { load(i); audio.play(); btnPlay.textContent='⏸'; });
    cardsGrid.appendChild(card);
  });
}

function createChips() {
  const labels = ['Podcasts', 'Live Events', 'Made For You', 'New Releases', 'Hindi', 'Punjabi', 'Workout', 'Chill', 'Focus'];
  chipsWrap.innerHTML = '';
  labels.forEach(l => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = l;
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderSearch(l);
    });
    chipsWrap.appendChild(chip);
  });
}

function renderSearch(keyword='') {
  searchGrid.innerHTML = '';
  const filtered = tracks.filter(t => (t.title + ' ' + t.artist).toLowerCase().includes(keyword.toLowerCase()));
  filtered.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="cover" style="background: linear-gradient(135deg, ${t.cover}, #111827)"></div>
      <div class="title">${t.title}</div>
      <div class="subtitle">${t.artist}</div>
    `;
    card.addEventListener('click', () => { load(i); audio.play(); btnPlay.textContent='⏸'; });
    searchGrid.appendChild(card);
  });
}

searchInput.addEventListener('input', (e) => {
  switchView('search');
  renderSearch(e.target.value);
});

newPlaylistBtn.addEventListener('click', () => {
  const id = Math.random().toString(36).slice(2,8);
  const name = `My Playlist #${document.querySelectorAll('.playlist-item').length + 1}`;
  const el = document.createElement('button');
  el.className = 'playlist-item';
  el.textContent = name;
  el.addEventListener('click', () => switchView('library'));
  playlistList.prepend(el);
});

function switchView(view) {
  Object.values(views).forEach(v => v.classList.add('hidden'));
  views[view].classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
  document.querySelector(`.nav-item[data-view="${view}"]`)?.classList.add('active');

  // maintain simple history
  if (historyStack[historyIndex] !== view) {
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push(view);
    historyIndex++;
  }
}

document.querySelectorAll('.nav-item').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const view = a.dataset.view;
    switchView(view);
  });
});
document.getElementById('back-btn').addEventListener('click', () => {
  if (historyIndex > 0) {
    historyIndex--;
    switchView(historyStack[historyIndex]);
  }
});
document.getElementById('forward-btn').addEventListener('click', () => {
  if (historyIndex < historyStack.length - 1) {
    historyIndex++;
    switchView(historyStack[historyIndex]);
  }
});

// Boot
createQuickRows();
createCardsGrid();
createChips();
renderSearch('');
load(0);
