/* ==========================================================================
   Rehan Irfan — Interactive Mini Games Engine (Vanilla JavaScript)
   Games: 1) Tic-Tac-Toe  2) 2D Car Racing  3) Memory Card Matching
   No external APIs or frameworks — persisted locally with localStorage
   ========================================================================== */

// ---------- Safe Plain-Text localStorage Helpers ----------
function readText(key, fallback = "") {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? raw : fallback;
  } catch {
    return fallback;
  }
}

function writeText(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage quota errors
  }
}

// ---------- Optional Synthesized Sound Feedback (Web Audio API) ----------
let audioCtx = null;
let soundEnabled = readText("portfolio_sound_muted", "false") !== "true";

function playTone(freq, duration = 0.08, type = "sine", volume = 0.055) {
  if (!soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Silently skip audio if blocked by browser policy
  }
}

function initSoundToggle() {
  const btn = document.getElementById("sound-toggle-btn");
  const iconOn = document.getElementById("sound-icon-on");
  const iconOff = document.getElementById("sound-icon-off");
  const label = document.getElementById("sound-toggle-label");
  if (!btn) return;

  function sync() {
    btn.setAttribute("aria-pressed", String(soundEnabled));
    iconOn?.classList.toggle("hidden", !soundEnabled);
    iconOff?.classList.toggle("hidden", soundEnabled);
    if (label) label.textContent = soundEnabled ? "Sound On" : "Muted";
  }

  btn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    writeText("portfolio_sound_muted", !soundEnabled ? "true" : "false");
    sync();
    if (soundEnabled) playTone(560, 0.07, "sine", 0.05);
  });

  sync();
}

