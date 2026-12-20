import * as THREE from "./vendor/three.module.min.js";
import { initLeonardoEntrance } from "./leonardo-entrance.js";

const PANO_PREVIEW_URL = "assets/workshop-360.jpg";
const PANO_4K_URL = "assets/workshop-360-4k.jpg";
const PANO_8K_URL = "assets/workshop-360-8k.jpg";
const SPHERE_RADIUS = 500;
const MIN_FOV = 38;
const MAX_FOV = 92;
const DEFAULT_FOV = 76;
const LOOK_PITCH_LIMIT = 78;

const HOTSPOTS = [
  {
    id: "flight",
    title: "מכונת התעופה",
    kicker: "חלום הכנפיים",
    u: 0.5,
    v: 0.318,
    body: "מעל השולחן תלויה מכונה עם כנפי עטלף. לאונרדו ישב שעות והתבונן בציפורים: איך הכנף עולה, איך היא יורדת, ואיך האוויר מחזיק גוף באוויר. יותר מ־500 שנה לפני המטוס הראשון הוא כבר שרטט מכונות עם כנפיים מתנפנפות.",
    question: "אם ציפור מתרוממת בנפנוף כנפיים — מה לדעתכם חסר למכונה כדי לעוף באמת?",
  },
  {
    id: "notebooks",
    title: "המחברות הסודיות",
    kicker: "כתב ראי",
    u: 0.452,
    v: 0.652,
    body: "על שולחן העץ פרושים דפי סקיצות של מכונות, כנפיים ורעיונות. רבים ממחברותיו של לאונרדו נכתבו בכתב ראי — מימין לשמאל — כך שרק מי שמחזיק מראה יכול לקרוא אותם בקלות.",
    question: "למה לדעתכם ממציא ירצה להסתיר את מחשבותיו בכתב הפוך?",
  },
  {
    id: "pyramid",
    title: "דגם הפירמידה המרחפת",
    kicker: "נפילה איטית",
    u: 0.622,
    v: 0.486,
    body: "ליד החלון ניצב דגם קטן: חופה בהירה בצורת פירמידה, חוטים דקים, ובד קל. לאונרדו תהה אם אפשר להאט נפילה מגובה רב בלי מנוע ובלי כנפיים מתנפנפות.",
    question: "האם נייר, חוטים וצורה חכמה יכולים להאט נפילה מגבוה? מה לדעתכם חשוב יותר — המשקל, הצורה, או האוויר?",
  },
  {
    id: "easel",
    title: "כן הציור",
    kicker: "איש אשכולות",
    u: 0.862,
    v: 0.488,
    body: "על כן הציור ניצב דיוקן, ולצידו צבענים ומכחולים. לאונרדו לא הפריד בין ציור למחקר: אותה עין שבחנה אור וצל בחנה גם מכונות, מים ואת גוף האדם.",
    question: "איך ייתכן שאמן ומדען יהיו בדיוק אותו אדם — איש אשכולות?",
  },
  {
    id: "windows",
    title: "חלונות טוסקנה",
    kicker: "מבט אל הגבעות",
    u: 0.262,
    v: 0.402,
    body: "מהחלונות המקושתים נשקפים גבעות טוסקנה. לאונרדו עמד כאן, הביט בציפורים דואות מעל העמק, ושאל שאלות שאף אחד כמעט לא העז לשאול.",
    question: "כשהציפורים גולשות בלי מאמץ מעל הגבעות — למה רק הן יכולות לעוף?",
  },
  {
    id: "anatomy",
    title: "מודל האנטומיה",
    kicker: "סוד התנועה",
    u: 0.146,
    v: 0.458,
    body: "הדמות האנטומית על השולחן השמאלי מזכירה שלאונרדו חקר שרירים, גידים ומפרקים. כדי להבין תנועה — של יד, של רגל ושל כנף — הוא רצה לדעת איך הגוף עובד מבפנים.",
    question: "איך לדעתכם לימוד הגוף האנושי עזר ללאונרדו לחשוב על מעוף?",
  },
];

