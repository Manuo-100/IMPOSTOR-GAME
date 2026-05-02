// ── LANGUAGE ─────────────────────────────────────────────────
let lang = 'es';

// ── BILINGUAL STRINGS ─────────────────────────────────────────
const STRINGS = {
  es: {
    // Home
    homeDesc: 'Uno de ustedes recibirá <span class="red">IMPOSTOR</span> en vez de la palabra.<br>El resto dice palabras relacionadas, sin revelarla.<br>El impostor tiene que adivinar de qué se trata.',
    btnNewGame: 'Nueva partida',
    // Players screen
    titlePlayers: 'Jugadores',
    addPlaceholder: 'Nombre del jugador...',
    noPlayers: 'Sin jugadores aún',
    playerCountLabel: n => `<span>${n}</span> jugadores · mínimo 3, máximo 12`,
    btnPlay: 'Jugar',
    btnBack: 'Volver',
    errEmpty: 'Escribí un nombre primero',
    errMax: 'Máximo 12 jugadores',
    errDupe: 'Ya existe un jugador con ese nombre',
    errMin: 'Necesitás al menos 3 jugadores',
    // Reveal screen
    passLabel: 'Pasá el celular a',
    tapToSee: 'toca para ver',
    yourWordIs: 'la palabra es',
    relatedHint: 'Decí palabras relacionadas',
    youAreThe: 'tu rol',
    impostorLabel: 'IMPOSTOR',
    yourHint: 'pista',
    btnNext: 'Listo, siguiente',
    btnStartGame: '¡A jugar!',
    // Game screen
    gameHeading: '¡A jugar!',
    gameDesc: 'Todos ya saben su rol.<br><strong>¡Empiecen a decir palabras!</strong><br>El impostor debe adivinar la palabra.',
    btnRevealImpostor: 'Revelar impostor',
    btnBackHome: 'Volver al inicio',
    // Results screen
    resultLabelWord: 'La palabra era',
    resultLabelImpostor: 'El impostor era',
    resultHintPrefix: 'Pista que tuvo:',
    btnAnotherRound: 'Otra ronda',
    btnEditPlayers: 'Editar jugadores',
    btnHome: 'Inicio',
    // Cover overlay
    coverMessage: 'Pasá el celular a',
    coverSub: 'Que el jugador anterior no mire',
    btnReady: 'Estoy listo',
    // Player list badges
    badgeDone: '✓ listo',
    badgeCurrent: 'ahora',
    badgeWaiting: 'espera',
  },
  en: {
    // Home
    homeDesc: 'One of you will get <span class="red">IMPOSTOR</span> instead of the word.<br>Everyone else says related words without revealing it.<br>The impostor must guess what the word is.',
    btnNewGame: 'New game',
    // Players screen
    titlePlayers: 'Players',
    addPlaceholder: 'Player name...',
    noPlayers: 'No players yet',
    playerCountLabel: n => `<span>${n}</span> players · minimum 3, maximum 12`,
    btnPlay: 'Play',
    btnBack: 'Back',
    errEmpty: 'Enter a name first',
    errMax: 'Maximum 12 players',
    errDupe: 'A player with that name already exists',
    errMin: 'You need at least 3 players',
    // Reveal screen
    passLabel: 'Pass the phone to',
    tapToSee: 'tap to reveal',
    yourWordIs: 'your word is',
    relatedHint: 'Say related words',
    youAreThe: 'your role',
    impostorLabel: 'IMPOSTOR',
    yourHint: 'your hint',
    btnNext: 'Done, next',
    btnStartGame: "Let's play!",
    // Game screen
    gameHeading: "Let's play!",
    gameDesc: 'Everyone knows their role.<br><strong>Start saying words!</strong><br>The impostor must guess the word.',
    btnRevealImpostor: 'Reveal impostor',
    btnBackHome: 'Back to home',
    // Results screen
    resultLabelWord: 'The word was',
    resultLabelImpostor: 'The impostor was',
    resultHintPrefix: 'Their hint was:',
    btnAnotherRound: 'Another round',
    btnEditPlayers: 'Edit players',
    btnHome: 'Home',
    // Cover overlay
    coverMessage: 'Pass the phone to',
    coverSub: "Don't let the previous player see",
    btnReady: "I'm ready",
    // Player list badges
    badgeDone: '✓ done',
    badgeCurrent: 'now',
    badgeWaiting: 'wait',
  }
};

