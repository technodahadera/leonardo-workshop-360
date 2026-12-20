import * as THREE from "./vendor/three.module.min.js";
import { initLeonardoEntrance } from "./leonardo-entrance.js";
import { playChime, playError, playHint, playSparkle, playUnlockChord, unlockAudio } from "./audio.js";
import { createParachuteFinale } from "./parachute.js";
import {
  HINT_COST as QUIZ_HINT_COST,
  MAX_SCORE,
  MIN_SCORE_TO_UNLOCK,
  POINTS_WRONG,
  TOTAL_QUESTIONS,
  BONUS_CLUES,
  BONUS_RIDDLE_POINTS,
  BONUS_SCROLL_POINTS,
  WINDOW_HOTSPOT,
  allBonusCluesCollected,
  allQuestionsSolved,
  answerBonusRiddle,
  answerFallbackBonus,
  bonusDiscoveryMessage,
  collectBonusClue,
  collectedBonusCount,
  currentFallbackQuestion,
  isBonusCollected,
  needsFallbackBonus,
  answerQuestion,
  consumeUnlockAnnouncement,
  deductScore,
  firstUnsolvedQuestionIndex,
  getScore,
  getStationState,
  isStationSolved,
  isWindowUnlocked,
  needsScoreRecovery,
  pointsNeededToUnlock,
  recoverMissedQuestions,
  renderQuizCard,
  renderRecoveryCard,
  renderWindowCard,
  resetQuiz,
  restoreSavedProgress,
  setCurrentQuestionIndex,
  setInquiryNote,
  setStationTab,
  solvedCount,
  solvedQuestionCount,
  titleForScore,
  formatInquiryNotesForCopy,
  getInquiryNotes,
  hasInquiryNotes,
  INQUIRY_STATION_IDS,
} from "./quiz.js";

const PANO_PREVIEW_URL = "assets/workshop-360.jpg";
const PANO_4K_URL = "assets/workshop-360-4k.jpg";
const PANO_8K_URL = "assets/workshop-360-8k.jpg";
const SPHERE_RADIUS = 500;
const MIN_FOV = 38;
const MAX_FOV = 92;
const DEFAULT_FOV = 76;
const LOOK_PITCH_LIMIT = 78;
const HINT_COST = QUIZ_HINT_COST;
const HINT_FOV = 58;
const HINT_BEACON_MS = 4500;
const WINDOW_ZOOM_MS = 350;
const WINDOW_ZOOM_FOV = 52;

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
const quizPanel = document.getElementById("quiz-panel");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizExplain = document.getElementById("quiz-explain");
const windowPanel = document.getElementById("window-panel");
const btnLaunch = document.getElementById("btn-launch-jump");
const stationTools = document.getElementById("station-tools");
const tabEnrichment = document.getElementById("tab-enrichment");
const tabQuestions = document.getElementById("tab-questions");
const tabInquiry = document.getElementById("tab-inquiry");
const inquiryPanel = document.getElementById("inquiry-panel");
const inquiryTitle = document.querySelector("#inquiry-panel .inquiry-title");
const inquiryPrompts = document.getElementById("inquiry-prompts");
const inquiryNotebook = document.getElementById("inquiry-notebook");
const questionProgressRow = document.getElementById("question-progress-row");
const welcomeOverlay = document.getElementById("welcome-overlay");
const enterWorkshopBtn = document.getElementById("btn-enter-workshop");
const enrichmentPanel = document.getElementById("enrichment-panel");
const enrichmentTitle = document.getElementById("enrichment-title");
const enrichmentIntro = document.getElementById("enrichment-intro");
const enrichmentList = document.getElementById("enrichment-list");
const questionProgress = document.getElementById("question-progress");
const questionDots = document.getElementById("question-dots");
const btnOpenEnrichment = document.getElementById("btn-open-enrichment");
const btnReadyQuestions = document.getElementById("btn-ready-questions");
const btnNextQuestion = document.getElementById("btn-next-question");
const recoveryPanel = document.getElementById("recovery-panel");
const bonusPanel = document.getElementById("bonus-panel");
const bonusNote = document.getElementById("bonus-note");
const bonusFact = document.getElementById("bonus-fact");
const bonusOptions = document.getElementById("bonus-options");
const bonusFeedback = document.getElementById("bonus-feedback");
const bonusExplain = document.getElementById("bonus-explain");
const fallbackBonusBtn = document.getElementById("btn-fallback-bonus");
const recoveryCopy = document.getElementById("recovery-copy");
const recoveryModal = document.getElementById("recovery-modal");
const newGameModal = document.getElementById("new-game-modal");
const newGameBtn = document.getElementById("btn-new-game");
const confirmNewGameBtn = document.getElementById("btn-confirm-new-game");
const cancelNewGameBtn = document.getElementById("btn-cancel-new-game");
const victoryQuestions = document.getElementById("victory-questions");
const scoreValue = document.getElementById("score-value");
const scoreFill = document.getElementById("score-progress-fill");
const scoreLabel = document.getElementById("score-progress-label");
const scorePop = document.getElementById("score-pop");
const hintBtn = document.getElementById("btn-hint");
const hintToast = document.getElementById("hint-toast");
const unlockBanner = document.getElementById("unlock-banner");
const jumpOverlay = document.getElementById("jump-overlay");
const jumpVideo = document.getElementById("jump-video");
const jumpMuteBtn = document.getElementById("btn-jump-mute");
const jumpSkipBtn = document.getElementById("btn-jump-skip");
const jumpCaption = document.getElementById("jump-caption");
const victoryModal = document.getElementById("victory-modal");
const victoryScore = document.getElementById("victory-score");
const victoryRank = document.getElementById("victory-rank");
const victoryNotes = document.getElementById("victory-notes");
const victoryNotesList = document.getElementById("victory-notes-list");
const copyNotesBtn = document.getElementById("btn-copy-notes");
const victoryNotesCopied = document.getElementById("victory-notes-copied");
const cardEls = {
  cardKicker,
  cardTitle,
  cardBody,
  cardQuestion,
  quizPanel,
  quizOptions,
  quizFeedback,
  quizExplain,
  windowPanel,
  btnLaunch,
  stationTools,
  tabEnrichment,
  tabQuestions,
  tabInquiry,
  inquiryPanel,
  inquiryTitle,
  inquiryPrompts,
  inquiryNotebook,
  questionProgressRow,
  enrichmentPanel,
  enrichmentTitle,
  enrichmentIntro,
  enrichmentList,
  questionProgress,
  questionDots,
  btnNextQuestion,
  btnOpenEnrichment,
  recoveryPanel,
  bonusPanel,
};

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
  activeWindow: false,
  activeBonusId: null,
  activeFallback: false,
  jumpActive: false,
  jumpStarting: false,
  hintBeaconIndex: -1,
  hintBeaconTimer: 0,
  hintToastTimer: 0,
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
const bonusEls = [];
const bonusWorld = [];
let windowEl = null;
let windowWorld = null;
let parachuteFinale = null;
const clock = new THREE.Clock();
let leonardoEntranceApi = null;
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

