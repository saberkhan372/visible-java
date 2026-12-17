/* Temperature pictures demo (temperatures.html).
   A browser visualization of the Session 4 temperature grid idea:
   January and February daily temperatures mapped to a blue-to-red scale,
   plus a two-year comparison showing separate scales versus one shared scale.
   It does not run Java, and it never runs code typed by a visitor. */
(() => {
  "use strict";
  const root = document.querySelector("[data-temp-demo]");
  if (!root) return;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const out = root.querySelector("[data-temp-out]");

  // Sample Jan & Feb daily temperatures (F) anchored to the values shown in recap-4.html
  // (Jan 1 = 36, Jan 3 = 30, Jan 10 = 52, Jan 24 = 17; range 17 to 54).
  const JAN_A = [36, 33, 30, 28, 32, 35, 39, 44, 48, 52, 46, 41, 37, 34, 29, 26, 24, 28, 31, 33, 27, 22, 19, 17, 21, 26, 30, 34, 38, 40, 37];
  const FEB_A = [35, 38, 41, 45, 49, 54, 50, 44, 39, 34, 31, 29, 33, 37, 42, 46, 51, 48, 43, 38, 36, 40, 44, 47, 52, 50, 46, 43];
  // A warmer comparison winter (range 30 to 68) to illustrate scale choice.
  const JAN_B = JAN_A.map(t => t + 13);
  const FEB_B = FEB_A.map(t => t + 14);

  const W = 700;
  const H = 320;
  let mode = "starter";
  let selected = null;
  let cells = [];

  function tempColor(t, minT, maxT) {
    const ratio = maxT === minT ? 0.5 : Math.max(0, Math.min(1, (t - minT) / (maxT - minT)));
    const r = Math.round(35 + ratio * 205);
    const g = Math.round(65 + Math.sin(ratio * Math.PI) * 35);
    const b = Math.round(220 - ratio * 185);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function drawRow(label, temps, x0, y0, cell, minT, maxT, yearTag, monthName, rowIdx) {
    ctx.fillStyle = "#e8edf7";
    ctx.font = "13px 'Source Code Pro', monospace";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 14, y0 + cell / 2);
    for (let i = 0; i < temps.length; i += 1) {
      const t = temps[i];
      const x = x0 + i * (cell + 2);
      ctx.fillStyle = tempColor(t, minT, maxT);
      ctx.fillRect(x, y0, cell, cell);
      const isSel = selected && selected.yearTag === yearTag && selected.monthName === monthName && selected.day === i + 1;
      if (isSel) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y0 + 1, cell - 2, cell - 2);
      }
      cells.push({ x, y: y0, size: cell, yearTag, monthName, day: i + 1, col: i, row: rowIdx, temp: t, minT, maxT });
    }
  }

  function drawColorKey(x0, y0, width, minT, maxT, caption) {
    for (let i = 0; i < width; i += 1) {
      const t = minT + (i / width) * (maxT - minT);
      ctx.fillStyle = tempColor(t, minT, maxT);
      ctx.fillRect(x0 + i, y0, 1, 14);
    }
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "12px 'Source Code Pro', monospace";
    ctx.textBaseline = "top";
    ctx.fillText(`${minT}°F`, x0, y0 + 18);
    ctx.fillText(`${maxT}°F`, x0 + width - 34, y0 + 18);
    ctx.fillText(caption, x0, y0 + 36);
  }

  function render() {
    cells = [];
    ctx.fillStyle = "rgb(20, 24, 44)";
    ctx.fillRect(0, 0, W, H);
    const x0 = 96;
    const cell = 17;

    if (mode === "starter") {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "14px 'Source Code Pro', monospace";
      ctx.textBaseline = "top";
      ctx.fillText("Jan & Feb, illustrative numbers (one square per DayRecord, col = day - 1)", 14, 18);
      drawRow("Jan", JAN_A, x0, 62, cell, 17, 54, "Sample", "Jan", 0);
      drawRow("Feb", FEB_A, x0, 92, cell, 17, 54, "Sample", "Feb", 1);
      // Day ruler
      ctx.fillStyle = "#94a3b8";
      ctx.font = "11px 'Source Code Pro', monospace";
      for (const d of [1, 5, 10, 15, 20, 25, 31]) {
        ctx.fillText(String(d), x0 + (d - 1) * (cell + 2) + 2, 122);
      }
      drawColorKey(x0, 224, 300, 17, 54, "Scale: 17°F (coldest) to 54°F (hottest)");
    } else if (mode === "separate") {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "14px 'Source Code Pro', monospace";
      ctx.textBaseline = "top";
      ctx.fillText("Separate scales: each year stretches its own min-max to blue-red", 14, 14);
      drawRow("Yr A Jan", JAN_A, x0, 48, cell, 17, 54, "Year A", "Jan", 0);
      drawRow("Yr A Feb", FEB_A, x0, 72, cell, 17, 54, "Year A", "Feb", 1);
      drawRow("Yr B Jan", JAN_B, x0, 126, cell, 30, 68, "Year B (+13°F)", "Jan", 0);
      drawRow("Yr B Feb", FEB_B, x0, 150, cell, 30, 68, "Year B (+14°F)", "Feb", 1);
      drawColorKey(x0, 212, 240, 17, 54, "Year A scale");
      drawColorKey(x0 + 280, 212, 240, 30, 68, "Year B scale");
    } else {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "14px 'Source Code Pro', monospace";
      ctx.textBaseline = "top";
      ctx.fillText("One shared scale (17°F to 68°F): the warmer winter actually looks warmer", 14, 14);
      drawRow("Yr A Jan", JAN_A, x0, 48, cell, 17, 68, "Year A", "Jan", 0);
      drawRow("Yr A Feb", FEB_A, x0, 72, cell, 17, 68, "Year A", "Feb", 1);
      drawRow("Yr B Jan", JAN_B, x0, 126, cell, 17, 68, "Year B (+13°F)", "Jan", 0);
      drawRow("Yr B Feb", FEB_B, x0, 150, cell, 17, 68, "Year B (+14°F)", "Feb", 1);
      drawColorKey(x0, 224, 340, 17, 68, "Shared scale across both years");
    }
  }

  function describe(cell) {
    if (cell) {
      out.textContent = `${cell.yearTag} — line "${cell.monthName} ${cell.day} ${cell.temp}"  ->  row ${cell.row}, col ${cell.col} (day - 1)   scale: ${cell.minT}°F to ${cell.maxT}°F`;
      return;
    }
    if (mode === "starter") {
      out.textContent = "Click any square to inspect its DayRecord. Jan 24 (17°F) is the coldest blue; Feb 6 (54°F) is the hottest red.";
    } else if (mode === "separate") {
      out.textContent = "Year B is 13–14°F warmer every day, yet the two grids look almost identical because each year uses its own scale.";
    } else {
      out.textContent = "With one shared scale (17°F to 68°F), the temperature difference between Year A and Year B shows up immediately.";
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    selected = null;
    root.querySelectorAll("[data-temp-mode]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.tempMode === mode));
    });
    render();
    describe();
  }

  function inspect(cell) {
    selected = cell;
    render();
    describe(cell);
  }

  canvas.addEventListener("focus", () => inspect(selected || cells[0]));
  canvas.addEventListener("keydown", event => {
    if (!event.key.startsWith("Arrow") || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const rows = [...new Set(cells.map(c => c.y))];
    const dy = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
    const dx = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
    const y = rows[rows.indexOf(selected.y) + dy];
    const row = cells.filter(c => c.y === y);
    if (row.length) inspect(row[Math.max(0, Math.min(selected.col + dx, row.length - 1))]);
  });

  canvas.addEventListener("click", event => {
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.left) * W / box.width;
    const y = (event.clientY - box.top) * H / box.height;
    const hit = cells.find(c => x >= c.x && x <= c.x + c.size && y >= c.y && y <= c.y + c.size);
    if (hit) inspect(hit);
  });

  root.querySelectorAll("[data-temp-mode]").forEach(btn => {
    btn.addEventListener("click", () => setMode(btn.dataset.tempMode));
  });

  root.querySelectorAll("[hidden][data-temp-controls]").forEach(el => { el.hidden = false; });
  setMode("starter");
})();