// ── WORD LISTS ────────────────────────────────────────────────
const WORDS = {
  es: [
    ['playa','lugar'],        ['hospital','lugar'],     ['supermercado','lugar'],
    ['cocina','lugar'],       ['estadio','lugar'],       ['aeropuerto','lugar'],
    ['zoológico','lugar'],    ['camping','lugar'],       ['biblioteca','lugar'],
    ['peluquería','lugar'],
    ['dentista','persona'],   ['bombero','persona'],     ['cocinero','persona'],
    ['taxista','persona'],    ['enfermera','persona'],
    ['perro','animal'],       ['tiburón','animal'],      ['pingüino','animal'],
    ['loro','animal'],        ['murciélago','animal'],
    ['pizza','comida'],       ['sushi','comida'],        ['asado','comida'],
    ['helado','comida'],      ['medialunas','comida'],
    ['fútbol','deporte'],     ['natación','deporte'],    ['tenis','deporte'],
    ['básquet','deporte'],    ['gimnasia','deporte'],
    ['avión','transporte'],   ['bicicleta','transporte'],['helicóptero','transporte'],
    ['crucero','transporte'], ['moto','transporte'],
    ['concierto','evento'],   ['casamiento','evento'],   ['cumpleaños','evento'],
    ['mudanza','evento'],     ['entrevista','evento'],
    ['lluvia','clima'],       ['tormenta','clima'],      ['nieve','clima'],
    ['calor','clima'],        ['arcoíris','clima'],
    ['pijama','ropa'],        ['traje','ropa'],          ['bikini','ropa'],
    ['guantes','ropa'],       ['zapatillas','ropa'],
    ['celular','objeto'],     ['almohada','objeto'],     ['linterna','objeto'],
    ['tijeras','objeto'],     ['paraguas','objeto'],
    ['sábado','tiempo'],      ['medianoche','tiempo'],   ['verano','tiempo'],
    ['lunes','tiempo'],       ['feriado','tiempo'],
  ],
  en: [
    ['beach','place'],        ['hospital','place'],      ['supermarket','place'],
    ['kitchen','place'],      ['stadium','place'],       ['airport','place'],
    ['zoo','place'],          ['campsite','place'],      ['library','place'],
    ['barbershop','place'],
    ['dentist','person'],     ['firefighter','person'],  ['chef','person'],
    ['cab driver','person'],  ['nurse','person'],
    ['dog','animal'],         ['shark','animal'],        ['penguin','animal'],
    ['parrot','animal'],      ['bat','animal'],
    ['pizza','food'],         ['sushi','food'],          ['barbecue','food'],
    ['ice cream','food'],     ['croissant','food'],
    ['soccer','sport'],       ['swimming','sport'],      ['tennis','sport'],
    ['basketball','sport'],   ['gymnastics','sport'],
    ['airplane','transport'], ['bicycle','transport'],   ['helicopter','transport'],
    ['cruise ship','transport'],['motorcycle','transport'],
    ['concert','event'],      ['wedding','event'],       ['birthday','event'],
    ['moving day','event'],   ['job interview','event'],
    ['rain','weather'],       ['thunderstorm','weather'],['snow','weather'],
    ['heat wave','weather'],  ['rainbow','weather'],
    ['pajamas','clothing'],   ['suit','clothing'],       ['bikini','clothing'],
    ['gloves','clothing'],    ['sneakers','clothing'],
    ['phone','object'],       ['pillow','object'],       ['flashlight','object'],
    ['scissors','object'],    ['umbrella','object'],
    ['Saturday','time'],      ['midnight','time'],       ['summer','time'],
    ['Monday','time'],        ['holiday','time'],
  ]
};

