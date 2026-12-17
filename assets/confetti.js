/* Confetti demo (confetti.html).
   A JavaScript redrawing of ConfettiArray, LandingTrace, and ConfettiCrowd
   from downloads/workshop/session-4. It mirrors their exact numbers and rules
   so predictions carry over. It does not run Java, and it never runs code typed
   by a visitor. */
(() => {
  "use strict";
  const root = document.querySelector("[data-confetti-demo]");
  if (!root) return;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const out = root.querySelector("[data-confetti-out]");
  const result = root.querySelector("[data-confetti-result]");
  const pauseButton = root.querySelector("[data-confetti-pause]");
  const crowdControls = root.querySelector("[data-confetti-crowd-controls]");

  const W = 800;
  const H = 600;
  const TRACE_SPECS = [
    { size: 10, x: 120, y: 0, speed: 3 },
    { size: 14, x: 260, y: 300, speed: 2 },
    { size: 6, x: 400, y: -100, speed: 4 },
    { size: 12, x: 540, y: 480, speed: 1 },
    { size: 8, x: 680, y: -200, speed: 5 }
  ];

  let mode = "trace";
  let pieces = [];
  let frameCount = 0;
  let lastLanded = 0;
  let logLines = [];
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function makeRandomPiece(startX, startY) {
    const size = Math.floor(Math.random() * 13 + 3);
    const x = startX !== undefined ? startX : Math.floor(Math.random() * W);
    const y = startY !== undefined ? startY : Math.floor(Math.random() * -H);
    const speed = Math.floor(Math.random() * 4 + 1);
    return { size, x, y, speed, landed: false };
  }

  function initMode(nextMode) {
    mode = nextMode;
    result.textContent = "";
    frameCount = 0;
    lastLanded = 0;
    logLines = [];
    if (mode === "trace") {
      pieces = TRACE_SPECS.map(s => ({ ...s, landed: false }));
    } else {
      pieces = Array.from({ length: 60 }, () => makeRandomPiece());
    }
    root.querySelectorAll("[data-confetti-mode]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.confettiMode === mode));
    });
    if (crowdControls) crowdControls.hidden = mode !== "crowd";
    render();
    describe();
  }

  function countLanded() {
    let count = 0;
    for (const p of pieces) if (p.landed) count += 1;
    return count;
  }

  function step() {
    frameCount += 1;
    for (const p of pieces) {
      if (!p.landed) {
        p.y += p.speed;
        if (p.y + p.size >= H) {
          p.y = H - p.size;
          p.landed = true;
        }
      }
    }
    if (mode === "trace") {
      const landed = countLanded();
      if (landed !== lastLanded) {
        logLines.push(`frame ${frameCount}: ${landed} landed`);
        lastLanded = landed;
        describe();
      }
    }
  }

  function render() {
    ctx.fillStyle = "rgb(20, 24, 60)";
    ctx.fillRect(0, 0, W, H);
    for (const p of pieces) {
      if (mode === "array") {
        ctx.fillStyle = "#ffffff";
      } else {
        ctx.fillStyle = p.landed ? "rgb(255, 200, 60)" : "#ffffff";
      }
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    if (mode === "crowd") {
      ctx.fillStyle = "#ffffff";
      ctx.font = "20px 'Source Code Pro', monospace";
      ctx.fillText(`${countLanded()} landed of ${pieces.length}`, 16, 32);
    }
  }

  function describe(extra) {
    if (mode === "trace") {
      const head = `LandingTrace (frame ${frameCount}) — ${countLanded()} of 5 landed`;
      out.textContent = logLines.length ? `${head}\n${logLines.join("   ")}` : head;
    } else if (mode === "array") {
      out.textContent = `ConfettiArray (frame ${frameCount}) — ${countLanded()} landed of ${pieces.length} (fixed array, cannot shrink)`;
    } else {
      if (extra) result.textContent = extra + "\n";
      out.textContent = `ConfettiCrowd (frame ${frameCount}) — ${countLanded()} landed of ${pieces.length} (click canvas to throw 10)`;
    }
  }

  function sweepBackward() {
    let removed = 0;
    for (let i = pieces.length - 1; i >= 0; i -= 1) {
      if (pieces[i].landed) {
        pieces.splice(i, 1);
        removed += 1;
      }
    }
    render();
    describe(`Backward sweep (i--): removed ${removed}, ${countLanded()} landed remaining.`);
  }

  function sweepForwardBuggy() {
    const beforeLanded = countLanded();
    let removed = 0;
    for (let i = 0; i < pieces.length; i += 1) {
      if (pieces[i].landed) {
        pieces.splice(i, 1);
        removed += 1;
      }
    }
    const left = countLanded();
    render();
    describe(`Forward sweep (buggy i++): removed ${removed} of ${beforeLanded} landed — ${left} skipped!`);
  }

  function throwHandful(x, y) {
    for (let i = 0; i < 10; i += 1) {
      const size = Math.floor(Math.random() * 13 + 3);
      const px = Math.max(0, Math.min(W - size, x + Math.floor(Math.random() * 81 - 40)));
      const speed = Math.floor(Math.random() * 4 + 1);
      pieces.push({ size, x: px, y, speed, landed: false });
    }
    render();
    describe(`Threw 10 pieces at (${x}, ${y}).`);
  }

  canvas.addEventListener("click", event => {
    if (mode !== "crowd") return;
    const box = canvas.getBoundingClientRect();
    const x = Math.round((event.clientX - box.left) * W / box.width);
    const y = Math.round((event.clientY - box.top) * H / box.height);
    throwHandful(x, y);
  });

  root.querySelectorAll("[data-confetti-mode]").forEach(btn => {
    btn.addEventListener("click", () => initMode(btn.dataset.confettiMode));
  });

  if (pauseButton) {
    pauseButton.addEventListener("click", () => {
      paused = !paused;
      pauseButton.textContent = paused ? "Play" : "Pause";
      pauseButton.setAttribute("aria-pressed", String(paused));
    });
    pauseButton.textContent = paused ? "Play" : "Pause";
    pauseButton.setAttribute("aria-pressed", String(paused));
  }

  const resetButton = root.querySelector("[data-confetti-reset]");
  if (resetButton) resetButton.addEventListener("click", () => initMode(mode));

  const sweepBackBtn = root.querySelector("[data-confetti-sweep='backward']");
  const sweepFwdBtn = root.querySelector("[data-confetti-sweep='forward']");
  const throwBtn = root.querySelector("[data-confetti-throw]");
  if (sweepBackBtn) sweepBackBtn.addEventListener("click", sweepBackward);
  if (sweepFwdBtn) sweepFwdBtn.addEventListener("click", sweepForwardBuggy);
  if (throwBtn) throwBtn.addEventListener("click", () => throwHandful(400, 120));

  root.addEventListener("keydown", event => {
    if (mode === "crowd" && event.key.toLowerCase() === "s") sweepBackward();
  });

  let last = performance.now();
  let owed = 0;
  let shown = 0;
  function loop(now) {
    owed += Math.min(now - last, 250);
    last = now;
    while (owed >= 1000 / 60) {
      owed -= 1000 / 60;
      if (!paused) step();
    }
    render();
    shown += 1;
    if (!paused && shown % 15 === 0) describe();
    requestAnimationFrame(loop);
  }

  root.querySelectorAll("[hidden][data-confetti-controls]").forEach(el => { el.hidden = false; });
  initMode("trace");
  requestAnimationFrame(loop);
})();