// ==========================================================================
// GAME 1: Tic-Tac-Toe (Player vs Computer — Smart Minimax & Normal Modes)
// ==========================================================================
function initTicTacToe() {
  const boardEl = document.getElementById("ttt-board");
  const statusEl = document.getElementById("ttt-status");
  const scoreXEl = document.getElementById("ttt-score-x");
  const scoreOEl = document.getElementById("ttt-score-o");
  const scoreDrawEl = document.getElementById("ttt-score-draw");
  const restartBtn = document.getElementById("ttt-restart");
  const resetScoresBtn = document.getElementById("ttt-reset-scores");
  const difficultySelect = document.getElementById("ttt-difficulty");
  if (!boardEl) return;

  const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let board = Array(9).fill(null);
  let gameOver = false;
  let botThinking = false;
  let winningLine = [];
  let botTimer = null;
  let scores = (() => {
    const parts = readText("portfolio_ttt_scores", "0,0,0").split(",").map(Number);
    return {
      x: Number.isFinite(parts[0]) ? parts[0] : 0,
      o: Number.isFinite(parts[1]) ? parts[1] : 0,
      draw: Number.isFinite(parts[2]) ? parts[2] : 0,
    };
  })();

  function updateScoreUI() {
    if (scoreXEl) scoreXEl.textContent = String(scores.x);
    if (scoreOEl) scoreOEl.textContent = String(scores.o);
    if (scoreDrawEl) scoreDrawEl.textContent = String(scores.draw);
  }

  function checkWinner(state) {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      if (state[a] && state[a] === state[b] && state[a] === state[c]) {
        return { winner: state[a], line };
      }
    }
    if (state.every((cell) => cell !== null)) {
      return { winner: "DRAW", line: [] };
    }
    return null;
  }

  function minimax(state, isMax) {
    const result = checkWinner(state);
    if (result) {
      if (result.winner === "O") return 10;
      if (result.winner === "X") return -10;
      return 0;
    }

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i += 1) {
        if (!state[i]) {
          state[i] = "O";
          best = Math.max(best, minimax(state, false));
          state[i] = null;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i += 1) {
        if (!state[i]) {
          state[i] = "X";
          best = Math.min(best, minimax(state, true));
          state[i] = null;
        }
      }
      return best;
    }
  }

  function pickBotMove() {
    const empty = board
      .map((value, idx) => (value === null ? idx : -1))
      .filter((idx) => idx !== -1);
    if (!empty.length) return -1;

    const mode = difficultySelect?.value || "smart";

    // Normal mode: occasionally takes a random move so players can win more easily
    if (mode === "normal" && Math.random() < 0.55) {
      return empty[Math.floor(Math.random() * empty.length)];
    }

    // Check immediate win / block first
    for (const idx of empty) {
      const clone = board.slice();
      clone[idx] = "O";
      if (checkWinner(clone)?.winner === "O") return idx;
    }
    for (const idx of empty) {
      const clone = board.slice();
      clone[idx] = "X";
      if (checkWinner(clone)?.winner === "X") return idx;
    }

    // Unbeatable Minimax decision
    let bestScore = -Infinity;
    let bestIdx = empty[0];
    for (const idx of empty) {
      const clone = board.slice();
      clone[idx] = "O";
      const moveScore = minimax(clone, false);
      if (moveScore > bestScore) {
        bestScore = moveScore;
        bestIdx = idx;
      }
    }
    return bestIdx;
  }

  function renderBoard() {
    boardEl.innerHTML = "";
    board.forEach((value, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ttt-cell";
      if (value === "X") btn.classList.add("is-x");
      if (value === "O") btn.classList.add("is-o");
      if (winningLine.includes(idx)) btn.classList.add("is-win");
      btn.textContent = value || "";
      btn.disabled = Boolean(value) || gameOver || botThinking;
      btn.setAttribute(
        "aria-label",
        value ? `Square ${idx + 1}: ${value}` : `Square ${idx + 1}: empty`
      );
      btn.addEventListener("click", () => handlePlayerMove(idx));
      boardEl.appendChild(btn);
    });
  }

  function finishRound(result) {
    gameOver = true;
    winningLine = result.line;
    if (result.winner === "X") {
      scores.x += 1;
      if (statusEl) statusEl.textContent = "You win! Great move.";
      playTone(660, 0.14, "triangle", 0.06);
      window.setTimeout(() => playTone(880, 0.18, "triangle", 0.06), 110);
    } else if (result.winner === "O") {
      scores.o += 1;
      if (statusEl) statusEl.textContent = "Computer wins this round. Try again!";
      playTone(240, 0.22, "sawtooth", 0.04);
    } else {
      scores.draw += 1;
      if (statusEl) statusEl.textContent = "It's a draw — well played.";
      playTone(420, 0.12, "sine", 0.05);
    }
    writeText("portfolio_ttt_scores", `${scores.x},${scores.o},${scores.draw}`);
    updateScoreUI();
    renderBoard();
  }

  function handlePlayerMove(idx) {
    if (gameOver || botThinking || board[idx]) return;
    board[idx] = "X";
    playTone(520, 0.07, "sine", 0.05);

    const outcome = checkWinner(board);
    if (outcome) {
      finishRound(outcome);
      return;
    }

    botThinking = true;
    if (statusEl) statusEl.textContent = "Computer is thinking...";
    renderBoard();

    botTimer = window.setTimeout(() => {
      const move = pickBotMove();
      if (move !== -1) {
        board[move] = "O";
        playTone(360, 0.07, "triangle", 0.045);
      }
      botThinking = false;

      const botOutcome = checkWinner(board);
      if (botOutcome) {
        finishRound(botOutcome);
        return;
      }

      if (statusEl) statusEl.textContent = "Your turn — place X on any square.";
      renderBoard();
    }, 360);
  }

  function restartRound() {
    window.clearTimeout(botTimer);
    board = Array(9).fill(null);
    gameOver = false;
    botThinking = false;
    winningLine = [];
    if (statusEl) statusEl.textContent = "Your turn — place X on any square.";
    renderBoard();
  }

  restartBtn?.addEventListener("click", restartRound);
  resetScoresBtn?.addEventListener("click", () => {
    scores = { x: 0, o: 0, draw: 0 };
    writeText("portfolio_ttt_scores", "0,0,0");
    updateScoreUI();
    restartRound();
  });

  updateScoreUI();
  renderBoard();
}