// ── STATE ─────────────────────────────────────────────────────
let PLAYERS = [];
let currentWord = '', currentHint = '';
let impostorIndex = -1, order = [], currentTurn = 0, cardRevealed = false;
let lastImpostorName = '';

// ── UTILS ──────────────────────────────────────────────────────
function cryptoRand() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] / (0xFFFFFFFF + 1);
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(cryptoRand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pickRandom(arr) { return arr[Math.floor(cryptoRand() * arr.length)]; }

// ── LANGUAGE SELECTION ────────────────────────────────────────
function selectLanguage(selectedLang) {
  lang = selectedLang;
  updateStaticUI();
  showScreen('screen-home');
}

function updateStaticUI() {
  const T = STRINGS[lang];
  // Home
  document.getElementById('home-desc').innerHTML = T.homeDesc;
  document.getElementById('btn-new-game').textContent = T.btnNewGame;
  // Players
  document.getElementById('title-players').textContent = T.titlePlayers;
  document.getElementById('add-input').placeholder = T.addPlaceholder;
  document.getElementById('btn-play').textContent = T.btnPlay;
  document.getElementById('btn-back-home').textContent = T.btnBack;
  // Game
  document.getElementById('game-heading').textContent = T.gameHeading;
  document.getElementById('game-desc').innerHTML = T.gameDesc;
  document.getElementById('btn-reveal-impostor').textContent = T.btnRevealImpostor;
  document.getElementById('btn-back-from-game').textContent = T.btnBackHome;
  // Results
  document.getElementById('result-label-word').textContent = T.resultLabelWord;
  document.getElementById('result-label-impostor').textContent = T.resultLabelImpostor;
  document.getElementById('btn-another-round').textContent = T.btnAnotherRound;
  document.getElementById('btn-edit-players').textContent = T.btnEditPlayers;
  document.getElementById('btn-home-from-results').textContent = T.btnHome;
  // Cover
  document.getElementById('cover-message').textContent = T.coverMessage;
  document.getElementById('cover-sub').textContent = T.coverSub;
  document.getElementById('btn-cover-ready').textContent = T.btnReady;
}

// ── SCREEN NAVIGATION ─────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'screen-players') renderEditorList();
}

