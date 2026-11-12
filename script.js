// Broken Mug Studio – main page
// Game list is shared with the founder portfolio: ./HosniAmmar/games.json
const GAMES_URL = './HosniAmmar/games.json';
const VISIBLE_GAMES = 12;

document.getElementById('year').textContent = new Date().getFullYear();

function getYouTubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function iconPath(game) {
  return `./Games/${encodeURIComponent(game.folderName)}/Icon.png`;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ----- Hero icon wall: rows of game icons drifting in alternating directions -----
function buildIconWall(games) {
  const wall = document.getElementById('iconWall');
  const rows = 6;
  for (let r = 0; r < rows; r++) {
    const row = document.createElement('div');
    row.className = 'wall-row' + (r % 2 ? ' rev' : '');
    row.style.setProperty('--dur', `${70 + r * 9}s`);
    // One shuffled pass, duplicated so translateX(-50%) loops seamlessly
    const pass = shuffle(games);
    [...pass, ...pass].forEach(game => {
      const img = document.createElement('img');
      img.src = iconPath(game);
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      row.appendChild(img);
    });
    wall.appendChild(row);
  }
}

// ----- Games grid -----
function buildGrid(games) {
  const grid = document.getElementById('gamesGrid');
  // Newest first, flagship (Dough it!) is featured separately
  const list = games.slice().reverse().filter(g => g.folderName !== '001_Doughit');

  list.forEach((game, i) => {
    const hasVideo = !!getYouTubeId(game.youtubeLink);
    const card = document.createElement('button');
    card.className = 'game' + (i >= VISIBLE_GAMES ? ' hidden' : '');
    card.innerHTML = `
      ${hasVideo ? '<span class="play"><i class="fa-solid fa-play"></i></span>' : ''}
      <img src="${iconPath(game)}" alt="" loading="lazy" />
      <b>${escapeHtml(game.name)}</b>
      <small>${escapeHtml(game.genre || '')}</small>`;
    card.addEventListener('click', () => openModal(game.name, game.genre, game.youtubeLink, iconPath(game)));
    grid.appendChild(card);
  });

  const showAll = document.getElementById('showAll');
  if (list.length <= VISIBLE_GAMES) showAll.remove();
  showAll.addEventListener('click', () => {
    grid.querySelectorAll('.game.hidden').forEach(el => el.classList.remove('hidden'));
    showAll.remove();
  });
}

fetch(GAMES_URL)
  .then(res => res.json())
  .then(games => {
    document.getElementById('gameCount').textContent = games.length;
    buildIconWall(games);
    buildGrid(games);
  })
  .catch(() => {
    document.getElementById('showAll')?.remove();
  });

// ----- Video modal -----
const modal = document.getElementById('modal');

function openModal(name, genre, link, icon) {
  const id = getYouTubeId(link);
  if (!id) return;
  window.track?.('game_video_open', { game: name, genre: genre || '' });
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalGenre').textContent = genre || '';
  document.getElementById('modalIcon').src = icon || '';
  document.getElementById('modalVideo').src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.getElementById('modalVideo').src = '';
  document.body.style.overflow = '';
}

modal.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Flagship "Watch gameplay" button
document.querySelectorAll('[data-video]').forEach(btn => {
  btn.addEventListener('click', () =>
    openModal(btn.dataset.title, 'Puzzle / Casual', `https://youtu.be/${btn.dataset.video}`, './Games/001_Doughit/Icon.png'));
});

// ----- Reveal on scroll -----
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