const canvas = document.getElementById("tour-canvas");
const hotspotLayer = document.getElementById("hotspot-layer");
const loader = document.getElementById("loader");
const introPill = document.getElementById("intro-pill");
const restoreIntro = document.getElementById("btn-restore-intro");
const hint = document.getElementById("hint");
const hdPill = document.getElementById("hd-pill");
const infoCard = document.getElementById("info-card");
const cardKicker = document.getElementById("card-kicker");
const cardTitle = document.getElementById("card-title");
const cardBody = document.getElementById("card-body");
const cardQuestion = document.getElementById("card-question");
const cardProgress = document.getElementById("card-progress");

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0x120c08, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(DEFAULT_FOV, 1, 0.1, 2000);
camera.position.set(0, 0, 0);

const geometry = new THREE.SphereGeometry(SPHERE_RADIUS, 128, 64);
geometry.scale(-1, 1, 1);

const state = {
  yaw: 0,
  pitch: 0,
  targetYaw: 0,
  targetPitch: 0,
  velYaw: 0,
  velPitch: 0,
  fov: DEFAULT_FOV,
  targetFov: DEFAULT_FOV,
  autoRotate: true,
  hotspotsVisible: true,
  dragging: false,
  pointerId: null,
  lastX: 0,
  lastY: 0,
  lastT: 0,
  moved: false,
  pinchDist: 0,
  pinchFov: DEFAULT_FOV,
  activeHotspot: -1,
  animatingLook: false,
  lookFromYaw: 0,
  lookFromPitch: 0,
  lookToYaw: 0,
  lookToPitch: 0,
  lookStart: 0,
  lookDuration: 780,
  keys: new Set(),
  hintTimer: 0,
};

const hotspotEls = [];
const hotspotWorld = [];
const clock = new THREE.Clock();
const tmpVec = new THREE.Vector3();
const camDir = new THREE.Vector3();

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function wrapYaw(yaw) {
  let y = yaw;
  while (y > 180) y -= 360;
  while (y < -180) y += 360;
  return y;
}

function shortestDelta(from, to) {
  return wrapYaw(to - from);
}

function uvToWorld(u, v, radius = SPHERE_RADIUS * 0.92) {
  const phi = u * Math.PI * 2;
  const theta = v * Math.PI;
  const x = -radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  // Sphere is mirrored on X so the panorama reads correctly from inside.
  return new THREE.Vector3(-x, y, z);
}

function worldToYawPitch(vec) {
  const n = vec.clone().normalize();
  const yaw = THREE.MathUtils.radToDeg(Math.atan2(n.x, -n.z));
  const pitch = THREE.MathUtils.radToDeg(Math.asin(clamp(n.y, -1, 1)));
  return { yaw, pitch };
}

function applyCamera() {
  const yaw = THREE.MathUtils.degToRad(state.yaw);
  const pitch = THREE.MathUtils.degToRad(state.pitch);
  const x = Math.sin(yaw) * Math.cos(pitch);
  const y = Math.sin(pitch);
  const z = -Math.cos(yaw) * Math.cos(pitch);
  camera.lookAt(x, y, z);
  camera.fov = state.fov;
  camera.updateProjectionMatrix();
}

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function stopAutoRotate() {
  if (!state.autoRotate) return;
  state.autoRotate = false;
  document.getElementById("btn-autorotate").classList.remove("is-active");
  document.getElementById("btn-autorotate").setAttribute("aria-pressed", "false");
}

function markInteraction() {
  stopAutoRotate();
  hideHintSoon();
}

function hideHintSoon() {
  window.clearTimeout(state.hintTimer);
  state.hintTimer = window.setTimeout(() => hint.classList.add("is-hidden"), 4200);
}

function setFov(next) {
  state.targetFov = clamp(next, MIN_FOV, MAX_FOV);
}

function lookAtHotspot(index, immediate = false) {
  const world = hotspotWorld[index];
  const { yaw, pitch } = worldToYawPitch(world);
  state.lookFromYaw = state.yaw;
  state.lookFromPitch = state.pitch;
  state.lookToYaw = yaw;
  state.lookToPitch = clamp(pitch, -LOOK_PITCH_LIMIT, LOOK_PITCH_LIMIT);
  state.lookStart = performance.now();
  state.animatingLook = !immediate;
  state.velYaw = 0;
  state.velPitch = 0;
  if (immediate) {
    state.yaw = state.lookToYaw;
    state.pitch = state.lookToPitch;
    state.targetYaw = state.yaw;
    state.targetPitch = state.pitch;
  }
}

