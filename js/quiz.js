export const QUIZ = {
  flight: {
    prompt: "מה חסר בעיקר למכונת הכנפיים של לאונרדו כדי לעוף כמו ציפור?",
    options: [
      "צבע זהב על הכנפיים",
      "שרירים חזקים ומקור כוח קל יותר מגוף האדם",
      "חלון פתוח בחדר העבודה",
      "כתב ראי על קצה הכנף",
    ],
    correct: 1,
    hint: "חשבו על היחס בין כוח השרירים למשקל הגוף — אצל ציפורים הוא שונה מאוד מאצלנו.",
    explain: "ציפורים עפות כי שריריהן חזקים ביחס למשקלן, ואילו אדם כבד מדי לנפנוף כנפיים גדולות בלי מנוע.",
  },
  notebooks: {
    prompt: "איך אפשר לקרוא בקלות את כתב הראי של לאונרדו?",
    options: [
      "הופכים את הדף במים",
      "מחממים את הדיו ליד נר",
      "מחזיקים מראה מול הכתב",
      "קוראים רק בחושך מוחלט",
    ],
    correct: 2,
    hint: "האותיות כתובות הפוך מימין לשמאל. איזה חפץ מחזיר תמונה לכיוון הרגיל?",
    explain: "בכתב ראי האותיות הפוכות, ומראה מחזירה אותן לכיוון הקריאה הרגיל משמאל לימין.",
  },
  pyramid: {
    prompt: "למה מצנח פירמידלי מאט נפילה מגובה?",
    options: [
      "כי הפירמידה כבדה יותר מהאוויר ולכן עולה",
      "כי שטח הבד הגדול מגדיל את התנגדות האוויר",
      "כי מוטות העץ מושכים ברקים",
      "כי הצורה מבטלת את כוח הכבידה",
    ],
    correct: 1,
    hint: "ככל שהחופה רחבה יותר, היא פוגשת יותר אוויר בדרך למטה.",
    explain: "ככל ששטח המצנח גדול יותר, האוויר מתנגד יותר לתנועה והנפילה נעשית איטית ובטוחה יותר.",
  },
  easel: {
    prompt: "מהי טכניקת הספומטו שבה השתמש לאונרדו בציור?",
    options: [
      "ציור רק בצבע זהב על רקע שחור",
      "הדבקת נוצות על הבד כדי ליצור מרקם",
      "מעברי אור וצל רכים בלי קווי מתאר חדים",
      "ציור הפוך בכתב ראי על כן הציור",
    ],
    correct: 2,
    hint: "המילה קשורה לעשן: הגבולות בין האור לצל כמעט נעלמים.",
    explain: "ספומטו הוא ערפול עדין של גבולות הצבע, כמו עשן, כך שהפנים נראות חיות ותלת־ממדיות.",
  },
  windows: {
    prompt: "מה קורה לאור כשהוא עובר דרך כדור הזכוכית שעל שולחן העבודה?",
    options: [
      "האור נעצר לגמרי בתוך הכדור",
      "האור משנה כיוון — זוהי שבירה",
      "הכדור הופך את האור לקול",
      "הזכוכית בולעת את כל הצבעים והופכת לחושך",
    ],
    correct: 1,
    hint: "כשאור עובר מאוויר לזכוכית הוא מאט, ולכן מסלולו מתעקם.",
    explain: "כשאור עובר מאוויר לזכוכית הוא מאט ומשנה כיוון, ולכן כדור זכוכית יכול להגדיל ולהפוך את התמונה.",
  },
  anatomy: {
    prompt: "איך השרירים מזיזים את העצמות בגוף?",
    options: [
      "העצמות מתנפחות כמו בלון",
      "הדם דוחף את היד כמו מנוע קיטור",
      "העור מסובב את העצם בלי שרירים",
      "השריר מושך, והמפרק משמש כציר של מנוף",
    ],
    correct: 3,
    hint: "שריר יכול רק למשוך. העצם הארוכה והמפרק עובדים יחד כמו מנוף.",
    explain: "השרירים יכולים רק למשוך; העצמות הן מנופים, והמפרקים הם נקודות המשען שמאפשרות תנועה.",
  },
};

export const WINDOW_HOTSPOT = {
  id: "window-escape",
  title: "החלון נעול",
  kicker: "הדרך החוצה",
  u: 0.686,
  v: 0.416,
  kind: "window",
};

