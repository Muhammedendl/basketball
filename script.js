// ── State ──────────────────────────────────────────────
let scores      = { home: 0, guest: 0 };
let period      = 1;
let timeouts    = { home: 0, guest: 0 };
let fouls       = { home: 0, guest: 0 };

const MAX_TIMEOUTS = 7;
const MAX_FOULS    = 5;

let totalSeconds  = 12 * 60;
let timerRunning  = false;
let timerInterval = null;

// ── Score ───────────────────────────────────────────────
function addScore(team, pts) {
  scores[team] = Math.max(0, scores[team] + pts);
  updateScoreDisplay(team);
}

function updateScoreDisplay(team) {
  const el = document.getElementById(team + '-score');
  el.textContent = scores[team];
  el.classList.remove('bump');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('bump');
}

// ── Period ──────────────────────────────────────────────
function changePeriod(delta) {
  period = Math.max(1, Math.min(8, period + delta));
  document.getElementById('period').textContent = period;
  totalSeconds = 12 * 60;
  updateClockDisplay();
}

// ── Timer ───────────────────────────────────────────────
function toggleTimer() {
  timerRunning = !timerRunning;
  const btn   = document.getElementById('timer-btn');
  const clock = document.getElementById('clock');

  if (timerRunning) {
    btn.textContent = '⏸ PAUSE';
    clock.classList.add('running');
    timerInterval = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        updateClockDisplay();
      } else {
        clearInterval(timerInterval);
        timerRunning = false;
        btn.textContent = '▶ START';
        clock.classList.remove('running');
      }
    }, 1000);
  } else {
    clearInterval(timerInterval);
    btn.textContent = '▶ START';
    clock.classList.remove('running');
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  document.getElementById('timer-btn').textContent = '▶ START';
  document.getElementById('clock').classList.remove('running');
  totalSeconds = 12 * 60;
  updateClockDisplay();
}

function updateClockDisplay() {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  document.getElementById('clock').textContent =
    String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

// ── Reset All ───────────────────────────────────────────
function resetAll() {
  scores  = { home: 0, guest: 0 };
  period  = 1;
  fouls   = { home: 0, guest: 0 };
  timeouts = { home: 0, guest: 0 };

  updateScoreDisplay('home');
  updateScoreDisplay('guest');
  document.getElementById('period').textContent = 1;
  resetTimer();
  renderTimeouts();
  renderFouls();
}

// ── Dot Renderers ────────────────────────────────────────
function renderTimeouts() {
  ['home', 'guest'].forEach(team => {
    const container = document.getElementById('timeouts-' + team);
    container.innerHTML = '';

    for (let i = 0; i < MAX_TIMEOUTS; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i < timeouts[team] ? ' active' : '');
      dot.title = 'Toggle timeout';
      dot.onclick = () => {
        timeouts[team] = (i < timeouts[team]) ? i : i + 1;
        renderTimeouts();
      };
      container.appendChild(dot);
    }
  });
}

function renderFouls() {
  ['home', 'guest'].forEach(team => {
    const container = document.getElementById('fouls-' + team);
    container.innerHTML = '';

    for (let i = 0; i < MAX_FOULS; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot foul' + (i < fouls[team] ? ' active' : '');
      dot.title = 'Toggle foul';
      dot.onclick = () => {
        fouls[team] = (i < fouls[team]) ? i : i + 1;
        renderFouls();
      };
      container.appendChild(dot);
    }
  });
}

// ── Init ────────────────────────────────────────────────
renderTimeouts();
renderFouls();
updateClockDisplay();