function openHotspot(index) {
  const item = HOTSPOTS[index];
  state.activeHotspot = index;
  cardKicker.textContent = item.kicker;
  cardTitle.textContent = item.title;
  cardBody.textContent = item.body;
  cardQuestion.textContent = item.question;
  cardProgress.textContent = `${index + 1} / ${HOTSPOTS.length}`;
  infoCard.hidden = false;
  infoCard.classList.remove("hidden");
  hotspotEls.forEach((el, i) => el.classList.toggle("is-active", i === index));
  lookAtHotspot(index);
  markInteraction();
}

function closeCard() {
  state.activeHotspot = -1;
  infoCard.hidden = true;
  infoCard.classList.add("hidden");
  hotspotEls.forEach((el) => el.classList.remove("is-active"));
}

function stepHotspot(delta) {
  const next = (state.activeHotspot + delta + HOTSPOTS.length) % HOTSPOTS.length;
  openHotspot(next);
}

function createHotspots() {
  HOTSPOTS.forEach((item, index) => {
    const world = uvToWorld(item.u, item.v);
    hotspotWorld.push(world);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hotspot";
    btn.dataset.index = String(index);
    btn.setAttribute("aria-label", item.title);
    btn.innerHTML = `
      <span class="hotspot-ring" aria-hidden="true"></span>
      <span class="hotspot-core" aria-hidden="true"></span>
      <span class="hotspot-label">${item.title}</span>
    `;
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      openHotspot(index);
    });
    hotspotLayer.appendChild(btn);
    hotspotEls.push(btn);
  });
}

function updateHotspots() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.getWorldDirection(camDir);

  hotspotEls.forEach((el, index) => {
    if (!state.hotspotsVisible) {
      el.style.display = "none";
      return;
    }
    tmpVec.copy(hotspotWorld[index]);
    const facing = tmpVec.clone().normalize().dot(camDir);
    tmpVec.project(camera);
    const x = (tmpVec.x * 0.5 + 0.5) * w;
    const y = (-tmpVec.y * 0.5 + 0.5) * h;
    const onScreen = x > -20 && x < w + 20 && y > -20 && y < h + 20;
    const visible = facing > 0.18 && tmpVec.z < 1 && onScreen;
    if (!visible) {
      el.style.display = "none";
      return;
    }
    el.style.display = "block";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  });
}

function onPointerDown(event) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  canvas.setPointerCapture(event.pointerId);
  state.dragging = true;
  state.pointerId = event.pointerId;
  state.lastX = event.clientX;
  state.lastY = event.clientY;
  state.lastT = performance.now();
  state.moved = false;
  state.velYaw = 0;
  state.velPitch = 0;
  state.animatingLook = false;
  canvas.classList.add("is-dragging");
}

function onPointerMove(event) {
  if (!state.dragging || event.pointerId !== state.pointerId) return;
  const now = performance.now();
  const dx = event.clientX - state.lastX;
  const dy = event.clientY - state.lastY;
  const dt = Math.max(8, now - state.lastT) / 1000;
  if (Math.abs(dx) + Math.abs(dy) > 2) state.moved = true;

  const sens = 0.12 * (state.fov / DEFAULT_FOV);
  state.yaw = wrapYaw(state.yaw - dx * sens);
  state.pitch = clamp(state.pitch + dy * sens, -LOOK_PITCH_LIMIT, LOOK_PITCH_LIMIT);
  state.targetYaw = state.yaw;
  state.targetPitch = state.pitch;
  state.velYaw = (-dx * sens) / dt;
  state.velPitch = (dy * sens) / dt;
  state.lastX = event.clientX;
  state.lastY = event.clientY;
  state.lastT = now;
  if (state.moved) markInteraction();
}

function onPointerUp(event) {
  if (event.pointerId !== state.pointerId) return;
  state.dragging = false;
  state.pointerId = null;
  canvas.classList.remove("is-dragging");
  try {
    canvas.releasePointerCapture(event.pointerId);
  } catch (_) {
    /* already released */
  }
}

function onWheel(event) {
  event.preventDefault();
  setFov(state.targetFov + event.deltaY * 0.045);
  markInteraction();
}