// ==========================================================================
// GAME 2: 2D Car Racing Game (Canvas 2D + Keyboard & Mobile Touch Controls)
// ==========================================================================
function initCarRacing() {
  const canvas = document.getElementById("racing-canvas");
  const scoreEl = document.getElementById("race-score");
  const bestEl = document.getElementById("race-best");
  const speedEl = document.getElementById("race-speed");
  const statusEl = document.getElementById("race-status");
  const startBtn = document.getElementById("race-start");
  const pauseBtn = document.getElementById("race-pause");
  const restartBtn = document.getElementById("race-restart");
  const leftBtn = document.getElementById("race-left");
  const rightBtn = document.getElementById("race-right");
  const overlay = document.getElementById("race-overlay");
  const overlayTitle = document.getElementById("race-overlay-title");
  const overlaySubtitle = document.getElementById("race-overlay-subtitle");
  const overlayBtn = document.getElementById("race-overlay-btn");

  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const W = canvas.width;
  const H = canvas.height;
  const ROAD_LEFT = 36;
  const ROAD_WIDTH = W - ROAD_LEFT * 2;
  const LANE_COUNT = 3;
  const LANE_WIDTH = ROAD_WIDTH / LANE_COUNT;
  const CAR_W = 46;
  const CAR_H = 74;

  // Game State Machine: READY | PLAYING | PAUSED | GAME_OVER
  let state = "READY";
  let rafId = null;
  let lastTime = 0;
  let score = 0;
  let bestScore = (() => {
    const parsed = Number.parseInt(readText("portfolio_race_best", "0"), 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  })();
  let roadOffset = 0;
  let spawnTimer = 0;
  let speedLevel = 1;
  let obstacles = [];
  let sparks = [];

  const player = {
    lane: 1,
    x: laneCenterX(1),
    y: H - 102,
  };

  function laneCenterX(laneIdx) {
    return ROAD_LEFT + LANE_WIDTH * laneIdx + LANE_WIDTH / 2;
  }

  function updateHUD() {
    if (scoreEl) scoreEl.textContent = String(Math.floor(score));
    if (bestEl) bestEl.textContent = String(bestScore);
    if (speedEl) speedEl.textContent = `${speedLevel}x`;
  }

  function setOverlay(visible, title = "", subtitle = "", btnLabel = "Start Game") {
    if (!overlay) return;
    overlay.classList.toggle("hidden", !visible);
    overlay.classList.toggle("flex", visible);
    if (overlayTitle) overlayTitle.textContent = title;
    if (overlaySubtitle) overlaySubtitle.textContent = subtitle;
    if (overlayBtn) overlayBtn.textContent = btnLabel;
  }

  function moveLane(dir) {
    if (state !== "PLAYING") return;
    const nextLane = Math.max(0, Math.min(LANE_COUNT - 1, player.lane + dir));
    if (nextLane !== player.lane) {
      player.lane = nextLane;
      playTone(430 + nextLane * 60, 0.045, "sine", 0.035);
    }
  }

  function drawCar(cx, topY, bodyColor, roofColor, isPlayer = false) {
    const x = cx - CAR_W / 2;
    const r = 10;

    // Subtle ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.roundRect(x + 3, topY + 5, CAR_W, CAR_H, r);
    ctx.fill();

    // Wheels
    ctx.fillStyle = "#020617";
    ctx.fillRect(x - 3, topY + 11, 5, 16);
    ctx.fillRect(x + CAR_W - 2, topY + 11, 5, 16);
    ctx.fillRect(x - 3, topY + CAR_H - 27, 5, 16);
    ctx.fillRect(x + CAR_W - 2, topY + CAR_H - 27, 5, 16);

    // Body shell
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(x, topY, CAR_W, CAR_H, r);
    ctx.fill();

    // Subtle highlight stroke
    ctx.strokeStyle = isPlayer ? "rgba(103, 232, 249, 0.7)" : "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Cabin / roof
    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.roundRect(x + 7, topY + 19, CAR_W - 14, 34, 6);
    ctx.fill();

    // Windshield glare
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(x + 9, topY + (isPlayer ? 21 : 42), CAR_W - 18, 7);

    // Headlights / brake lights
    if (isPlayer) {
      ctx.fillStyle = "rgba(103, 232, 249, 0.9)";
      ctx.fillRect(x + 7, topY + 2, 10, 4);
      ctx.fillRect(x + CAR_W - 17, topY + 2, 10, 4);
      ctx.fillStyle = "rgba(244, 63, 94, 0.85)";
      ctx.fillRect(x + 8, topY + CAR_H - 5, 9, 3);
      ctx.fillRect(x + CAR_W - 17, topY + CAR_H - 5, 9, 3);
    } else {
      ctx.fillStyle = "rgba(253, 224, 71, 0.9)";
      ctx.fillRect(x + 7, topY + CAR_H - 5, 9, 4);
      ctx.fillRect(x + CAR_W - 16, topY + CAR_H - 5, 9, 4);
    }
  }

  function render() {
    // Obsidian shoulders
    ctx.fillStyle = "#06090e";
    ctx.fillRect(0, 0, W, H);

    // Asphalt surface
    ctx.fillStyle = "#0f1723";
    ctx.fillRect(ROAD_LEFT, 0, ROAD_WIDTH, H);

    // Side rails
    ctx.fillStyle = "rgba(34, 211, 238, 0.45)";
    ctx.fillRect(ROAD_LEFT - 2, 0, 2, H);
    ctx.fillRect(ROAD_LEFT + ROAD_WIDTH, 0, 2, H);

    // Dashed lane dividers
    ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
    const dashH = 34;
    const gap = 36;
    const step = dashH + gap;
    for (let lane = 1; lane < LANE_COUNT; lane += 1) {
      const lx = ROAD_LEFT + lane * LANE_WIDTH - 2;
      for (let y = (roadOffset % step) - step; y < H; y += step) {
        ctx.fillRect(lx, y, 4, dashH);
      }
    }

    // Obstacles
    obstacles.forEach((obs) => {
      drawCar(laneCenterX(obs.lane), obs.y, obs.body, obs.roof, false);
    });

    // Player car
    drawCar(player.x, player.y, "#06b6d4", "#083344", true);

    // Collision burst particles
    sparks.forEach((s) => {
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function spawnObstacleWave() {
    const laneA = Math.floor(Math.random() * LANE_COUNT);
    const palette = [
      { body: "#475569", roof: "#1e293b" },
      { body: "#64748b", roof: "#0f172a" },
      { body: "#e11d48", roof: "#4c0519" },
      { body: "#f59e0b", roof: "#451a03" },
    ];
    const colorA = palette[Math.floor(Math.random() * palette.length)];
    obstacles.push({ lane: laneA, y: -CAR_H - 10, body: colorA.body, roof: colorA.roof });

    // Occasionally spawn a second car while always leaving at least 1 lane clear
    if (score > 120 && Math.random() < 0.42) {
      const openLanes = [0, 1, 2].filter((l) => l !== laneA);
      const laneB = openLanes[Math.floor(Math.random() * openLanes.length)];
      const colorB = palette[(palette.indexOf(colorA) + 1) % palette.length];
      obstacles.push({ lane: laneB, y: -CAR_H - 22, body: colorB.body, roof: colorB.roof });
    }
  }

  function triggerCrash() {
    state = "GAME_OVER";
    playTone(130, 0.3, "sawtooth", 0.08);
    if (score > bestScore) {
      bestScore = Math.floor(score);
      writeText("portfolio_race_best", bestScore);
    }

    sparks = Array.from({ length: 18 }, () => ({
      x: player.x,
      y: player.y + 18,
      vx: (Math.random() - 0.5) * 240,
      vy: (Math.random() - 0.5) * 240,
      size: Math.random() * 3.5 + 1.5,
      color: Math.random() > 0.5 ? "#22d3ee" : "#fb7185",
      life: 1,
    }));

    updateHUD();
    if (pauseBtn) {
      pauseBtn.disabled = true;
      pauseBtn.textContent = "Pause";
    }
    if (statusEl) statusEl.textContent = `Crash! Final score: ${Math.floor(score)}.`;
    setOverlay(true, "Game Over", `Final score: ${Math.floor(score)} · Best: ${bestScore}`, "Race Again");
  }

  function step(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    if (state === "PLAYING") {
      speedLevel = 1 + Math.min(5, Math.floor(score / 180));
      const roadSpeed = 230 + (speedLevel - 1) * 58;
      roadOffset += roadSpeed * dt;
      score += dt * (22 + speedLevel * 6);

      // Smooth lane steering
      const targetX = laneCenterX(player.lane);
      player.x += (targetX - player.x) * Math.min(1, dt * 16);

      // Spawn obstacles
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnObstacleWave();
        spawnTimer = Math.max(0.68, 1.38 - (speedLevel - 1) * 0.14);
      }

      // Move obstacles & check collision
      const px = player.x - CAR_W / 2 + 5;
      const py = player.y + 6;
      const pw = CAR_W - 10;
      const ph = CAR_H - 12;

      for (let i = obstacles.length - 1; i >= 0; i -= 1) {
        const obs = obstacles[i];
        obs.y += roadSpeed * 0.88 * dt;
        const ox = laneCenterX(obs.lane) - CAR_W / 2 + 5;
        const oy = obs.y + 6;

        if (px < ox + pw && px + pw > ox && py < oy + ph && py + ph > oy) {
          triggerCrash();
          break;
        }
        if (obs.y > H + 80) {
          obstacles.splice(i, 1);
        }
      }

      updateHUD();
    } else if (state === "GAME_OVER" && sparks.length > 0) {
      sparks.forEach((s) => {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt * 1.9;
      });
      sparks = sparks.filter((s) => s.life > 0);
    }

    render();
    if (state === "PLAYING" || sparks.length > 0) {
      rafId = window.requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (!rafId) {
      lastTime = 0;
      rafId = window.requestAnimationFrame(step);
    }
  }

  function startGame() {
    if (state === "PLAYING") return;
    if (state === "READY" || state === "GAME_OVER") {
      resetState(false);
    }
    state = "PLAYING";
    setOverlay(false);
    if (pauseBtn) {
      pauseBtn.disabled = false;
      pauseBtn.textContent = "Pause";
    }
    if (startBtn) startBtn.textContent = "Running";
    if (statusEl) statusEl.textContent = "Dodge oncoming cars — stay in the clear lane!";
    playTone(540, 0.08, "triangle", 0.05);
    ensureLoop();
  }

  function pauseGame(silent = false) {
    if (state !== "PLAYING") return;
    state = "PAUSED";
    if (pauseBtn) pauseBtn.textContent = "Resume";
    if (startBtn) startBtn.textContent = "Start";
    if (!silent && statusEl) statusEl.textContent = "Paused. Press Resume when ready.";
    setOverlay(true, "Paused", `Current score: ${Math.floor(score)}`, "Resume");
    render();
  }

  function resetState(showReadyOverlay = true) {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    state = "READY";
    score = 0;
    speedLevel = 1;
    roadOffset = 0;
    spawnTimer = 0.55;
    obstacles = [];
    sparks = [];
    player.lane = 1;
    player.x = laneCenterX(1);
    updateHUD();
    if (pauseBtn) {
      pauseBtn.disabled = true;
      pauseBtn.textContent = "Pause";
    }
    if (startBtn) startBtn.textContent = "Start";
    if (statusEl) statusEl.textContent = "Press Start to hit the road.";
    if (showReadyOverlay) {
      setOverlay(true, "Ready to Race", "Avoid obstacle cars to climb your score", "Start Game");
    }
    render();
  }

  startBtn?.addEventListener("click", startGame);
  overlayBtn?.addEventListener("click", startGame);
  pauseBtn?.addEventListener("click", () => {
    if (state === "PLAYING") pauseGame();
    else if (state === "PAUSED") startGame();
  });
  restartBtn?.addEventListener("click", () => {
    resetState(false);
    startGame();
  });

  leftBtn?.addEventListener("click", () => moveLane(-1));
  rightBtn?.addEventListener("click", () => moveLane(1));

  // Keyboard controls
  document.addEventListener("keydown", (event) => {
    const racingVisible = !document.getElementById("panel-racing")?.classList.contains("hidden");
    if (!racingVisible) return;

    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
      if (state === "PLAYING") {
        event.preventDefault();
        moveLane(-1);
      }
    } else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
      if (state === "PLAYING") {
        event.preventDefault();
        moveLane(1);
      }
    } else if (event.key === " " && (state === "PLAYING" || state === "PAUSED")) {
      event.preventDefault();
      if (state === "PLAYING") pauseGame();
      else startGame();
    }
  });

  // Mobile swipe support on canvas
  let touchStartX = null;
  canvas.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.touches[0]?.clientX ?? null;
    },
    { passive: true }
  );
  canvas.addEventListener(
    "touchend",
    (event) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const delta = endX - touchStartX;
      if (Math.abs(delta) > 28) {
        moveLane(delta > 0 ? 1 : -1);
      }
      touchStartX = null;
    },
    { passive: true }
  );

  // Auto-pause if tab becomes hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "PLAYING") {
      pauseGame(true);
    }
  });

  resetState(true);
  return { pause: () => pauseGame(true) };
}

