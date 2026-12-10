/* Traffic light demo (traffic-lights.html).
   A JavaScript redrawing of TrafficLight, TrafficLightCheckpoint, and TrafficLightTimer
   from downloads/workshop/session-2. It mirrors their numbers so predictions carry over.
   It does not run Java, and it never runs code typed by a visitor. */
(() => {
  "use strict";
  const root = document.querySelector("[data-traffic-demo]");
  if (!root) return;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const out = root.querySelector("[data-traffic-out]");
  const pauseButton = root.querySelector("[data-traffic-pause]");
  const LIGHTS = [
    { name: "red", y: 55, on: "rgb(230,40,40)", off: "rgb(90,30,30)" },
    { name: "yellow", y: 115, on: "rgb(250,210,40)", off: "rgb(90,80,20)" },
    { name: "green", y: 175, on: "rgb(60,200,80)", off: "rgb(25,75,35)" }
  ];
  const ORDER = { green: "yellow", yellow: "red", red: "green" };
  let mode = "starter";
  let state = "green";
  let carX = 40;
  let carSpeed = 0;
  let counter = 0;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rect(x, y, w, h, r) {
    ctx.beginPath();
    if (r && ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
    ctx.fill();
    if (ctx.strokeStyle !== "transparent") ctx.stroke();
  }
  function ellipse(cx, cy, d) {
    ctx.beginPath();
    ctx.arc(cx, cy, d / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function render() {
    ctx.fillStyle = "rgb(185,220,250)";
    ctx.fillRect(0, 0, 600, 400);
    ctx.strokeStyle = "transparent";
    ctx.fillStyle = "rgb(70,70,70)";
    ctx.fillRect(0, 300, 600, 100);
    ctx.fillStyle = "rgb(255,210,0)";
    for (let x = 0; x < 600; x += 60) ctx.fillRect(x, 357, 30, 6);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1;
    ctx.fillStyle = "rgb(60,60,60)";
    rect(505, 210, 10, 90);
    rect(475, 20, 70, 190, 10);
    for (const light of LIGHTS) {
      ctx.fillStyle = state === light.name ? light.on : light.off;
      ellipse(510, light.y, 50);
    }
    ctx.fillStyle = "rgb(30,90,200)";
    rect(carX + 25, 280, 65, 30, 8);
    rect(carX, 305, 120, 35, 8);
    ctx.fillStyle = "rgb(20,20,20)";
    ellipse(carX + 25, 340, 28);
    ellipse(carX + 95, 340, 28);
  }

  function speedFor(light) {
    return light === "green" ? 3 : light === "yellow" ? 1 : 0;
  }

  function step() {
    if (mode === "timer") {
      counter += 1;
      if (counter >= 180) { state = ORDER[state]; counter = 0; }
    }
    if (mode !== "starter") {
      carSpeed = speedFor(state);
      carX += carSpeed;
      if (carX > 600) carX = -120;
    }
  }

  function describe(extra) {
    const lines = [`state = "${state}"`];
    if (mode !== "starter") lines.push(`carSpeed = ${carSpeed}`);
    if (mode === "timer") lines.push(`counter = ${counter}`);
    out.textContent = (extra ? extra + "\n" : "") + lines.join("   ");
  }

  function press(x, y) {
    const d = LIGHTS.map(light => Math.hypot(x - 510, y - light.y));
    const printed = LIGHTS.map((light, i) => `${light.name}Distance = ${d[i].toFixed(1)}`).join("   ");
    if (mode === "starter") {
      if (d[0] <= 25) state = "red";
    } else {
      const hit = LIGHTS.findIndex((_, i) => d[i] <= 25);
      if (hit >= 0) { state = LIGHTS[hit].name; counter = 0; }
      // Match the sketch: the next frame's draw() sets the speed from the new state.
      carSpeed = speedFor(state);
    }
    render();
    describe(printed);
  }

  canvas.addEventListener("click", event => {
    const box = canvas.getBoundingClientRect();
    press(Math.round((event.clientX - box.left) * 600 / box.width), Math.round((event.clientY - box.top) * 400 / box.height));
  });
  root.querySelectorAll("[data-traffic-light]").forEach(button => {
    button.addEventListener("click", () => {
      const light = LIGHTS.find(l => l.name === button.dataset.trafficLight);
      press(510, light.y);
    });
  });
  root.querySelectorAll("[data-traffic-mode]").forEach(button => {
    button.addEventListener("click", () => {
      mode = button.dataset.trafficMode;
      root.querySelectorAll("[data-traffic-mode]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      state = "green"; carX = 40; carSpeed = mode === "starter" ? 0 : 3; counter = 0;
      render();
      describe();
    });
  });
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    pauseButton.textContent = paused ? "Play" : "Pause";
    pauseButton.setAttribute("aria-pressed", String(paused));
  });
  pauseButton.textContent = paused ? "Play" : "Pause";
  pauseButton.setAttribute("aria-pressed", String(paused));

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
    if (mode === "timer" && shown % 15 === 0 && !paused) describe();
    requestAnimationFrame(loop);
  }
  root.querySelectorAll("[hidden][data-traffic-controls]").forEach(el => { el.hidden = false; });
  render();
  describe();
  requestAnimationFrame(loop);
})();