function touchDistance(touches) {
  const a = touches[0];
  const b = touches[1];
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function onTouchStart(event) {
  if (event.touches.length === 2) {
    state.dragging = false;
    state.pinchDist = touchDistance(event.touches);
    state.pinchFov = state.targetFov;
    markInteraction();
  }
}

function onTouchMove(event) {
  if (event.touches.length === 2) {
    event.preventDefault();
    const dist = touchDistance(event.touches);
    if (state.pinchDist > 0) {
      const scale = state.pinchDist / dist;
      setFov(state.pinchFov * scale);
    }
  }
}

function onKeyDown(event) {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", "+", "=", "-", "_"].includes(key)) {
    event.preventDefault();
  }
  if (key === "escape") {
    closeCard();
    return;
  }
  if (key === "+" || key === "=") {
    setFov(state.targetFov - 6);
    markInteraction();
    return;
  }
  if (key === "-" || key === "_") {
    setFov(state.targetFov + 6);
    markInteraction();
    return;
  }
  state.keys.add(key);
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
    markInteraction();
    state.animatingLook = false;
  }
}

function onKeyUp(event) {
  state.keys.delete(event.key.toLowerCase());
}

function applyKeyboard(dt) {
  const speed = 58 * (state.fov / DEFAULT_FOV);
  let yaw = 0;
  let pitch = 0;
  if (state.keys.has("arrowleft") || state.keys.has("a")) yaw += speed;
  if (state.keys.has("arrowright") || state.keys.has("d")) yaw -= speed;
  if (state.keys.has("arrowup") || state.keys.has("w")) pitch += speed;
  if (state.keys.has("arrowdown") || state.keys.has("s")) pitch -= speed;
  if (!yaw && !pitch) return;
  state.yaw = wrapYaw(state.yaw + yaw * dt);
  state.pitch = clamp(state.pitch + pitch * dt, -LOOK_PITCH_LIMIT, LOOK_PITCH_LIMIT);
  state.targetYaw = state.yaw;
  state.targetPitch = state.pitch;
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function updateLookAnimation(now) {
  if (!state.animatingLook) return;
  const t = clamp((now - state.lookStart) / state.lookDuration, 0, 1);
  const e = easeInOut(t);
  state.yaw = wrapYaw(state.lookFromYaw + shortestDelta(state.lookFromYaw, state.lookToYaw) * e);
  state.pitch = state.lookFromPitch + (state.lookToPitch - state.lookFromPitch) * e;
  state.targetYaw = state.yaw;
  state.targetPitch = state.pitch;
  if (t >= 1) state.animatingLook = false;
}

function updateInertia(dt) {
  if (state.dragging || state.animatingLook) return;
  if (Math.abs(state.velYaw) < 0.4 && Math.abs(state.velPitch) < 0.4) {
    state.velYaw = 0;
    state.velPitch = 0;
    return;
  }
  state.yaw = wrapYaw(state.yaw + state.velYaw * dt);
  state.pitch = clamp(state.pitch + state.velPitch * dt, -LOOK_PITCH_LIMIT, LOOK_PITCH_LIMIT);
  const damp = Math.pow(0.045, dt);
  state.velYaw *= damp;
  state.velPitch *= damp;
}

function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now();

  applyKeyboard(dt);
  updateLookAnimation(now);
  updateInertia(dt);

  if (state.autoRotate && !state.dragging && !state.animatingLook) {
    state.yaw = wrapYaw(state.yaw + 3.2 * dt);
  }

  state.fov += (state.targetFov - state.fov) * (1 - Math.pow(0.0008, dt));

  applyCamera();
  updateHotspots();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

function bindUi() {
  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    setFov(state.targetFov - 8);
    markInteraction();
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    setFov(state.targetFov + 8);
    markInteraction();
  });
  document.getElementById("btn-autorotate").addEventListener("click", (event) => {
    state.autoRotate = !state.autoRotate;
    event.currentTarget.classList.toggle("is-active", state.autoRotate);
    event.currentTarget.setAttribute("aria-pressed", String(state.autoRotate));
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    closeCard();
    state.lookFromYaw = state.yaw;
    state.lookFromPitch = state.pitch;
    const home = worldToYawPitch(uvToWorld(0.5, 0.47));
    state.lookToYaw = home.yaw;
    state.lookToPitch = home.pitch;
    state.lookStart = performance.now();
    state.animatingLook = true;
    state.targetFov = DEFAULT_FOV;
    state.velYaw = 0;
    state.velPitch = 0;
    markInteraction();
  });
  document.getElementById("btn-hotspots").addEventListener("click", (event) => {
    state.hotspotsVisible = !state.hotspotsVisible;
    event.currentTarget.classList.toggle("is-active", state.hotspotsVisible);
    event.currentTarget.setAttribute("aria-pressed", String(state.hotspotsVisible));
    event.currentTarget.setAttribute(
      "aria-label",
      state.hotspotsVisible ? "הסתרת נקודות עניין" : "הצגת נקודות עניין"
    );
    if (!state.hotspotsVisible) closeCard();
  });
  document.getElementById("btn-fullscreen").addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {
      /* fullscreen may be blocked */
    }
  });
  document.getElementById("btn-dismiss-intro").addEventListener("click", () => {
    introPill.classList.add("is-collapsed");
    restoreIntro.classList.remove("hidden");
  });
  restoreIntro.addEventListener("click", () => {
    introPill.classList.remove("is-collapsed");
    restoreIntro.classList.add("hidden");
  });
  document.getElementById("btn-close-card").addEventListener("click", closeCard);
  document.getElementById("btn-prev-hotspot").addEventListener("click", () => stepHotspot(-1));
  document.getElementById("btn-next-hotspot").addEventListener("click", () => stepHotspot(1));
}