// ==========================================================================
// GAME 3: Memory Card Matching Game (3D Flip + Timer + Move Counter)
// ==========================================================================
function initMemoryGame() {
  const boardEl = document.getElementById("memory-board");
  const timeEl = document.getElementById("mem-time");
  const movesEl = document.getElementById("mem-moves");
  const pairsEl = document.getElementById("mem-pairs");
  const bestEl = document.getElementById("mem-best");
  const statusEl = document.getElementById("mem-status");
  const restartBtn = document.getElementById("mem-restart");
  if (!boardEl) return;

  // 8 crisp inline SVG developer/geometric symbols (trusted static strings)
  const SYMBOLS = [
    {
      id: "code",
      label: "Code brackets",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>`,
    },
    {
      id: "bolt",
      label: "Lightning bolt",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    },
    {
      id: "globe",
      label: "Globe",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    },
    {
      id: "layers",
      label: "Layers",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    },
    {
      id: "compass",
      label: "Compass",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    },
    {
      id: "terminal",
      label: "Terminal",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    },
    {
      id: "diamond",
      label: "Diamond",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 12 12 22 2 12 12 2"/></svg>`,
    },
    {
      id: "grid",
      label: "Grid",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    },
  ];

  let deck = [];
  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let seconds = 0;
  let timerId = null;
  let flipLock = false;
  let bestRecord = (() => {
    const raw = readText("portfolio_memory_best", "");
    if (!raw) return null;
    const parts = raw.split(",").map(Number);
    if (parts.length !== 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) {
      return null;
    }
    return { moves: parts[0], seconds: parts[1] };
  })();

  function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function updateHUD() {
    if (timeEl) timeEl.textContent = formatTime(seconds);
    if (movesEl) movesEl.textContent = String(moves);
    if (pairsEl) pairsEl.textContent = `${matchedCount}/8`;
    if (bestEl) {
      bestEl.textContent = bestRecord
        ? `Best record: ${bestRecord.moves} moves in ${formatTime(bestRecord.seconds)}`
        : "Best record: No completed game yet";
    }
  }

  function startTimerIfNeeded() {
    if (timerId !== null) return;
    timerId = window.setInterval(() => {
      seconds += 1;
      if (timeEl) timeEl.textContent = formatTime(seconds);
    }, 1000);
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function handleCardClick(cardBtn, symbol) {
    if (
      flipLock ||
      cardBtn.classList.contains("is-flipped") ||
      cardBtn.classList.contains("is-matched")
    ) {
      return;
    }

    startTimerIfNeeded();
    cardBtn.classList.add("is-flipped");
    cardBtn.setAttribute("aria-label", `Revealed: ${symbol.label}`);
    flipped.push({ cardBtn, symbol });
    playTone(480, 0.055, "sine", 0.045);

    if (flipped.length < 2) return;

    moves += 1;
    updateHUD();
    const [first, second] = flipped;

    if (first.symbol.id === second.symbol.id) {
      first.cardBtn.classList.add("is-matched");
      second.cardBtn.classList.add("is-matched");
      first.cardBtn.disabled = true;
      second.cardBtn.disabled = true;
      flipped = [];
      matchedCount += 1;
      playTone(690, 0.11, "triangle", 0.055);
      updateHUD();

      if (matchedCount === SYMBOLS.length) {
        stopTimer();
        window.setTimeout(() => playTone(880, 0.2, "triangle", 0.06), 120);
        if (
          !bestRecord ||
          moves < bestRecord.moves ||
          (moves === bestRecord.moves && seconds < bestRecord.seconds)
        ) {
          bestRecord = { moves, seconds };
          writeText("portfolio_memory_best", `${bestRecord.moves},${bestRecord.seconds}`);
          updateHUD();
        }
        if (statusEl) {
          statusEl.textContent = `Completed in ${moves} moves and ${formatTime(seconds)}!`;
        }
      } else if (statusEl) {
        statusEl.textContent = `Pair matched! ${8 - matchedCount} remaining.`;
      }
    } else {
      flipLock = true;
      if (statusEl) statusEl.textContent = "Not a match — try remembering their spots.";
      window.setTimeout(() => {
        first.cardBtn.classList.remove("is-flipped");
        second.cardBtn.classList.remove("is-flipped");
        first.cardBtn.setAttribute("aria-label", "Hidden card");
        second.cardBtn.setAttribute("aria-label", "Hidden card");
        flipped = [];
        flipLock = false;
      }, 680);
    }
  }

  function setupBoard() {
    stopTimer();
    flipped = [];
    matchedCount = 0;
    moves = 0;
    seconds = 0;
    flipLock = false;
    deck = shuffle([...SYMBOLS, ...SYMBOLS]);
    boardEl.innerHTML = "";

    deck.forEach((symbol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-card";
      btn.setAttribute("aria-label", "Hidden card");

      const inner = document.createElement("div");
      inner.className = "memory-card-inner";

      const front = document.createElement("div");
      front.className = "memory-card-face memory-card-front text-[var(--text-muted)]";
      front.innerHTML = `<span class="font-mono-tabular text-sm opacity-60">?</span>`;

      const back = document.createElement("div");
      back.className = "memory-card-face memory-card-back";
      back.innerHTML = symbol.svg;

      inner.append(front, back);
      btn.appendChild(inner);
      btn.addEventListener("click", () => handleCardClick(btn, symbol));
      boardEl.appendChild(btn);
    });

    updateHUD();
    if (statusEl) statusEl.textContent = "Click any card to start the timer.";
  }

  restartBtn?.addEventListener("click", setupBoard);
  setupBoard();
}

// ---------- Game Tab Switcher ----------
function initGameTabs(racingController) {
  const tabs = document.querySelectorAll("[data-game-tab]");
  const panels = document.querySelectorAll("[data-game-panel]");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.gameTab;

      // Pause Car Racing automatically when switching away
      if (target !== "racing") {
        racingController?.pause();
      }

      tabs.forEach((other) => {
        const active = other === tab;
        other.setAttribute("aria-selected", String(active));
        other.className = active
          ? "game-tab rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors whitespace-nowrap"
          : "game-tab rounded-md px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap";
      });

      panels.forEach((panel) => {
        const isMatch = panel.dataset.gamePanel === target;
        panel.classList.toggle("hidden", !isMatch);
        panel.classList.toggle("grid", isMatch);
      });
    });
  });
}

// ---------- Boot All Mini Games ----------
document.addEventListener("DOMContentLoaded", () => {
  initSoundToggle();
  initTicTacToe();
  const racingController = initCarRacing();
  initMemoryGame();
  initGameTabs(racingController);
});