const progress = new Map();
let score = 0;
let unlockAnnounced = false;

export function getScore() {
  return score;
}

export function solvedCount() {
  let n = 0;
  progress.forEach((item) => {
    if (item.solved) n += 1;
  });
  return n;
}

export function isSolved(id) {
  return Boolean(progress.get(id)?.solved);
}

export function isWindowUnlocked() {
  return solvedCount() >= 6;
}

export function remainingQuestions() {
  return Math.max(0, 6 - solvedCount());
}

function ensureProgress(id) {
  if (!progress.has(id)) {
    progress.set(id, { solved: false, missed: false, wrong: new Set() });
  }
  return progress.get(id);
}

export function addScore(points) {
  score += points;
  return score;
}

export function deductScore(points) {
  const cost = Math.max(0, Number(points) || 0);
  score = Math.max(0, score - cost);
  return score;
}

export function resetQuiz() {
  progress.clear();
  score = 0;
  unlockAnnounced = false;
}

export function consumeUnlockAnnouncement() {
  if (!isWindowUnlocked() || unlockAnnounced) return false;
  unlockAnnounced = true;
  return true;
}

export function titleForScore(total) {
  if (total >= 650) return "מאסטר לאונרדו";
  if (total >= 450) return "מהנדס הרנסאנס";
  return "שוליית הגאון";
}

export function renderQuizCard(item, els) {
  const quiz = QUIZ[item.id];
  const state = ensureProgress(item.id);
  els.cardKicker.textContent = item.kicker;
  els.cardTitle.textContent = item.title;
  els.cardBody.textContent = item.body;
  els.cardQuestion.textContent = quiz.prompt;
  els.quizPanel.hidden = false;
  els.windowPanel.hidden = true;
  els.quizOptions.innerHTML = "";
  els.quizFeedback.hidden = true;
  els.quizFeedback.textContent = "";
  els.quizExplain.hidden = !state.solved;
  els.quizExplain.textContent = state.solved ? quiz.explain : "";

  quiz.options.forEach((label, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.dataset.index = String(index);
    btn.textContent = label;
    if (state.solved) {
      btn.disabled = true;
      if (index === quiz.correct) btn.classList.add("is-correct");
    } else if (state.wrong.has(index)) {
      btn.disabled = true;
      btn.classList.add("is-wrong");
    }
    els.quizOptions.appendChild(btn);
  });
}

export function answerQuestion(item, choiceIndex) {
  const quiz = QUIZ[item.id];
  const state = ensureProgress(item.id);
  if (state.solved) {
    return { alreadySolved: true, correct: true, points: 0, solvedNow: false };
  }
  if (choiceIndex === quiz.correct) {
    const points = state.missed ? 60 : 100;
    state.solved = true;
    addScore(points);
    return { alreadySolved: false, correct: true, points, solvedNow: true, explain: quiz.explain };
  }
  state.missed = true;
  state.wrong.add(choiceIndex);
  return { alreadySolved: false, correct: false, points: 0, solvedNow: false, hint: quiz.hint };
}

export function renderWindowCard(els) {
  const unlocked = isWindowUnlocked();
  const left = remainingQuestions();
  els.cardKicker.textContent = unlocked ? "החלון פתוח" : "הדרך החוצה";
  els.cardTitle.textContent = unlocked ? "פתיחת החלון וקפיצה!" : "החלון נעול";
  els.cardBody.textContent = unlocked
    ? "כל שש המשימות הושלמו. עכשיו אפשר לפתוח את החלון המקושת ולקפוץ עם המצנח הפירמידלי של לאונרדו."
    : left === 1
      ? "החלון עדיין נעול. נשארה משימה אחת כדי לפתוח אותו ולקפוץ עם המצנח של לאונרדו."
      : `החלון עדיין נעול. צריך לפתור עוד ${left} שאלות כדי לפתוח אותו ולקפוץ עם המצנח של לאונרדו.`;
  els.cardQuestion.textContent = unlocked
    ? "מוכנים לקפוץ מעל גבעות טוסקנה?"
    : "לחצו על נקודות הזהב בחדר, ענו על השאלות, ואספו ניקוד.";
  els.quizPanel.hidden = true;
  els.windowPanel.hidden = false;
  els.btnLaunch.hidden = !unlocked;
  els.btnLaunch.textContent = "פתיחת החלון וקפיצה!";
}