function configureTexture(texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  texture.needsUpdate = true;
  return texture;
}

function loadTexture(url) {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(url, resolve, undefined, reject);
  });
}

function connectionPrefersSaveData() {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!connection) return false;
  if (connection.saveData) return true;
  const type = String(connection.effectiveType || "");
  return type === "slow-2g" || type === "2g";
}

function isDesktopViewport() {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return !coarse && window.innerWidth >= 1024;
}

function chooseHdUrl() {
  const maxTextureSize = renderer.capabilities.maxTextureSize || 0;
  if (maxTextureSize >= 8192 && isDesktopViewport() && !connectionPrefersSaveData()) {
    return PANO_8K_URL;
  }
  return PANO_4K_URL;
}

function bindTextureDebug(texture, url) {
  const image = texture.image || {};
  canvas.dataset.textureUrl = url;
  canvas.dataset.textureWidth = String(image.width || 0);
  canvas.dataset.textureHeight = String(image.height || 0);
  canvas.dataset.maxTextureSize = String(renderer.capabilities.maxTextureSize || 0);
}

function showHdPill() {
  if (!hdPill) return;
  hdPill.hidden = false;
  hdPill.classList.remove("is-done");
}

function hideHdPill() {
  if (!hdPill) return;
  hdPill.classList.add("is-done");
  window.setTimeout(() => {
    if (hdPill.classList.contains("is-done")) hdPill.hidden = true;
  }, 480);
}

async function upgradeTexture(material, previewTexture) {
  showHdPill();
  const preferredUrl = chooseHdUrl();
  const fallbackUrl = preferredUrl === PANO_8K_URL ? PANO_4K_URL : null;
  let hdTexture = null;
  let loadedUrl = preferredUrl;

  try {
    hdTexture = await loadTexture(preferredUrl);
  } catch (error) {
    console.warn("HD panorama failed, trying fallback", preferredUrl, error);
    if (!fallbackUrl) throw error;
    loadedUrl = fallbackUrl;
    hdTexture = await loadTexture(fallbackUrl);
  }

  configureTexture(hdTexture);
  material.map = hdTexture;
  material.needsUpdate = true;
  bindTextureDebug(hdTexture, loadedUrl);
  previewTexture.dispose();
  hideHdPill();
}

function initHomeView() {
  const home = worldToYawPitch(uvToWorld(0.5, 0.47));
  state.yaw = home.yaw;
  state.pitch = home.pitch;
  state.targetYaw = home.yaw;
  state.targetPitch = home.pitch;
}

async function start() {
  resize();
  bindUi();
  createHotspots();
  initHomeView();
  applyCamera();
  const leonardoEntrance = initLeonardoEntrance();

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("touchstart", onTouchStart, { passive: true });
  canvas.addEventListener("touchmove", onTouchMove, { passive: false });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("resize", resize);

  const texture = configureTexture(await loadTexture(PANO_PREVIEW_URL));
  bindTextureDebug(texture, PANO_PREVIEW_URL);

  const material = new THREE.MeshBasicMaterial({ map: texture });
  scene.add(new THREE.Mesh(geometry, material));

  loader.classList.add("is-done");
  hideHintSoon();
  tick();
  leonardoEntrance.scheduleAutoEntrance();

  upgradeTexture(material, texture).catch((error) => {
    console.warn("Could not load HD panorama", error);
    hideHdPill();
  });
}

start().catch((error) => {
  console.error(error);
  loader.querySelector("p").textContent = "לא הצלחנו לטעון את תמונת הסדנה.";
});