function lookAtWorld(world, immediate = false) {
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

function lookAtHotspot(index, immediate = false) {
  lookAtWorld(hotspotWorld[index], immediate);
}

function lookAtWindow(immediate = false) {
  if (windowWorld) lookAtWorld(windowWorld, immediate);
}

function updateHintButton() {
  if (!hintBtn) return;
  const done = solvedCount() >= 6;
  hintBtn.hidden = done;
  hintBtn.disabled = done;
  hintBtn.setAttribute("aria-hidden", String(done));
}

function updateHud(popPoints = 0) {
  const score = getScore();
  const questions = solvedQuestionCount();
  const unlocked = isWindowUnlocked();
  scoreValue.textContent = `ניקוד: ${score} / ${MIN_SCORE_TO_UNLOCK}`;
  scoreFill.style.width = `${Math.min(100, (score / MIN_SCORE_TO_UNLOCK) * 100)}%`;
  scoreFill.classList.toggle("is-unlocked", unlocked);
  scoreLabel.textContent = `${questions}/${TOTAL_QUESTIONS} שאלות`;
  updateHintButton();
  if (popPoints) {
    scorePop.hidden = false;
    scorePop.textContent = popPoints > 0 ? `+${popPoints}` : `${popPoints} נקודות`;
    scorePop.classList.toggle("is-penalty", popPoints < 0);
    scorePop.style.animation = "none";
    scorePop.offsetHeight;
    scorePop.style.animation = "";
    window.setTimeout(() => {
      scorePop.hidden = true;
    }, 900);
  }
}

function nextUnsolvedHotspotIndex() {
  return HOTSPOTS.findIndex((item) => !isStationSolved(item.id));
}

function clearHintBeacon() {
  window.clearTimeout(state.hintBeaconTimer);
  state.hintBeaconTimer = 0;
  if (state.hintBeaconIndex >= 0 && hotspotEls[state.hintBeaconIndex]) {
    hotspotEls[state.hintBeaconIndex].classList.remove("is-hinted");
  }
  state.hintBeaconIndex = -1;
}

function showHintToast(message) {
  if (!hintToast) return;
  hintToast.hidden = false;
  hintToast.textContent = message;
  hintToast.classList.remove("is-leaving");
  window.clearTimeout(state.hintToastTimer);
  state.hintToastTimer = window.setTimeout(() => {
    hintToast.classList.add("is-leaving");
    window.setTimeout(() => {
      if (hintToast.classList.contains("is-leaving")) hintToast.hidden = true;
    }, 280);
  }, 3200);
}

function highlightHintHotspot(index) {
  clearHintBeacon();
  const el = hotspotEls[index];
  if (!el) return;
  state.hintBeaconIndex = index;
  el.classList.add("is-hinted");
  state.hintBeaconTimer = window.setTimeout(() => {
    el.classList.remove("is-hinted");
    if (state.hintBeaconIndex === index) state.hintBeaconIndex = -1;
  }, HINT_BEACON_MS);
}

async function usePaidHint() {
  if (state.jumpActive || state.jumpStarting) return;
  const index = nextUnsolvedHotspotIndex();
  if (index < 0) {
    updateHintButton();
    return;
  }

  await unlockAudio();
  deductScore(HINT_COST);
  updateHud(-HINT_COST);
  playHint();

  if (!state.hotspotsVisible) {
    state.hotspotsVisible = true;
    const hotspotsBtn = document.getElementById("btn-hotspots");
    hotspotsBtn.classList.add("is-active");
    hotspotsBtn.setAttribute("aria-pressed", "true");
    hotspotsBtn.setAttribute("aria-label", "הסתרת נקודות עניין");
  }

  closeCard();
  stopAutoRotate();
  const { yaw, pitch } = worldToYawPitch(hotspotWorld[index]);
  state.targetYaw = yaw;
  state.targetPitch = clamp(pitch, -LOOK_PITCH_LIMIT, LOOK_PITCH_LIMIT);
  state.targetFov = HINT_FOV;
  lookAtHotspot(index);
  highlightHintHotspot(index);
  showHintToast(`רמז (-25 נק׳): הנה מיקום התחנה — ${HOTSPOTS[index].title}`);
  markInteraction();
}

function refreshHotspotVisuals() {
  hotspotEls.forEach((el, index) => {
    const solved = isStationSolved(HOTSPOTS[index].id);
    el.classList.toggle("is-solved", solved);
    if (solved) el.classList.remove("is-hinted");
    el.setAttribute("aria-label", solved ? `${HOTSPOTS[index].title} — הושלם` : HOTSPOTS[index].title);
  });
  updateHintButton();
  refreshBonusVisuals();
  if (!windowEl) return;
  const unlocked = isWindowUnlocked();
  windowEl.classList.toggle("is-unlocked", unlocked);
  windowEl.querySelector(".hotspot-label").textContent = unlocked ? "פתיחת החלון וקפיצה!" : "החלון נעול";
  windowEl.setAttribute("aria-label", unlocked ? "פתיחת החלון וקפיצה!" : "החלון נעול");
}

function showUnlockBanner() {
  unlockBanner.hidden = false;
  unlockBanner.classList.remove("hidden");
  playUnlockChord();
}

function hideUnlockBanner() {
  unlockBanner.hidden = true;
  unlockBanner.classList.add("hidden");
}

const INQUIRY_NOTE_TITLES = {
  pyramid: "המצנח",
  flight: "מכונת התעופה",
  anatomy: "האנטומיה",
};

function renderVictoryNotes() {
  if (!victoryNotes || !victoryNotesList) return;
  const notes = getInquiryNotes();
  const hasNotes = hasInquiryNotes();
  victoryNotes.hidden = !hasNotes;
  victoryNotesList.innerHTML = "";
  if (victoryNotesCopied) victoryNotesCopied.hidden = true;
  if (!hasNotes) return;
  INQUIRY_STATION_IDS.forEach((id) => {
    const text = String(notes[id] || "").trim();
    if (!text) return;
    const article = document.createElement("article");
    article.className = "victory-note-card";
    const heading = document.createElement("h4");
    heading.textContent = INQUIRY_NOTE_TITLES[id] || id;
    const body = document.createElement("p");
    body.textContent = text;
    article.append(heading, body);
    victoryNotesList.appendChild(article);
  });
}

function showVictory() {
  victoryScore.textContent = `ניקוד כולל: ${getScore()} / ${MAX_SCORE}`;
  if (victoryQuestions) {
    victoryQuestions.textContent = `שאלות שנפתרו: ${solvedQuestionCount()}/${TOTAL_QUESTIONS}`;
  }
  victoryRank.textContent = titleForScore(getScore());
  renderVictoryNotes();
  victoryModal.hidden = false;
  victoryModal.classList.remove("hidden");
  document.body.classList.add("is-victory-open");
  victoryModal.querySelector(".victory-card")?.scrollTo(0, 0);
}

function hideVictory() {
  victoryModal.hidden = true;
  victoryModal.classList.add("hidden");
  document.body.classList.remove("is-victory-open");
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function startJump() {
  if (state.jumpStarting || state.jumpActive) return;
  closeCard();
  hideUnlockBanner();
  hideVictory();
  clearHintBeacon();
  state.jumpStarting = true;
  stopAutoRotate();
  lookAtWindow();
  state.targetFov = WINDOW_ZOOM_FOV;
  await wait(WINDOW_ZOOM_MS);
  state.jumpActive = true;
  state.jumpStarting = false;
  await parachuteFinale.start();
}

function endJumpToWorkshop() {
  parachuteFinale.stop();
  hideVictory();
  state.jumpActive = false;
  state.jumpStarting = false;
  state.targetFov = DEFAULT_FOV;
}

async function replayJump() {
  hideVictory();
  state.jumpActive = true;
  state.jumpStarting = false;
  await parachuteFinale.replay();
}

function isNewGameModalOpen() {
  return Boolean(newGameModal && !newGameModal.hidden);
}

function hideNewGameModal() {
  if (!newGameModal) return;
  newGameModal.hidden = true;
  newGameModal.classList.add("hidden");
}

function showNewGameModal() {
  if (!newGameModal) return;
  closeCard();
  hideUnlockBanner();
  hideRecoveryModal();
  newGameModal.hidden = false;
  newGameModal.classList.remove("hidden");
  cancelNewGameBtn?.focus();
}

function replayGame({ announce = false } = {}) {
  parachuteFinale.stop();
  hideVictory();
  hideUnlockBanner();
  hideRecoveryModal();
  hideNewGameModal();
  resetQuiz();
  if (inquiryNotebook) {
    inquiryNotebook.value = "";
    inquiryNotebook.dataset.stationId = "";
  }
  updateHud();
  refreshHotspotVisuals();
  refreshBonusVisuals();
  state.jumpActive = false;
  state.jumpStarting = false;
  state.targetFov = DEFAULT_FOV;
  closeCard();
  clearHintBeacon();
  if (announce) showHintToast("המשחק אופס בהצלחה");
}

function openHotspot(index) {
  const item = HOTSPOTS[index];
  state.activeHotspot = index;
  state.activeWindow = false;
  hideRecoveryModal();
  renderQuizCard(item, cardEls);
  cardProgress.textContent = `${index + 1} / ${HOTSPOTS.length}`;
  document.getElementById("btn-prev-hotspot").hidden = false;
  document.getElementById("btn-next-hotspot").hidden = false;
  cardProgress.hidden = false;
  infoCard.hidden = false;
  infoCard.classList.remove("hidden");
  infoCard.scrollTop = 0;
  hotspotEls.forEach((el, i) => el.classList.toggle("is-active", i === index));
  if (windowEl) windowEl.classList.remove("is-active");
  lookAtHotspot(index);
  markInteraction();
}

function refreshActiveStationCard() {
  if (state.activeHotspot < 0) return;
  renderQuizCard(HOTSPOTS[state.activeHotspot], cardEls);
  infoCard.scrollTop = 0;
}

function showRecoveryModal() {
  if (!recoveryModal) return;
  recoveryModal.hidden = false;
  recoveryModal.classList.remove("hidden");
}

function hideRecoveryModal() {
  if (!recoveryModal) return;
  recoveryModal.hidden = true;
  recoveryModal.classList.add("hidden");
}

function updateFallbackButton() {
  if (!fallbackBonusBtn) return;
  const show = needsFallbackBonus();
  fallbackBonusBtn.hidden = !show;
}

function maybeShowRecovery() {
  if (needsScoreRecovery()) {
    const needed = pointsNeededToUnlock();
    if (recoveryCopy) recoveryCopy.textContent = bonusDiscoveryMessage(needed);
    showHintToast(bonusDiscoveryMessage(needed));
    updateFallbackButton();
    showRecoveryModal();
    return true;
  }
  hideRecoveryModal();
  updateFallbackButton();
  return false;
}

function hideStationChrome() {
  if (stationTools) stationTools.hidden = true;
  if (enrichmentPanel) enrichmentPanel.hidden = true;
  if (inquiryPanel) inquiryPanel.hidden = true;
  if (tabInquiry) tabInquiry.hidden = true;
  if (quizPanel) quizPanel.hidden = true;
  if (windowPanel) windowPanel.hidden = true;
  if (recoveryPanel) recoveryPanel.hidden = true;
}

function isWelcomeOpen() {
  return Boolean(welcomeOverlay && !welcomeOverlay.hidden && !welcomeOverlay.classList.contains("hidden"));
}

function hideWelcomeOverlay() {
  if (!welcomeOverlay) return;
  welcomeOverlay.hidden = true;
  welcomeOverlay.classList.add("hidden");
  document.body.classList.remove("is-welcome-open");
}

function showWelcomeOverlay() {
  if (!welcomeOverlay) return;
  welcomeOverlay.hidden = false;
  welcomeOverlay.classList.remove("hidden");
  document.body.classList.add("is-welcome-open");
}

function isTypingTarget(target) {
  if (!target || !(target instanceof Element)) return false;
  const tag = target.tagName;
  return tag === "TEXTAREA" || tag === "INPUT" || target.isContentEditable;
}

function renderBonusClueCard(clue) {
  hideStationChrome();
  if (bonusPanel) bonusPanel.hidden = false;
  cardKicker.textContent = clue.kind === "scroll" ? "מגילה חבויה" : "חידת בונוס";
  cardTitle.textContent = clue.title;
  cardBody.hidden = false;
  cardBody.textContent = clue.kind === "scroll"
    ? clue.note
    : "חידת בונוס בלי הורדת נקודות. תשובה נכונה מעניקה +35.";
  cardQuestion.hidden = clue.kind === "scroll";
  cardQuestion.textContent = clue.kind === "riddle" ? clue.prompt : "";
  if (bonusNote) bonusNote.textContent = clue.kind === "scroll" ? clue.note : "";
  if (bonusFact) bonusFact.textContent = clue.kind === "scroll" ? clue.fact : "";
  if (bonusOptions) bonusOptions.innerHTML = "";
  if (bonusFeedback) {
    bonusFeedback.hidden = true;
    bonusFeedback.textContent = "";
  }
  if (bonusExplain) {
    bonusExplain.hidden = true;
    bonusExplain.textContent = "";
  }
  if (clue.kind === "riddle" && bonusOptions) {
    const collected = isBonusCollected(clue.id);
    clue.options.forEach((label, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.dataset.index = String(index);
      btn.textContent = label;
      if (collected) {
        btn.disabled = true;
        if (index === clue.correct) btn.classList.add("is-correct");
      }
      bonusOptions.appendChild(btn);
    });
    if (collected && bonusExplain) {
      bonusExplain.hidden = false;
      bonusExplain.textContent = clue.explain;
    }
  }
  document.getElementById("btn-prev-hotspot").hidden = true;
  document.getElementById("btn-next-hotspot").hidden = true;
  cardProgress.hidden = true;
  infoCard.hidden = false;
  infoCard.classList.remove("hidden");
}

function renderFallbackBonusCard() {
  const question = currentFallbackQuestion();
  if (!question) return;
  hideStationChrome();
  if (bonusPanel) bonusPanel.hidden = false;
  cardKicker.textContent = "שאלת בונוס";
  cardTitle.textContent = "עוד הזדמנות להגיע ל־400";
  cardBody.hidden = false;
  cardBody.textContent = "אין הורדת נקודות. תשובה נכונה מעניקה +25, עד שהחלון ייפתח.";
  cardQuestion.hidden = false;
  cardQuestion.textContent = question.prompt;
  if (bonusNote) bonusNote.textContent = "";
  if (bonusFact) bonusFact.textContent = "";
  if (bonusOptions) bonusOptions.innerHTML = "";
  if (bonusFeedback) {
    bonusFeedback.hidden = true;
    bonusFeedback.textContent = "";
  }
  if (bonusExplain) {
    bonusExplain.hidden = true;
    bonusExplain.textContent = "";
  }
  question.options.forEach((label, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.dataset.index = String(index);
    btn.textContent = label;
    bonusOptions.appendChild(btn);
  });
  document.getElementById("btn-prev-hotspot").hidden = true;
  document.getElementById("btn-next-hotspot").hidden = true;
  cardProgress.hidden = true;
  infoCard.hidden = false;
  infoCard.classList.remove("hidden");
}

function openBonusClue(id) {
  const clue = BONUS_CLUES.find((item) => item.id === id);
  if (!clue) return;
  state.activeHotspot = -1;
  state.activeWindow = false;
  state.activeBonusId = id;
  state.activeFallback = false;
  hideRecoveryModal();
  if (clue.kind === "scroll" && !isBonusCollected(id)) {
    const result = collectBonusClue(id);
    if (result.points) {
      updateHud(result.points);
      playSparkle();
    }
    refreshBonusVisuals();
    maybeShowRecovery();
  }
  renderBonusClueCard(clue);
  const world = bonusWorld[BONUS_CLUES.findIndex((item) => item.id === id)];
  if (world) lookAtWorld(world);
  markInteraction();
}

function openFallbackBonus() {
  if (!needsFallbackBonus() && !isWindowUnlocked()) {
    // still allow if already unlocked? no, only when stuck
  }
  if (!needsFallbackBonus()) return;
  state.activeHotspot = -1;
  state.activeWindow = false;
  state.activeBonusId = null;
  state.activeFallback = true;
  hideRecoveryModal();
  renderFallbackBonusCard();
  markInteraction();
}

function refreshBonusVisuals() {
  bonusEls.forEach((el, index) => {
    const clue = BONUS_CLUES[index];
    const collected = isBonusCollected(clue.id);
    el.classList.toggle("is-collected", collected);
    el.setAttribute("aria-label", collected ? `${clue.title} — נאסף` : clue.title);
  });
}

function openWindowHotspot() {
  state.activeHotspot = -1;
  state.activeWindow = true;
  renderWindowCard(cardEls);
  document.getElementById("btn-prev-hotspot").hidden = true;
  document.getElementById("btn-next-hotspot").hidden = true;
  cardProgress.hidden = true;
  infoCard.hidden = false;
  infoCard.classList.remove("hidden");
  hotspotEls.forEach((el) => el.classList.remove("is-active"));
  if (windowEl) windowEl.classList.add("is-active");
  lookAtWindow();
  markInteraction();
}

function closeCard() {
  state.activeHotspot = -1;
  state.activeWindow = false;
  state.activeBonusId = null;
  state.activeFallback = false;
  if (bonusPanel) bonusPanel.hidden = true;
  infoCard.hidden = true;
  infoCard.classList.add("hidden");
  hotspotEls.forEach((el) => el.classList.remove("is-active"));
  if (windowEl) windowEl.classList.remove("is-active");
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
    btn.dataset.id = item.id;
    btn.setAttribute("aria-label", item.title);
    btn.innerHTML = `
      <span class="hotspot-ring" aria-hidden="true"></span>
      <span class="hotspot-core" aria-hidden="true"></span>
      <span class="hotspot-check" aria-hidden="true">✓</span>
      <span class="hotspot-label">${item.title}</span>
    `;
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      openHotspot(index);
    });
    hotspotLayer.appendChild(btn);
    hotspotEls.push(btn);
  });

  windowWorld = uvToWorld(WINDOW_HOTSPOT.u, WINDOW_HOTSPOT.v);
  windowEl = document.createElement("button");
  windowEl.type = "button";
  windowEl.className = "hotspot is-window";
  windowEl.dataset.id = WINDOW_HOTSPOT.id;
  windowEl.setAttribute("aria-label", "החלון נעול");
  windowEl.innerHTML = `
    <span class="hotspot-ring" aria-hidden="true"></span>
    <span class="hotspot-core" aria-hidden="true"></span>
    <span class="hotspot-lock" aria-hidden="true">🔒</span>
    <span class="hotspot-label">החלון נעול</span>
  `;
  windowEl.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isWindowUnlocked()) {
      startJump();
      return;
    }
    const needed = pointsNeededToUnlock();
    showHintToast(bonusDiscoveryMessage(needed));
    openWindowHotspot();
  });
  hotspotLayer.appendChild(windowEl);

  BONUS_CLUES.forEach((clue, index) => {
    const world = uvToWorld(clue.u, clue.v);
    bonusWorld.push(world);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hotspot is-bonus is-${clue.kind}`;
    btn.dataset.id = clue.id;
    btn.setAttribute("aria-label", clue.title);
    btn.innerHTML = `
      <span class="hotspot-ring" aria-hidden="true"></span>
      <span class="hotspot-core" aria-hidden="true"></span>
      <span class="hotspot-check" aria-hidden="true">✓</span>
      <span class="hotspot-label">${clue.title}</span>
    `;
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      openBonusClue(clue.id);
    });
    hotspotLayer.appendChild(btn);
    bonusEls.push(btn);
  });
}

function updateHotspots() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.getWorldDirection(camDir);

  const markers = hotspotEls.map((el, index) => ({ el, world: hotspotWorld[index] }));
  bonusEls.forEach((el, index) => markers.push({ el, world: bonusWorld[index] }));
  if (windowEl && windowWorld) markers.push({ el: windowEl, world: windowWorld });

  markers.forEach(({ el, world }) => {
    if (!state.hotspotsVisible || state.jumpActive) {
      el.style.display = "none";
      return;
    }
    tmpVec.copy(world);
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
  if (state.jumpActive) return;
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
  if (state.jumpActive) return;
  if (isTypingTarget(event.target)) {
    if (event.key === "Escape") {
      event.target.blur();
    }
    return;
  }
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", "+", "=", "-", "_"].includes(key)) {
    event.preventDefault();
  }
  if (key === "escape") {
    if (isNewGameModalOpen()) {
      hideNewGameModal();
      newGameBtn?.focus();
      return;
    }
    if (isWelcomeOpen()) {
      hideWelcomeOverlay();
      leonardoEntranceApi?.scheduleAutoEntrance();
      return;
    }
    closeCard();
    hideUnlockBanner();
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
  quizOptions.addEventListener("click", async (event) => {
    const btn = event.target.closest(".quiz-option");
    if (!btn || state.activeHotspot < 0) return;
    await unlockAudio();
    const item = HOTSPOTS[state.activeHotspot];
    const result = answerQuestion(item, Number(btn.dataset.index));
    if (result.alreadySolved) return;
    if (result.correct) {
      renderQuizCard(item, cardEls);
      quizExplain.hidden = false;
      quizExplain.textContent = result.explain || "";
      if (result.points) {
        updateHud(result.points);
        refreshHotspotVisuals();
        playChime();
      }
      if (consumeUnlockAnnouncement()) {
        showUnlockBanner();
        updateHintButton();
      }
      maybeShowRecovery();
    } else {
      btn.disabled = true;
      btn.classList.add("is-wrong");
      quizFeedback.hidden = false;
      quizFeedback.classList.add("is-wrong-feedback");
      quizFeedback.textContent = `-10 נקודות. ${result.hint} אפשר לפתוח העשרת ידע ולנסות שוב.`;
      if (result.penalty) updateHud(-result.penalty);
      playError();
      maybeShowRecovery();
    }
  });
  tabEnrichment?.addEventListener("click", () => {
    if (state.activeHotspot < 0) return;
    setStationTab(HOTSPOTS[state.activeHotspot].id, "enrichment");
    refreshActiveStationCard();
  });
  tabQuestions?.addEventListener("click", () => {
    if (state.activeHotspot < 0) return;
    setStationTab(HOTSPOTS[state.activeHotspot].id, "questions");
    refreshActiveStationCard();
  });
  tabInquiry?.addEventListener("click", () => {
    if (state.activeHotspot < 0) return;
    setStationTab(HOTSPOTS[state.activeHotspot].id, "inquiry");
    refreshActiveStationCard();
  });
  inquiryNotebook?.addEventListener("input", () => {
    const stationId = inquiryNotebook.dataset.stationId;
    if (!stationId) return;
    setInquiryNote(stationId, inquiryNotebook.value);
  });
  enterWorkshopBtn?.addEventListener("click", () => {
    hideWelcomeOverlay();
    leonardoEntranceApi?.scheduleAutoEntrance();
    enterWorkshopBtn.blur();
  });
  btnOpenEnrichment?.addEventListener("click", () => {
    if (state.activeHotspot < 0) return;
    setStationTab(HOTSPOTS[state.activeHotspot].id, "enrichment");
    refreshActiveStationCard();
  });
  btnReadyQuestions?.addEventListener("click", () => {
    if (state.activeHotspot < 0) return;
    setStationTab(HOTSPOTS[state.activeHotspot].id, "questions");
    refreshActiveStationCard();
  });
  btnNextQuestion?.addEventListener("click", () => {
    if (state.activeHotspot < 0) return;
    const item = HOTSPOTS[state.activeHotspot];
    const station = getStationState(item.id);
    const next = Math.min(4, station.currentIndex + 1);
    setCurrentQuestionIndex(item.id, next);
    setStationTab(item.id, "questions");
    refreshActiveStationCard();
  });
  const recoverStations = () => {
    recoverMissedQuestions();
    hideRecoveryModal();
    updateHud();
    refreshHotspotVisuals();
    const index = HOTSPOTS.findIndex((item) => !isStationSolved(item.id));
    if (index >= 0) openHotspot(index);
    else closeCard();
  };
  document.getElementById("btn-recover-stations")?.addEventListener("click", recoverStations);
  document.getElementById("btn-modal-recover")?.addEventListener("click", recoverStations);
  document.getElementById("btn-recovery-restart")?.addEventListener("click", () => replayGame());
  document.getElementById("btn-modal-restart")?.addEventListener("click", () => replayGame());
  bonusOptions?.addEventListener("click", async (event) => {
    const btn = event.target.closest(".quiz-option");
    if (!btn) return;
    await unlockAudio();
    const choice = Number(btn.dataset.index);
    if (state.activeFallback) {
      const result = answerFallbackBonus(choice);
      if (result.correct) {
        updateHud(result.points);
        playSparkle();
        bonusExplain.hidden = false;
        bonusExplain.textContent = result.explain || "";
        refreshHotspotVisuals();
        if (consumeUnlockAnnouncement()) {
          showUnlockBanner();
        }
        if (needsFallbackBonus()) {
          window.setTimeout(() => renderFallbackBonusCard(), 700);
        } else {
          hideRecoveryModal();
          maybeShowRecovery();
        }
      } else {
        btn.classList.add("is-wrong");
        bonusFeedback.hidden = false;
        bonusFeedback.textContent = result.hint;
      }
      return;
    }
    if (!state.activeBonusId) return;
    const result = answerBonusRiddle(state.activeBonusId, choice);
    if (result.already) return;
    if (result.correct) {
      updateHud(result.points);
      playSparkle();
      refreshBonusVisuals();
      refreshHotspotVisuals();
      const clue = BONUS_CLUES.find((item) => item.id === state.activeBonusId);
      if (clue) renderBonusClueCard(clue);
      if (consumeUnlockAnnouncement()) showUnlockBanner();
      maybeShowRecovery();
    } else {
      btn.disabled = true;
      btn.classList.add("is-wrong");
      bonusFeedback.hidden = false;
      bonusFeedback.textContent = result.hint;
    }
  });
  fallbackBonusBtn?.addEventListener("click", () => {
    openFallbackBonus();
  });
  hintBtn?.addEventListener("click", () => {
    usePaidHint();
  });
  newGameBtn?.addEventListener("click", () => {
    showNewGameModal();
  });
  cancelNewGameBtn?.addEventListener("click", () => {
    hideNewGameModal();
    newGameBtn?.focus();
  });
  confirmNewGameBtn?.addEventListener("click", () => {
    replayGame({ announce: true });
  });
  newGameModal?.addEventListener("click", (event) => {
    if (event.target === newGameModal) {
      hideNewGameModal();
      newGameBtn?.focus();
    }
  });
  btnLaunch.addEventListener("click", () => startJump());
  document.getElementById("btn-goto-window").addEventListener("click", () => {
    hideUnlockBanner();
    closeCard();
    lookAtWindow();
    markInteraction();
  });
  document.getElementById("btn-replay-jump").addEventListener("click", () => {
    replayJump();
  });
  document.getElementById("btn-back-workshop").addEventListener("click", endJumpToWorkshop);
  document.getElementById("btn-play-again").addEventListener("click", () => replayGame());
  copyNotesBtn?.addEventListener("click", async () => {
    const text = formatInquiryNotesForCopy();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    if (victoryNotesCopied) {
      victoryNotesCopied.hidden = false;
      window.setTimeout(() => {
        if (victoryNotesCopied) victoryNotesCopied.hidden = true;
      }, 2200);
    }
  });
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
  const restored = restoreSavedProgress();
  bindUi();
  createHotspots();
  refreshHotspotVisuals();
  refreshBonusVisuals();
  updateHud();
  initHomeView();
  applyCamera();
  const leonardoEntrance = initLeonardoEntrance();
  leonardoEntranceApi = leonardoEntrance;
  parachuteFinale = createParachuteFinale({
    overlay: jumpOverlay,
    video: jumpVideo,
    muteBtn: jumpMuteBtn,
    skipBtn: jumpSkipBtn,
    captionEl: jumpCaption,
    onComplete: showVictory,
  });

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
  if (welcomeOverlay) {
    showWelcomeOverlay();
    enterWorkshopBtn?.focus();
  } else {
    leonardoEntrance.scheduleAutoEntrance();
  }
  if (restored.showToast) {
    showHintToast("ההתקדמות שלך שוחזרה אוטומטית");
  }

  upgradeTexture(material, texture).catch((error) => {
    console.warn("Could not load HD panorama", error);
    hideHdPill();
  });
}

start().catch((error) => {
  console.error(error);
  loader.querySelector("p").textContent = "לא הצלחנו לטעון את תמונת הסדנה.";
});
