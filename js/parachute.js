import { playBonus, startWind, stopWind } from "./audio.js";

const JUMP_MS = 1500;
const DEPLOY_MS = 1500;
const GLIDE_MS = 10000;
const LAND_MS = 1400;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function createParachuteJump({ canvas, overlay, altitudeEl, hintEl, onBonus, onComplete }) {
  const ctx = canvas.getContext("2d");
  const keys = new Set();
  let raf = 0;
  let running = false;
  let startAt = 0;
  let steer = 0;
  let targetSteer = 0;
  let drag = null;
  let collected = new Set();
  let bonuses = [];
  let finished = false;
  let width = 0;
  let height = 0;
  let dpr = 1;

  const treasures = [
    { id: 1, x: -0.42, appear: 0.12, kind: "sketch" },
    { id: 2, x: 0.28, appear: 0.22, kind: "gear" },
    { id: 3, x: -0.12, appear: 0.34, kind: "sketch" },
    { id: 4, x: 0.46, appear: 0.46, kind: "gear" },
    { id: 5, x: -0.34, appear: 0.58, kind: "gear" },
    { id: 6, x: 0.16, appear: 0.7, kind: "sketch" },
    { id: 7, x: 0.38, appear: 0.8, kind: "gear" },
    { id: 8, x: -0.22, appear: 0.88, kind: "sketch" },
  ];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function phaseAt(elapsed) {
    if (elapsed < JUMP_MS) return { name: "window", t: elapsed / JUMP_MS };
    if (elapsed < JUMP_MS + DEPLOY_MS) return { name: "deploy", t: (elapsed - JUMP_MS) / DEPLOY_MS };
    if (elapsed < JUMP_MS + DEPLOY_MS + GLIDE_MS) {
      return { name: "glide", t: (elapsed - JUMP_MS - DEPLOY_MS) / GLIDE_MS };
    }
    return { name: "land", t: clamp((elapsed - JUMP_MS - DEPLOY_MS - GLIDE_MS) / LAND_MS, 0, 1) };
  }

  function drawSky(horizon, dusk = 0) {
    const g = ctx.createLinearGradient(0, 0, 0, height);
    g.addColorStop(0, dusk ? "#7eb7e8" : "#4aa3e0");
    g.addColorStop(0.45, "#9fd0f2");
    g.addColorStop(1, "#f3d7a1");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 236, 180, 0.55)";
    ctx.beginPath();
    ctx.arc(width * 0.82, height * 0.16, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 248, 220, 0.28)";
    ctx.beginPath();
    ctx.arc(width * 0.82, height * 0.16, 78, 0, Math.PI * 2);
    ctx.fill();
    void horizon;
  }

  function drawCloud(x, y, s, alpha = 0.86) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(-28, 4, 24, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(26, 5, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHills(offset, yBase, color, amp, freq) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width; x += 8) {
      const y = yBase + Math.sin((x + offset) * freq) * amp + Math.sin((x + offset) * freq * 2.3) * amp * 0.35;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  }

  function drawCypress(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#1f4a32";
    ctx.beginPath();
    ctx.moveTo(0, -54);
    ctx.quadraticCurveTo(12, -20, 7, 8);
    ctx.lineTo(-7, 8);
    ctx.quadraticCurveTo(-12, -20, 0, -54);
    ctx.fill();
    ctx.fillStyle = "#5a3a22";
    ctx.fillRect(-1.5, 6, 3, 10);
    ctx.restore();
  }

  function drawVillage(offset, ground) {
    const houses = [
      [-220, 28, 34],
      [-170, 22, 26],
      [-120, 32, 38],
      [80, 26, 30],
      [130, 34, 40],
      [190, 24, 28],
    ];
    houses.forEach(([hx, hw, hh], i) => {
      const x = ((hx + offset * 0.35) % (width + 280)) - 80;
      const y = ground - hh;
      ctx.fillStyle = i % 2 ? "#c46a45" : "#b85a3a";
      ctx.fillRect(x, y, hw, hh);
      ctx.fillStyle = "#8c3b28";
      ctx.beginPath();
      ctx.moveTo(x - 3, y);
      ctx.lineTo(x + hw / 2, y - 14);
      ctx.lineTo(x + hw + 3, y);
      ctx.fill();
      ctx.fillStyle = "#f0d7a0";
      ctx.fillRect(x + hw * 0.35, y + hh * 0.4, 7, 9);
    });
  }

  function drawDuomo(x, ground, scale) {
    ctx.save();
    ctx.translate(x, ground);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#efe2c6";
    ctx.fillRect(-54, -38, 108, 38);
    ctx.fillStyle = "#d7c4a0";
    ctx.fillRect(-18, -78, 36, 42);
    ctx.fillStyle = "#c24b32";
    ctx.beginPath();
    ctx.moveTo(-34, -78);
    ctx.quadraticCurveTo(-30, -128, 0, -142);
    ctx.quadraticCurveTo(30, -128, 34, -78);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 236, 200, 0.55)";
    ctx.lineWidth = 1.4;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * 10, -80);
      ctx.quadraticCurveTo(i * 8, -118, 0, -140);
      ctx.stroke();
    }
    ctx.fillStyle = "#f4ead4";
    ctx.fillRect(-5, -158, 10, 18);
    ctx.fillStyle = "#e8b85c";
    ctx.beginPath();
    ctx.arc(0, -162, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c9b48a";
    ctx.fillRect(42, -92, 12, 92);
    ctx.restore();
  }

  function drawRiver(offset, y) {
    ctx.fillStyle = "rgba(86, 148, 176, 0.85)";
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= width; x += 10) {
      ctx.lineTo(x, y + Math.sin((x + offset) * 0.02) * 8);
    }
    ctx.lineTo(width, y + 28);
    ctx.lineTo(0, y + 28);
    ctx.closePath();
    ctx.fill();
  }

  function drawBird(x, y, flap) {
    ctx.strokeStyle = "rgba(40, 30, 20, 0.7)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - 8, y + flap);
    ctx.quadraticCurveTo(x, y - 3, x + 8, y + flap);
    ctx.stroke();
  }

  function drawLandscape(progress, camX) {
    const horizon = lerp(height * 0.42, height * 0.62, progress);
    drawSky(horizon);
    const cloudShift = progress * 180 + camX * 20;
    drawCloud(width * 0.18 - cloudShift * 0.2, height * 0.16, 1.1);
    drawCloud(width * 0.55 - cloudShift * 0.12, height * 0.22, 0.8, 0.75);
    drawCloud(width * 0.86 - cloudShift * 0.18, height * 0.12, 1.3, 0.8);
    drawHills(camX * 18, horizon - 28, "#9bbb6d", 34, 0.007);
    drawHills(camX * 34, horizon + 8, "#6f9a4e", 30, 0.01);
    drawRiver(camX * 50, horizon + 38);
    drawVillage(camX * 70, horizon + 86);
    drawDuomo(width * 0.58 + camX * 16, horizon + 92, lerp(0.95, 1.7, progress));
    for (let i = 0; i < 9; i += 1) {
      const x = ((i * 150 + camX * 90) % (width + 80)) - 20;
      drawCypress(x, horizon + 108 + (i % 3) * 10, 1.05 + (i % 3) * 0.16);
    }
    drawHills(camX * 80, lerp(horizon + 150, height * 0.9, progress), "#c9a45a", 16, 0.012);
    const birdT = performance.now() / 180;
    drawBird(width * 0.3 + Math.sin(birdT) * 20, height * 0.28, Math.sin(birdT * 2) * 3);
    drawBird(width * 0.48 + Math.cos(birdT * 0.8) * 16, height * 0.24, Math.cos(birdT * 2) * 3);
  }

  function drawParachute(open, sway) {
    const apexX = width / 2 + sway * 18;
    const apexY = lerp(height * 0.02, height * 0.08, open);
    const span = lerp(40, Math.min(width * 0.42, 280), open);
    const drop = lerp(20, 150, open);
    ctx.save();
    ctx.translate(apexX, apexY);
    ctx.rotate(sway * 0.08);

    ctx.fillStyle = "#f3e2b8";
    ctx.strokeStyle = "#8a6230";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-span, drop);
    ctx.lineTo(span, drop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(232, 184, 92, 0.28)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-span * 0.18, drop);
    ctx.lineTo(span * 0.18, drop);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#6b4a24";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-span, drop);
    ctx.lineTo(span, drop);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, drop);
    ctx.stroke();

    ctx.strokeStyle = "rgba(90, 60, 30, 0.85)";
    ctx.lineWidth = 1.6;
    const harnessY = drop + 118;
    [-span * 0.92, -span * 0.35, span * 0.35, span * 0.92].forEach((rx) => {
      ctx.beginPath();
      ctx.moveTo(rx, drop);
      ctx.quadraticCurveTo(rx * 0.4 + sway * 10, drop + 70, sway * 8, harnessY);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawWindowScene(t) {
    const zoom = lerp(1, 1.28, easeInOut(t));
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-width / 2, -height / 2);

    ctx.fillStyle = "#6d5844";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#5a4636";
    for (let y = 0; y < height; y += 28) {
      ctx.fillRect(0, y, width, 2);
    }

    const ww = Math.min(width * 0.46, 420);
    const wh = Math.min(height * 0.62, 520);
    const x = (width - ww) / 2;
    const y = height * 0.16;
    ctx.fillStyle = "#cbb892";
    ctx.beginPath();
    ctx.moveTo(x - 18, y + wh);
    ctx.lineTo(x - 18, y + ww * 0.42);
    ctx.quadraticCurveTo(width / 2, y - 36, x + ww + 18, y + ww * 0.42);
    ctx.lineTo(x + ww + 18, y + wh);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y + wh);
    ctx.lineTo(x, y + ww * 0.42);
    ctx.quadraticCurveTo(width / 2, y - 8, x + ww, y + ww * 0.42);
    ctx.lineTo(x + ww, y + wh);
    ctx.closePath();
    ctx.clip();
    const sky = ctx.createLinearGradient(0, y, 0, y + wh);
    sky.addColorStop(0, "#7ec4f0");
    sky.addColorStop(1, "#f0d7a0");
    ctx.fillStyle = sky;
    ctx.fillRect(x, y - 20, ww, wh + 20);
    ctx.fillStyle = "#8fb56a";
    ctx.beginPath();
    ctx.moveTo(x, y + wh * 0.72);
    ctx.quadraticCurveTo(x + ww * 0.4, y + wh * 0.58, x + ww, y + wh * 0.7);
    ctx.lineTo(x + ww, y + wh);
    ctx.lineTo(x, y + wh);
    ctx.fill();
    ctx.restore();

    const open = easeInOut(clamp((t - 0.12) / 0.78, 0, 1));
    const shutterW = ww / 2;
    ctx.fillStyle = "#6a4324";
    ctx.save();
    ctx.translate(x, y + ww * 0.42);
    ctx.transform(1 - open * 0.92, 0, open * 0.18, 1, 0, 0);
    ctx.fillRect(0, 0, shutterW - 2, wh - ww * 0.42);
    ctx.restore();
    ctx.save();
    ctx.translate(x + ww, y + ww * 0.42);
    ctx.transform(1 - open * 0.92, 0, -open * 0.18, 1, 0, 0);
    ctx.fillRect(-shutterW + 2, 0, shutterW - 2, wh - ww * 0.42);
    ctx.restore();

    ctx.restore();

    ctx.fillStyle = `rgba(255, 236, 190, ${0.08 + t * 0.22})`;
    ctx.fillRect(0, 0, width, height);
  }

  function drawTreasure(item, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#f0c14d";
    ctx.strokeStyle = "#8a5a12";
    ctx.lineWidth = 2;
    if (item.kind === "gear") {
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        const r = i % 2 === 0 ? 16 : 10;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#1a1008";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(-0.2);
      ctx.fillRect(-14, -18, 28, 36);
      ctx.strokeRect(-14, -18, 28, 36);
      ctx.strokeStyle = "#8a5a12";
      ctx.beginPath();
      ctx.moveTo(-8, -8);
      ctx.lineTo(8, -8);
      ctx.moveTo(-8, 0);
      ctx.lineTo(6, 0);
      ctx.moveTo(-8, 8);
      ctx.lineTo(4, 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMeadow() {
    drawSky(height * 0.55, 1);
    drawHills(0, height * 0.58, "#7eaa58", 22, 0.01);
    ctx.fillStyle = "#d7c27a";
    ctx.fillRect(0, height * 0.72, width, height * 0.28);
    ctx.fillStyle = "#c9b56a";
    ctx.beginPath();
    ctx.ellipse(width / 2, height * 0.78, 90, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    drawParachute(1, 0.05);
  }

  function updateSteer(dt) {
    if (keys.has("arrowleft") || keys.has("a")) targetSteer -= 1.8 * dt;
    if (keys.has("arrowright") || keys.has("d")) targetSteer += 1.8 * dt;
    targetSteer = clamp(targetSteer, -1, 1);
    steer += (targetSteer - steer) * (1 - Math.pow(0.0008, dt));
    targetSteer *= Math.pow(0.18, dt);
  }

  function maybeCollect(progress) {
    treasures.forEach((item) => {
      if (collected.has(item.id) || progress < item.appear) return;
      const local = (progress - item.appear) / 0.16;
      if (local > 1) return;
      const x = width / 2 + (item.x - steer * 0.55) * width * 0.42;
      const y = lerp(height * 0.78, height * 0.34, local);
      if (Math.abs(x - width / 2) < 54 && y > height * 0.42 && y < height * 0.7) {
        collected.add(item.id);
        bonuses.push({ x, y, life: 1 });
        onBonus(25);
        playBonus();
      }
    });
  }

  function drawGlide(progress) {
    drawLandscape(progress, steer);
    treasures.forEach((item) => {
      if (collected.has(item.id) || progress < item.appear) return;
      const local = (progress - item.appear) / 0.16;
      if (local < 0 || local > 1) return;
      const x = width / 2 + (item.x - steer * 0.55) * width * 0.42;
      const y = lerp(height * 0.78, height * 0.34, local);
      drawTreasure(item, x, y);
    });
    bonuses = bonuses.filter((b) => b.life > 0);
    bonuses.forEach((b) => {
      ctx.fillStyle = `rgba(255, 228, 140, ${b.life})`;
      ctx.font = "700 22px Rubik, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("+25", b.x, b.y - (1 - b.life) * 30);
      b.life -= 0.02;
    });
    const sway = Math.sin(performance.now() / 420) * 0.7 + steer * 0.5;
    drawParachute(1, sway);
    ctx.fillStyle = "rgba(90, 58, 28, 0.55)";
    ctx.fillRect(width * 0.46, height * 0.9, 8, height * 0.1);
    ctx.fillRect(width * 0.53, height * 0.9, 8, height * 0.1);
  }

  function frame(now) {
    if (!running) return;
    const elapsed = now - startAt;
    const dt = 1 / 60;
    const phase = phaseAt(elapsed);
    ctx.clearRect(0, 0, width, height);

    if (phase.name === "window") {
      drawWindowScene(phase.t);
      altitudeEl.textContent = "גובה: 250 מ׳";
      hintEl.textContent = "התריסים נפתחים אל אור טוסקנה…";
    } else if (phase.name === "deploy") {
      const drop = easeInOut(phase.t);
      drawLandscape(drop * 0.08, 0);
      ctx.fillStyle = `rgba(20, 12, 8, ${0.28 * (1 - drop)})`;
      ctx.fillRect(0, 0, width, height);
      drawParachute(drop, Math.sin(now / 200) * drop);
      altitudeEl.textContent = `גובה: ${Math.round(lerp(250, 236, drop))} מ׳`;
      hintEl.textContent = "המצנח הפירמידלי נפתח!";
    } else if (phase.name === "glide") {
      updateSteer(dt);
      maybeCollect(phase.t);
      drawGlide(phase.t);
      const alt = Math.round(lerp(236, 8, phase.t));
      altitudeEl.textContent = `גובה: ${alt} מ׳`;
      hintEl.textContent = "גררו או השתמשו בחצים כדי לאסוף סקיצות וגלגלי שיניים";
    } else {
      drawMeadow();
      altitudeEl.textContent = "גובה: 0 מ׳";
      hintEl.textContent = "נחיתה רכה באחו שטוף שמש";
      if (phase.t >= 1 && !finished) {
        finished = true;
        running = false;
        stopWind();
        onComplete();
        return;
      }
    }

    raf = requestAnimationFrame(frame);
  }

  function onKeyDown(event) {
    if (!running) return;
    const key = event.key.toLowerCase();
    if (["arrowleft", "arrowright", "a", "d"].includes(key)) {
      event.preventDefault();
      keys.add(key);
    }
  }

  function onKeyUp(event) {
    keys.delete(event.key.toLowerCase());
  }

  function onPointerDown(event) {
    if (!running) return;
    drag = { x: event.clientX, steer: targetSteer };
    canvas.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (!running || !drag) return;
    const dx = event.clientX - drag.x;
    targetSteer = clamp(drag.steer + dx / (width * 0.28), -1, 1);
  }

  function onPointerUp() {
    drag = null;
  }

  function start() {
    resize();
    overlay.hidden = false;
    overlay.classList.remove("hidden");
    running = true;
    finished = false;
    collected = new Set();
    bonuses = [];
    steer = 0;
    targetSteer = 0;
    startAt = performance.now();
    startWind();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    finished = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    stopWind();
    overlay.hidden = true;
    overlay.classList.add("hidden");
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("resize", () => {
    if (running) resize();
  });

  return { start, stop, isRunning: () => running };
}