// ── PLAYER EDITOR ─────────────────────────────────────────────
function renderEditorList() {
  const T = STRINGS[lang];
  const list = document.getElementById('player-edit-list');

  if (PLAYERS.length === 0) {
    list.innerHTML = `<div class="empty-state">${T.noPlayers}</div>`;
  } else {
    list.innerHTML = PLAYERS.map((name, i) => `
      <div class="player-edit-item" id="pei-${i}">
        <span class="player-number">${i + 1}</span>
        <input class="player-input" type="text" value="${escHtml(name)}" maxlength="20"
          onchange="PLAYERS[${i}] = this.value.trim() || PLAYERS[${i}]"
          onblur="if(!this.value.trim()) this.value = PLAYERS[${i}]"
          placeholder="${T.addPlaceholder}">
        <button class="btn-remove" onclick="removePlayer(${i})"
          ${PLAYERS.length <= 3 ? 'style="opacity:.3;pointer-events:none"' : ''}>×</button>
      </div>
    `).join('');
  }

  const label = document.getElementById('player-count-label');
  label.innerHTML = T.playerCountLabel(PLAYERS.length);
  document.getElementById('error-msg').textContent = '';

  // Scroll to bottom after adding
  list.scrollTop = list.scrollHeight;
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function removePlayer(i) {
  if (PLAYERS.length <= 3) return;
  PLAYERS.splice(i, 1);
  renderEditorList();
}

function addPlayer() {
  const T = STRINGS[lang];
  const input = document.getElementById('add-input');
  const name = input.value.trim();
  document.getElementById('error-msg').textContent = '';

  if (!name) { showError(T.errEmpty); return; }
  if (PLAYERS.length >= 12) { showError(T.errMax); return; }
  if (PLAYERS.map(p => p.toLowerCase()).includes(name.toLowerCase())) {
    showError(T.errDupe); return;
  }

  PLAYERS.push(name);
  input.value = '';
  input.focus();
  renderEditorList();
}

function showError(msg) {
  const el = document.getElementById('error-msg');
  el.textContent = msg;
  el.style.animation = 'none';
  requestAnimationFrame(() => el.style.animation = '');
}

function validateAndStart() {
  const T = STRINGS[lang];
  document.querySelectorAll('.player-input').forEach((inp, i) => {
    const v = inp.value.trim();
    if (v) PLAYERS[i] = v;
  });
  PLAYERS = PLAYERS.filter(p => p.trim() !== '');
  if (PLAYERS.length < 3) { showError(T.errMin); return; }
  startGame();
}

// ── GAME LOGIC ────────────────────────────────────────────────
function startGame() {
  const picked = pickRandom(WORDS[lang]);
  currentWord = picked[0];
  currentHint = picked[1];
  order = shuffle(PLAYERS);

  let newIdx, attempts = 0;
  do {
    newIdx = Math.floor(cryptoRand() * order.length);
    attempts++;
  } while (order[newIdx] === lastImpostorName && attempts < 10);
  impostorIndex = newIdx;
  lastImpostorName = order[impostorIndex];
  currentTurn = 0;
  cardRevealed = false;

  showScreen('screen-reveal');
  renderPlayerList();
  showTurn();
}

function renderPlayerList() {
  const T = STRINGS[lang];
  document.getElementById('player-list').innerHTML = order.map((name, i) => `
    <div class="player-item ${i < currentTurn ? 'done' : i === currentTurn ? 'current' : ''}" id="pi-${i}">
      <span class="player-name">${escHtml(name)}</span>
      <span class="player-badge">${i < currentTurn ? T.badgeDone : i === currentTurn ? T.badgeCurrent : T.badgeWaiting}</span>
    </div>
  `).join('');
}

function updatePlayerList() {
  const T = STRINGS[lang];
  order.forEach((name, i) => {
    const el = document.getElementById(`pi-${i}`);
    if (!el) return;
    el.className = `player-item ${i < currentTurn ? 'done' : i === currentTurn ? 'current' : ''}`;
    el.querySelector('.player-badge').textContent =
      i < currentTurn ? T.badgeDone : i === currentTurn ? T.badgeCurrent : T.badgeWaiting;
  });
}

function updateProgress() {
  const pct = (currentTurn / order.length) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('step-label').textContent = `${currentTurn + 1} / ${order.length}`;
}

function showTurn() {
  cardRevealed = false;
  updateProgress();
  updatePlayerList();
  const T = STRINGS[lang];
  const name = order[currentTurn];
  document.getElementById('reveal-wrap').innerHTML = `
    <div class="reveal-pass-label">${T.passLabel}</div>
    <div class="reveal-name">${escHtml(name)}</div>
    <div id="word-card" class="word-card hidden-state" onclick="revealCard()">
      ${buildCardGrid()}
      <div class="lock-icon">
        ${buildLockSVG()}
        <div class="tap-hint">${T.tapToSee}</div>
      </div>
    </div>
  `;
}

function buildCardGrid() {
  let html = '<div class="card-grid">';
  for (let i = 0; i < 7; i++) {
    html += `<div class="card-grid-v" style="left:${i * 16}%"></div>`;
  }
  for (let i = 0; i < 9; i++) {
    html += `<div class="card-grid-h" style="top:${i * 12}%"></div>`;
  }
  return html + '</div>';
}

function buildLockSVG() {
  return `<svg class="lock-svg" viewBox="0 0 110 130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 60 Q28 18 55 18 Q82 18 82 48 L82 60"
      stroke="#E48523" stroke-width="9" stroke-linecap="round" fill="none"/>
    <rect x="16" y="58" width="78" height="60" rx="10" fill="#BA3D03"/>
    <circle cx="55" cy="82" r="7" fill="#2a0c02"/>
    <line x1="55" y1="88" x2="55" y2="100" stroke="#2a0c02" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}

function revealCard() {
  if (cardRevealed) return;
  const card = document.getElementById('word-card');
  if (!card) return;

  card.classList.add('flipping');

  setTimeout(() => {
    card.classList.remove('flipping');
    cardRevealed = true;

    const T = STRINGS[lang];
    const isImpostor = currentTurn === impostorIndex;

    if (isImpostor) {
      card.className = 'word-card impostor-state';
      card.innerHTML = `
        <div class="card-content">
          <div class="card-illu-lg">${buildImpostorSVG()}</div>
          <div class="card-role-label">${T.youAreThe}</div>
          <div class="card-impostor">${T.impostorLabel}</div>
          <div class="card-divider"></div>
          <div class="card-hint-label">${T.yourHint}</div>
          <div class="card-hint-value">${escHtml(currentHint)}</div>
        </div>
      `;
    } else {
      card.className = 'word-card revealed-state';
      card.innerHTML = `
        <div class="card-content">
          <div class="card-illu">${buildWordSVG()}</div>
          <div class="card-role-label">${T.yourWordIs}</div>
          <div class="card-word">${escHtml(currentWord)}</div>
          <div class="card-related">${T.relatedHint}</div>
        </div>
      `;
    }

    document.getElementById('reveal-wrap').innerHTML += `
      <button class="btn btn-primary" onclick="nextTurn()">${T.btnNext}</button>
    `;
  }, 180);
}

function buildImpostorSVG() {
  return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
    <ellipse cx="100" cy="80" rx="58" ry="44" stroke="#E48523" stroke-width="2.5" fill="none" opacity="0.6"/>
    <ellipse cx="100" cy="80" rx="24" ry="24" fill="#E48523" opacity="0.12"/>
    <circle cx="100" cy="80" r="11" fill="#E48523" opacity="0.85"/>
    <circle cx="100" cy="80" r="5" fill="#2a0c02"/>
    <line x1="58" y1="145" x2="92" y2="108" stroke="#BA3D03" stroke-width="3" stroke-linecap="round"/>
    <polygon points="92,108 101,99 99,112" fill="#E48523" opacity="0.9"/>
    <text x="148" y="52" font-family="sans-serif" font-size="30" font-weight="900" fill="#E48523" opacity="0.35">?</text>
    <text x="26" y="130" font-family="sans-serif" font-size="22" font-weight="900" fill="#E48523" opacity="0.28">?</text>
    <circle cx="164" cy="130" r="2.2" fill="#E48523" opacity="0.38"/>
    <circle cx="34" cy="58" r="2" fill="#E48523" opacity="0.32"/>
  </svg>`;
}

function buildWordSVG() {
  return `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
    <circle cx="100" cy="62" r="34" stroke="#E48523" stroke-width="2.5" fill="none" opacity="0.6"/>
    <circle cx="100" cy="62" r="14" fill="#E48523" opacity="0.18"/>
    <line x1="100" y1="96" x2="100" y2="136" stroke="#E48523" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    <line x1="68" y1="136" x2="132" y2="136" stroke="#E48523" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
    <line x1="28" y1="112" x2="62" y2="112" stroke="#BA3D03" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
    <line x1="138" y1="112" x2="172" y2="112" stroke="#BA3D03" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
    <circle cx="38" cy="52" r="2" fill="#E48523" opacity="0.38"/>
    <circle cx="162" cy="78" r="2" fill="#E48523" opacity="0.32"/>
  </svg>`;
}

function nextTurn() {
  currentTurn++;
  if (currentTurn >= order.length) {
    showScreen('screen-game');
    return;
  }
  document.getElementById('cover-next-name').textContent = order[currentTurn];
  document.getElementById('cover-overlay').style.display = 'flex';
}

function hideCover() {
  document.getElementById('cover-overlay').style.display = 'none';
  showTurn();
}

function showResults() {
  const T = STRINGS[lang];
  document.getElementById('result-word').textContent = currentWord.toUpperCase();
  document.getElementById('result-impostor').textContent = order[impostorIndex];
  document.getElementById('result-hint').textContent = `${T.resultHintPrefix} "${currentHint}"`;
  showScreen('screen-results');
}

// ── INIT ──────────────────────────────────────────────────────
// Language screen is shown first — no init needed
