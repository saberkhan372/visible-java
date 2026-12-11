/* Pumpkin and stamp scenes demo (pumpkins.html).
   A JavaScript redrawing of ParsonsPumpkin, ParsonsPumpkinSolution (recap-1.html),
   and PumpkinStamp (downloads/workshop/session-1/PumpkinStamp/PumpkinStamp.pde).
   It mirrors their numbers so predictions carry over. It does not run Java,
   and it never runs code typed by a visitor. */
(() => {
  "use strict";
  const root = document.querySelector("[data-pumpkin-demo]");
  if (!root) return;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const out = root.querySelector("[data-pumpkin-out]");
  const stampControls = root.querySelector("[data-pumpkin-stamp-controls]");

  let mode = "scrambled";
  let stampSize = 80;
  let stamps = [{ kind: "pumpkin", x: 300, y: 205, size: 80 }];
  // Last pointer position over the canvas, in sketch coordinates (mouseX, mouseY).
  let mouse = { x: 300, y: 200 };

  function ellipse(cx, cy, w, h, strokeOn) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    if (strokeOn) ctx.stroke();
  }

  function rect(x, y, w, h, strokeOn) {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.fill();
    if (strokeOn) ctx.stroke();
  }

  function drawParsonsFrame(solved) {
    ctx.fillStyle = "rgb(235, 228, 218)";
    ctx.fillRect(0, 0, 600, 400);
    ctx.save();
    ctx.translate(100, 0);
    ctx.beginPath();
    ctx.rect(0, 0, 400, 400);
    ctx.clip();

    if (!solved) {
      // Exact top-to-bottom order of ParsonsPumpkin.pde:
      // background(250, 235, 210) sits mid-method and paints over earlier shapes.
      ctx.fillStyle = "rgb(250, 235, 210)";
      ctx.fillRect(0, 0, 400, 400);
      ctx.strokeStyle = "rgb(170, 80, 10)";
      ctx.lineWidth = 1;
      ctx.fillStyle = "rgb(240, 130, 30)";
      ellipse(225, 160, 40, 20, true);
      ctx.fillStyle = "rgb(120, 80, 50)";
      ellipse(140, 250, 120, 150, true);
      // noStroke(); strokeWeight(3);
      ctx.fillStyle = "rgb(80, 120, 50)";
      rect(0, 320, 400, 80, false);
      ellipse(260, 250, 120, 150, false);
    } else {
      // Exact top-to-bottom order of ParsonsPumpkinSolution.pde:
      ctx.fillStyle = "rgb(250, 235, 210)";
      ctx.fillRect(0, 0, 400, 400);
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgb(0, 0, 0)";
      ctx.fillStyle = "rgb(120, 80, 50)";
      rect(0, 320, 400, 80, true);
      ctx.strokeStyle = "rgb(170, 80, 10)";
      ctx.fillStyle = "rgb(240, 130, 30)";
      ellipse(140, 250, 120, 150, true);
      ellipse(260, 250, 120, 150, true);
      ellipse(200, 250, 130, 160, true);
      ctx.fillStyle = "rgb(80, 120, 50)";
      ellipse(225, 160, 40, 20, false);
      rect(192, 145, 16, 35, false);
    }

    ctx.restore();
    ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(100.5, 0.5, 399, 399);
  }

  function drawPumpkinStamp(x, y, size) {
    ctx.fillStyle = "rgb(70, 120, 60)";
    rect(x - size / 12, y - size * 0.65, size / 6, size / 4, false);
    ctx.fillStyle = "rgb(240, 130, 40)";
    ellipse(x - size / 3, y, size / 2, size, false);
    ellipse(x + size / 3, y, size / 2, size, false);
    ellipse(x, y, size / 2, size, false);
  }

  function render() {
    if (mode === "scrambled") {
      drawParsonsFrame(false);
    } else if (mode === "solved") {
      drawParsonsFrame(true);
    } else {
      ctx.fillStyle = "rgb(40, 50, 70)";
      ctx.fillRect(0, 0, 600, 400);
      for (const item of stamps) {
        drawPumpkinStamp(item.x, item.y, item.size);
      }
    }
  }

  function describe(line) {
    if (line) {
      out.textContent = line;
      return;
    }
    if (mode === "scrambled") {
      out.textContent = "ParsonsPumpkin.pde (scrambled): background(250, 235, 210) erases the stem and center ellipse above it.";
    } else if (mode === "solved") {
      out.textContent = "ParsonsPumpkinSolution.pde (solved): background first, then ground, outer lobes, center lobe, leaf, and stem.";
    } else {
      out.textContent = `Stamp scene (size = ${stampSize}): click the canvas, or point at it and press p, to stamp a pumpkin at the mouse. Press r to clear.`;
    }
  }

  function addStamp(x, y) {
    if (mode !== "stamp") setMode("stamp");
    stamps.push({ kind: "pumpkin", x, y, size: stampSize });
    render();
    describe(`drawPumpkin(${x}, ${y}, ${stampSize});   // mouseX = ${x}, mouseY = ${y}; total stamps: ${stamps.length}`);
  }

  function setMode(nextMode) {
    mode = nextMode;
    root.querySelectorAll("[data-pumpkin-mode]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.pumpkinMode === mode));
    });
    if (stampControls) stampControls.hidden = mode !== "stamp";
    render();
    describe();
  }

  function trackPointer(event) {
    const box = canvas.getBoundingClientRect();
    mouse = {
      x: Math.max(0, Math.min(600, Math.round((event.clientX - box.left) * 600 / box.width))),
      y: Math.max(0, Math.min(400, Math.round((event.clientY - box.top) * 400 / box.height)))
    };
  }
  canvas.addEventListener("pointermove", trackPointer);
  canvas.addEventListener("click", event => {
    if (mode !== "stamp") return;
    trackPointer(event);
    addStamp(mouse.x, mouse.y);
  });

  root.querySelectorAll("[data-pumpkin-mode]").forEach(btn => {
    btn.addEventListener("click", () => setMode(btn.dataset.pumpkinMode));
  });

  root.querySelectorAll("[data-pumpkin-size]").forEach(btn => {
    btn.addEventListener("click", () => {
      stampSize = Number(btn.dataset.pumpkinSize);
      root.querySelectorAll("[data-pumpkin-size]").forEach(b => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      describe(`size = ${stampSize}   // next pumpkin will call drawPumpkin(mouseX, mouseY, ${stampSize});`);
    });
  });

  const actionBtn = sel => root.querySelector(sel);
  const pBtn = actionBtn("[data-pumpkin-stamp='pumpkin']");
  const rBtn = actionBtn("[data-pumpkin-clear]");

  // The button has no pointer of its own, so it stamps where the pointer last was over the canvas.
  if (pBtn) pBtn.addEventListener("click", () => addStamp(mouse.x, mouse.y));
  if (rBtn) rBtn.addEventListener("click", () => {
    stamps = [];
    render();
    describe("background(40, 50, 70);   // canvas cleared");
  });

  root.addEventListener("keydown", event => {
    if (mode !== "stamp") return;
    const k = event.key.toLowerCase();
    if (k === "p") {
      event.preventDefault();
      addStamp(mouse.x, mouse.y);
    } else if (k === "r") {
      stamps = [];
      render();
      describe("background(40, 50, 70);   // canvas cleared");
    }
  });

  root.querySelectorAll("[hidden][data-pumpkin-controls]").forEach(el => { el.hidden = false; });
  setMode("scrambled");
})();
