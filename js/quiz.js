export const QUESTIONS_PER_STATION = 5;
export const STATION_COUNT = 6;
export const TOTAL_QUESTIONS = QUESTIONS_PER_STATION * STATION_COUNT;
export const POINTS_CORRECT_FIRST = 20;
export const POINTS_CORRECT_RETRY = 10;
export const POINTS_WRONG = 10;
export const HINT_COST = 25;
export const MIN_SCORE_TO_UNLOCK = 400;
export const MAX_SCORE = POINTS_CORRECT_FIRST * TOTAL_QUESTIONS;

export const STATION_IDS = [
  "flight",
  "notebooks",
  "pyramid",
  "easel",
  "windows",
  "anatomy",
];

export const INQUIRY_STATION_IDS = ["pyramid", "flight", "anatomy"];
export const INQUIRY_NOTE_MAX = 4000;
const STATION_TABS = new Set(["enrichment", "questions", "inquiry"]);

export const STATION_CONTENT = {
  flight: {
    enrichment: {
      title: "איך ציפורים ומכונות יכולות לעוף",
      intro:
        "לאונרדו ישב שעות והתבונן בציפורים. הוא רצה לבנות מכונה עם כנפיים מתנפנפות — אורניתופטר — אבל גילה שהגוף האנושי שונה מאוד מגוף של ציפור.",
      bullets: [
        "<strong>כנפיים</strong> דוחפות אוויר למטה ולאחור, והאוויר מחזיר דחיפה שמרימה את הגוף. זוהי <strong>עילוי</strong>.",
        "ציפורים עפות כי <strong>שרירי החזה שלהן חזקים מאוד ביחס למשקל הגוף</strong>. אדם כבד יותר, והשרירים שלו חלשים יחסית לנפנוף כנפיים גדולות.",
        "<strong>אורניתופטר</strong> היא מכונה שמנסה לעוף בנפנוף כנפיים, כמו ציפור או עטלף. לאונרדו שרטט כמה דגמים כאלה.",
        "בלי <strong>מקור כוח קל וחזק</strong> — חזק יותר משרירי אדם — מכונת הכנפיים לא יכולה להרים אדם באוויר.",
        "לאונרדו חקר את <strong>צורת הכנף, את תנועת האוויר ואת מעוף הציפורים</strong> כדי להבין מה באמת מחזיק גוף בשמיים.",
      ],
    },
    inquiry: {
      title: "אתגר חקר: כנפיים, עילוי ומגבלת הכוח",
      prompts: [
        "אילו עקרונות משותפים מחברים בין כנפי ציפורים, המצאות לאונרדו, ורחפנים או דאונים בני־זמננו, ומה המגבלה הפיזיקלית שמנעה ממכונת התעופה של לאונרדו להמריא בכוח שרירים בלבד?",
        "אם הייתם משפרים היום את מכונת התעופה של לאונרדו, במה הייתם מתמקדים קודם — בהגדלת העילוי, בהפחתת המשקל, או במקור כוח חזק וקל יותר — ולמה?",
      ],
    },
    questions: [
      {
        prompt: "מה חסר בעיקר למכונת הכנפיים של לאונרדו כדי לעוף כמו ציפור?",
        options: [
          "צבע זהב על הכנפיים",
          "שרירים חזקים ומקור כוח קל יותר מגוף האדם",
          "חלון פתוח בחדר העבודה",
          "כתב ראי על קצה הכנף",
        ],
        correct: 1,
        hint: "חשבו על היחס בין כוח השרירים למשקל הגוף — אצל ציפורים הוא שונה מאוד מאצלנו.",
        explain:
          "ציפורים עפות כי שריריהן חזקים ביחס למשקלן. אדם כבד מדי לנפנוף כנפיים גדולות בלי מקור כוח חזק וקל.",
      },
      {
        prompt: "מהו אורניתופטר?",
        options: [
          "סירה שעפה על המים",
          "מראה לקריאת כתב ראי",
          "מכונה שמנסה לעוף בנפנוף כנפיים",
          "כדור זכוכית שמגדיל תמונה",
        ],
        correct: 2,
        hint: "המילה קשורה לציפור ולכנפיים שזזות מעלה ומטה.",
        explain:
          "אורניתופטר היא מכונת תעופה עם כנפיים מתנפנפות. לאונרדו שרטט דגמים כאלה בהשראת ציפורים ועטלפים.",
      },
      {
        prompt: "למה אדם לא יכול פשוט לנפנף בכנפיים גדולות ולעוף בלי מנוע?",
        options: [
          "כי הכנפיים חייבות להיות מזהב",
          "כי האוויר דוחה בני אדם",
          "כי השרירים האנושיים חלשים מדי ביחס למשקל הגוף",
          "כי ציפורים עפות רק בלילה",
        ],
        correct: 2,
        hint: "השוו בין שרירי החזה של ציפור לבין הכוח שאדם יכול להפעיל בזרועות.",
        explain:
          "כדי לנפנף כנפיים גדולות צריך כוח עצום. שרירי האדם לא מספיק חזקים ביחס למשקל הגוף, ולכן צריך מקור כוח אחר.",
      },
      {
        prompt: "מה לאונרדו חקר כדי לתכנן מכונות תעופה?",
        options: [
          "רק צבעי שמן וזהב",
          "כנפי ציפורים, תנועת האוויר ומעוף",
          "רק כתב ראי במחברות",
          "רק את צורת החלונות בטוסקנה",
        ],
        correct: 1,
        hint: "הוא ישב ליד החלון והתבונן בציפורים שעות ארוכות.",
        explain:
          "לאונרדו התבונן בציפורים, שרטט כנפיים וחקר איך האוויר מחזיק גוף. התצפית הזו הייתה הבסיס למכונות התעופה שלו.",
      },
      {
        prompt: "איך כנף עוזרת לציפור להישאר באוויר?",
        options: [
          "הכנף מבטלת את כוח הכבידה",
          "הכנף הופכת את האוויר לזהב",
          "הכנף דוחפת אוויר, והאוויר מחזיר דחיפה שמרימה את הגוף",
          "הכנף שואבת את כל האוויר מהחדר",
        ],
        correct: 2,
        hint: "חשבו על דחיפה: כשהכנף דוחפת אוויר למטה, מה האוויר עושה לגוף?",
        explain:
          "כנף נעה באוויר ויוצרת עילוי: האוויר דוחף את הכנף כלפי מעלה. בלי התנועה הזו ובלי צורת הכנף, הגוף נופל.",
      },
    ],
  },
  notebooks: {
    enrichment: {
      title: "המחברות וכתב הראי",
      intro:
        "לאונרדו מילא אלפי דפים בסקיצות, מספרים ורעיונות. רבים מהם נכתבו בכתב ראי — מימין לשמאל — כך שהאותיות נראות הפוכות.",
      bullets: [
        "<strong>כתב ראי</strong> נכתב מימין לשמאל, והאותיות הפוכות. כדי לקרוא אותו בקלות מחזיקים <strong>מראה</strong> מול הדף.",
        "מראה מחזירה את האותיות לכיוון הרגיל של קריאה משמאל לימין.",
        "לאונרדו היה <strong>שמאלי</strong>. כתיבה מימין לשמאל מנעה ממנו למרוח את הדיו ביד.",
        "במחברות הוא תיעד <strong>מכונות, כנפיים, מים, אנטומיה ותצפיות על הטבע</strong>.",
        "המחברות חשובות עד היום כי הן שומרות את <strong>התצפיות וההמצאות</strong> שלו, גם רעיונות שהקדימו את זמנם במאות שנים.",
      ],
    },
    questions: [
      {
        prompt: "איך אפשר לקרוא בקלות את כתב הראי של לאונרדו?",
        options: [
          "הופכים את הדף במים",
          "מחממים את הדיו ליד נר",
          "מחזיקים מראה מול הכתב",
          "קוראים רק בחושך מוחלט",
        ],
        correct: 2,
        hint: "האותיות כתובות הפוך מימין לשמאל. איזה חפץ מחזיר תמונה לכיוון הרגיל?",
        explain:
          "בכתב ראי האותיות הפוכות, ומראה מחזירה אותן לכיוון הקריאה הרגיל משמאל לימין.",
      },
      {
        prompt: "באיזה כיוון נכתב כתב הראי של לאונרדו?",
        options: [
          "מלמעלה למטה בלבד",
          "מימין לשמאל",
          "במעגל סביב הדף",
          "רק במספרים בלי אותיות",
        ],
        correct: 1,
        hint: "עברית נכתבת מימין לשמאל, אבל האותיות של לאונרדו גם הפוכות כמו במראה.",
        explain:
          "כתב הראי נכתב מימין לשמאל, והאותיות עצמן הפוכות. לכן בלי מראה קשה לקרוא אותו במהירות.",
      },
      {
        prompt: "למה כתיבה מימין לשמאל התאימה ללאונרדו?",
        options: [
          "כי הוא כתב רק בחושך",
          "כי הוא היה שמאלי ולא רצה למרוח את הדיו",
          "כי הנייר היה שקוף",
          "כי המראה הייתה שבורה",
        ],
        correct: 1,
        hint: "חשבו על היד שכותבת ועל הדיו הרטוב על הדף.",
        explain:
          "לאונרדו היה שמאלי. כשכתב מימין לשמאל, היד לא עברה על הדיו הרטוב ולא מרחה את האותיות.",
      },
      {
        prompt: "מה לאונרדו תיעד במחברות שלו?",
        options: [
          "רק מתכונים לעוגות",
          "רק שמות של מלכים",
          "מכונות, כנפיים, מים, אנטומיה ותצפיות על הטבע",
          "רק מפות של כוכבים בלי ציורים",
        ],
        correct: 2,
        hint: "המחברות היו כמו מעבדה על נייר: כל מה שעניין אותו נכנס לשם.",
        explain:
          "במחברות יש סקיצות של מכונות וכנפיים, מחקרי מים, רישומי אנטומיה והערות על הטבע. זה היה יומן החשיבה שלו.",
      },
      {
        prompt: "למה המחברות של לאונרדו חשובות גם היום?",
        options: [
          "כי הן עשויות מזהב",
          "כי הן שומרות את התצפיות וההמצאות שלו",
          "כי אי אפשר לפתוח אותן",
          "כי הן כתובות רק במספרים סודיים",
        ],
        correct: 1,
        hint: "בלי המחברות היינו מאבדים הרבה ממה שהוא ראה, שרטט ושאל.",
        explain:
          "המחברות משמרות את דרך החשיבה של לאונרדו: תצפית, שאלה, סקיצה וניסוי. בזכותן אנחנו יכולים ללמוד ממנו גם היום.",
      },
    ],
  },
  pyramid: {
    enrichment: {
      title: "המצנח הפירמידלי והתנגדות האוויר",
      intro:
        "לאונרדו שרטט בסביבות 1485 מצנח בצורת פירמידה. הוא תהה אם בד, חוטים וצורה חכמה יכולים להאט נפילה מגובה בלי מנוע.",
      bullets: [
        "כוח <strong>הכבידה</strong> מושך כל גוף כלפי מטה. בלי משהו שיאט את הנפילה, הגוף צובר מהירות.",
        "מצנח עם <strong>שטח בד גדול</strong> פוגש הרבה אוויר. האוויר מתנגד לתנועה — זו <strong>התנגדות האוויר</strong>.",
        "ככל שהחופה רחבה יותר, ההתנגדות גדולה יותר, והנפילה <strong>איטית ובטוחה יותר</strong>.",
        "המצנח של לאונרדו היה בצורת <strong>פירמידה</strong>: חופה רחבה, מוטות וחוטים, ובד קל.",
        "בשנת <strong>2000</strong> נבדק מצנח לפי השרטוט של לאונרדו, והתברר שהרעיון עובד גם במציאות.",
      ],
    },
    inquiry: {
      title: "אתגר חקר: מצנח, כבידה והתנגדות האוויר",
      prompts: [
        "איך שינוי שטח הפנים, הצורה או החומר של החופה ישפיע על שיווי המשקל בין כוח הכבידה להתנגדות האוויר, ואיזה ניסוי מבוקר הייתם מתכננים כדי לבדוק זאת?",
        "אם שני מצנחים נופלים מאותו גובה, אבל לאחד חופה רחבה יותר ולשני מיתרים ארוכים יותר — איך תבדילו בניסוי בין השפעת השטח להשפעת אורך המיתרים?",
      ],
    },
    questions: [
      {
        prompt: "למה מצנח פירמידלי מאט נפילה מגובה?",
        options: [
          "כי הפירמידה כבדה יותר מהאוויר ולכן עולה",
          "כי שטח הבד הגדול מגדיל את התנגדות האוויר",
          "כי מוטות העץ מושכים ברקים",
          "כי הצורה מבטלת את כוח הכבידה",
        ],
        correct: 1,
        hint: "ככל שהחופה רחבה יותר, היא פוגשת יותר אוויר בדרך למטה.",
        explain:
          "ככל ששטח המצנח גדול יותר, האוויר מתנגד יותר לתנועה והנפילה נעשית איטית ובטוחה יותר.",
      },
      {
        prompt: "איזו צורה הייתה למצנח שלאונרדו שרטט?",
        options: [
          "כדור זכוכית",
          "כנף של עטלף בלבד",
          "פירמידה עם חופה רחבה",
          "חלון מקושת מטוסקנה",
        ],
        correct: 2,
        hint: "הדגם בחדר העבודה נראה כמו פירמידה בהירה עם חוטים.",
        explain:
          "לאונרדו שרטט מצנח בצורת פירמידה: חופה רחבה מבד, מוטות וחוטים. הצורה הזו נותנת שטח גדול שפוגש את האוויר.",
      },
      {
        prompt: "איזה כוח מושך גוף כלפי מטה בזמן נפילה?",
        options: [
          "כוח הכבידה",
          "צבע הזהב על הבד",
          "כתב הראי במחברת",
          "האור מהחלון",
        ],
        correct: 0,
        hint: "זה הכוח שגורם לתפוח ליפול מהעץ ולנו להישאר על הקרקע.",
        explain:
          "כוח הכבידה מושך גופים כלפי מטה. המצנח לא מבטל את הכבידה — הוא רק מאט את הנפילה בעזרת התנגדות האוויר.",
      },
      {
        prompt: "מה קרה בשנת 2000 למצנח לפי השרטוט של לאונרדו?",
        options: [
          "הוא נעלם מהמחברת",
          "הוא נבדק בהצלחה והתברר שהרעיון עובד",
          "הוא הפך למטוס סילון",
          "הוא נבנה רק מצבעי שמן",
        ],
        correct: 1,
        hint: "חלפו יותר מ־500 שנה מהשרטוט עד שבדקו אותו באמת.",
        explain:
          "בשנת 2000 נבדק בהצלחה מצנח הפירמידה שלאונרדו שרטט בסביבות 1485. הרעיון עבד גם במציאות.",
      },
      {
        prompt: "למה חופה רחבה יותר הופכת את הנפילה לבטוחה יותר?",
        options: [
          "כי היא כבדה יותר ולכן נופלת מהר יותר",
          "כי היא פוגשת יותר אוויר ומגדילה את ההתנגדות",
          "כי היא מסתירה את השמש",
          "כי היא מבטלת את החוטים",
        ],
        correct: 1,
        hint: "חשבו על יד פתוחה מול יד קפוצה ברוח: איזו פוגשת יותר אוויר?",
        explain:
          "חופה רחבה פוגשת יותר אוויר. ההתנגדות גדלה, המהירות יורדת, והנחיתה נעשית רכה ובטוחה יותר.",
      },
    ],
  },
  easel: {
    enrichment: {
      title: "ספומטו ואיש האשכולות",
      intro:
        "על כן הציור ניצב דיוקן. לאונרדו לא הפריד בין אמנות למחקר: אותה עין שבחנה אור וצל חקרה גם מכונות, מים ואת גוף האדם.",
      bullets: [
        "<strong>ספומטו</strong> היא טכניקת ציור שבה מעברי האור והצל רכים, בלי קווי מתאר חדים.",
        "המילה קשורה ל<strong>עשן</strong>: הגבולות בין אור לצל כמעט נעלמים, כמו עשן באוויר.",
        "בזכות הספומטו הפנים בציור נראות <strong>חיות ותלת־ממדיות</strong>.",
        "לאונרדו היה <strong>איש אשכולות</strong> — אדם שמצטיין גם באמנות וגם במדע.",
        "הוא חקר <strong>אור וצל, אנטומיה, מכונות, מים ומעוף</strong>. הציור והמדע עזרו זה לזה.",
      ],
    },
    questions: [
      {
        prompt: "מהי טכניקת הספומטו שבה השתמש לאונרדו בציור?",
        options: [
          "ציור רק בצבע זהב על רקע שחור",
          "הדבקת נוצות על הבד כדי ליצור מרקם",
          "מעברי אור וצל רכים בלי קווי מתאר חדים",
          "ציור הפוך בכתב ראי על כן הציור",
        ],
        correct: 2,
        hint: "המילה קשורה לעשן: הגבולות בין האור לצל כמעט נעלמים.",
        explain:
          "ספומטו הוא ערפול עדין של גבולות הצבע, כמו עשן, כך שהפנים נראות חיות ותלת־ממדיות.",
      },
      {
        prompt: "למה קשורה המילה ספומטו?",
        options: [
          "לזהב",
          "לעשן",
          "למראה",
          "לחלון",
        ],
        correct: 1,
        hint: "חשבו על משהו שמרכך גבולות ונראה מטושטש באוויר.",
        explain:
          "ספומטו קשור לעשן. כמו שעשן מרכך צורות, כך הציור מרכך את הגבול בין אור לצל.",
      },
      {
        prompt: "מה פירוש הביטוי \"איש אשכולות\" בהקשר של לאונרדו?",
        options: [
          "אדם שמצייר רק ענבים",
          "אדם שמצטיין גם באמנות וגם במדע",
          "אדם שכותב רק בכתב ראי",
          "אדם שבונה רק חלונות",
        ],
        correct: 1,
        hint: "לאונרדו היה גם צייר וגם חוקר של מכונות, מים וגוף האדם.",
        explain:
          "איש אשכולות הוא אדם עם ידע רחב. לאונרדו היה אמן ומדען באותו אדם: הוא צייר, מדד, שרטט ושאל שאלות על הטבע.",
      },
      {
        prompt: "למה לאונרדו חקר אור וצל בציור?",
        options: [
          "כדי שהפנים ייראו חיות ותלת־ממדיות",
          "כדי להסתיר את החתימה",
          "כדי שהבד יהיה כבד יותר",
          "כדי לבטל את הצבעים",
        ],
        correct: 0,
        hint: "בלי אור וצל, פנים בציור נראות שטוחות.",
        explain:
          "אור וצל נותנים נפח. כשהמעברים רכים, הפנים נראות חיות, כאילו הן יוצאות מהבד.",
      },
      {
        prompt: "מה עוד חקר לאונרדו מלבד ציור?",
        options: [
          "רק שמות של צבעים",
          "אנטומיה, מכונות, מים ומעוף",
          "רק בישול במטבח",
          "רק כתיבת שירים בלי תצפית",
        ],
        correct: 1,
        hint: "הסתכלו סביב החדר: כנפיים, מחברות, מודל אנטומיה וחלונות.",
        explain:
          "לאונרדו חקר את גוף האדם, תכנן מכונות, בדק את תנועת המים והתבונן במעוף הציפורים. הציור היה חלק ממחקר רחב על העולם.",
      },
    ],
  },
  windows: {
    enrichment: {
      title: "אור, זכוכית והמבט מהחלון",
      intro:
        "מהחלונות המקושתים נשקפות גבעות טוסקנה. על שולחן העבודה יש גם כדור זכוכית. לאונרדו התבונן באור, בציפורים ובנוף, ושאל שאלות על מה שהעין רואה.",
      bullets: [
        "כשאור עובר מאוויר לזכוכית הוא <strong>מאט ומשנה כיוון</strong>. התופעה הזו נקראת <strong>שבירה</strong>.",
        "כדור זכוכית יכול <strong>להגדיל ולהפוך</strong> את התמונה, כי האור נשבר בדרכו דרך הזכוכית.",
        "האור לא נעצר לגמרי בתוך הכדור, והזכוכית לא הופכת אור לקול.",
        "מהחלונות לאונרדו ראה את <strong>גבעות טוסקנה</strong> וציפורים שגולשות מעל העמק.",
        "הוא צפה בציפורים כדי להבין <strong>איך הן עפות וגולשות</strong> — תצפית שהזינה את רעיונות התעופה שלו.",
      ],
    },
    questions: [
      {
        prompt: "מה קורה לאור כשהוא עובר דרך כדור הזכוכית שעל שולחן העבודה?",
        options: [
          "האור נעצר לגמרי בתוך הכדור",
          "האור משנה כיוון — זוהי שבירה",
          "הכדור הופך את האור לקול",
          "הזכוכית בולעת את כל הצבעים והופכת לחושך",
        ],
        correct: 1,
        hint: "כשאור עובר מאוויר לזכוכית הוא מאט, ולכן מסלולו מתעקם.",
        explain:
          "כשאור עובר מאוויר לזכוכית הוא מאט ומשנה כיוון, ולכן כדור זכוכית יכול להגדיל ולהפוך את התמונה.",
      },
      {
        prompt: "למה האור משנה כיוון כשהוא נכנס לזכוכית?",
        options: [
          "כי הזכוכית קרה יותר מהאוויר",
          "כי האור מאט בתוך הזכוכית",
          "כי הכדור מסתובב",
          "כי החלון סגור",
        ],
        correct: 1,
        hint: "חשבו על מעבר מחומר אחד לחומר אחר: המהירות של האור משתנה.",
        explain:
          "בזכוכית האור נע לאט יותר מאשר באוויר. שינוי המהירות גורם לו לשנות כיוון — זו שבירת האור.",
      },
      {
        prompt: "מה כדור זכוכית יכול לעשות לתמונה?",
        options: [
          "להפוך אותה לקול",
          "למחוק אותה לגמרי",
          "להגדיל ולהפוך אותה",
          "לצבוע אותה בזהב",
        ],
        correct: 2,
        hint: "הביטו דרך כדור זכוכית או עדשה: העולם נראה אחרת.",
        explain:
          "בגלל שבירת האור, כדור זכוכית יכול להגדיל את התמונה ואף להפוך אותה. לכן הוא כלי מעניין לחקר הראייה.",
      },
      {
        prompt: "מה לאונרדו ראה מהחלונות המקושתים?",
        options: [
          "רק קיר של אבן בלי נוף",
          "גבעות טוסקנה וציפורים מעל העמק",
          "רק את כתב הראי על השולחן",
          "רק את מודל האנטומיה",
        ],
        correct: 1,
        hint: "החלונות פונים החוצה, אל הנוף.",
        explain:
          "מהחלונות נשקפות גבעות טוסקנה. לאונרדו עמד שם, הביט בציפורים דואות מעל העמק, ושאל איך הן עפות.",
      },
      {
        prompt: "למה לאונרדו צפה בציפורים מהחלון?",
        options: [
          "כדי לספור כמה נוצות יש לכל ציפור בלי סיבה",
          "כדי להבין איך הן עפות וגולשות",
          "כדי לצייר רק את צבע השמיים",
          "כדי לסגור את החלון לתמיד",
        ],
        correct: 1,
        hint: "התצפית בציפורים קשורה לחלום התעופה שלו.",
        explain:
          "לאונרדו צפה בציפורים כדי להבין מעוף וגלישה. התצפית מהחלון עזרה לו לחשוב על כנפיים, אוויר ומכונות תעופה.",
      },
    ],
  },
  anatomy: {
    enrichment: {
      title: "שרירים, עצמות ומנופים",
      intro:
        "הדמות האנטומית על השולחן מזכירה שלאונרדו חקר שרירים, גידים ומפרקים. כדי להבין תנועה — של יד, של רגל ושל כנף — הוא רצה לדעת איך הגוף עובד מבפנים.",
      bullets: [
        "שריר יכול <strong>רק למשוך</strong>. הוא לא דוחף עצם כמו מנוע.",
        "ה<strong>עצמות</strong> הארוכות עובדות כמו <strong>מנופים</strong>: הן מעבירות את כוח השריר לתנועה.",
        "ה<strong>מפרק</strong> הוא נקודת המשען — הציר — שמאפשר לעצם לזוז.",
        "כשהשריר מתכווץ ומושך, העצם זזה סביב המפרק. כך היד מתכופפת והרגל צועדת.",
        "לאונרדו חקר אנטומיה גם כדי להבין <strong>מעוף</strong>: כנף של ציפור היא איבר שזז בעזרת שרירים, עצמות ומפרקים.",
      ],
    },
    inquiry: {
      title: "אתגר חקר: שרירים, מנופים וביומימיקרי",
      prompts: [
        "כיצד מערכת השרירים והמנופים בגוף האדם ובכנפי ציפורים השפיעה על תכנון מכונות התעופה של לאונרדו, ומה היינו לומדים היום מהטבע (״ביומימיקרי״) כדי לשפר כלי תעופה?",
        "למה מנוף בגוף יכול להגדיל את טווח התנועה, אבל לא ליצור כוח יש מאין — ואיך ההבנה הזו עוזרת לתכנן כנף שמנסה להרים גוף באוויר?",
      ],
    },
    questions: [
      {
        prompt: "איך השרירים מזיזים את העצמות בגוף?",
        options: [
          "העצמות מתנפחות כמו בלון",
          "הדם דוחף את היד כמו מנוע קיטור",
          "העור מסובב את העצם בלי שרירים",
          "השריר מושך, והמפרק משמש כציר של מנוף",
        ],
        correct: 3,
        hint: "שריר יכול רק למשוך. העצם הארוכה והמפרק עובדים יחד כמו מנוף.",
        explain:
          "השרירים יכולים רק למשוך; העצמות הן מנופים, והמפרקים הם נקודות המשען שמאפשרות תנועה.",
      },
      {
        prompt: "מה שריר יכול לעשות לעצם?",
        options: [
          "רק לדחוף אותה קדימה",
          "רק למשוך אותה",
          "להפוך אותה לזכוכית",
          "לצבוע אותה בזהב",
        ],
        correct: 1,
        hint: "חשבו על חבל: חבל מושך, הוא לא דוחף.",
        explain:
          "שריר עובד כמו חבל חי: הוא מתכווץ ומושך. כדי להחזיר את העצם לכיוון השני, שריר אחר מושך מהצד הנגדי.",
      },
      {
        prompt: "למה דומות העצמות הארוכות בגוף כשאנחנו זזים?",
        options: [
          "למנופים",
          "למראות",
          "לחלונות",
          "למצנחים",
        ],
        correct: 0,
        hint: "מנוף מעביר כוח ומאפשר תנועה סביב נקודת משען.",
        explain:
          "העצמות הן מנופים. השריר מושך, העצם מעבירה את הכוח, והגוף זז.",
      },
      {
        prompt: "מה תפקיד המפרק בתנועה?",
        options: [
          "הוא מייצר דם חדש",
          "הוא נקודת המשען — הציר — שסביבו העצם זזה",
          "הוא עוצר את כל התנועה",
          "הוא מחליף את השריר",
        ],
        correct: 1,
        hint: "בלי מפרק, העצם לא יכולה להתכופף.",
        explain:
          "המפרק הוא הציר. העצם זזה סביבו כמו דלת סביב ציר, והשריר מספק את המשיכה.",
      },
      {
        prompt: "למה לימוד האנטומיה עזר ללאונרדו לחשוב על מעוף?",
        options: [
          "כי כנף היא איבר שזז בעזרת שרירים, עצמות ומפרקים",
          "כי אנטומיה מבטלת את האוויר",
          "כי רק ציפורים בלי עצמות יכולות לעוף",
          "כי המפרקים הופכים אור לקול",
        ],
        correct: 0,
        hint: "כנף של ציפור זזה כמו איבר בגוף: יש בה מבנה שמאפשר תנועה.",
        explain:
          "כדי לתכנן כנף, לאונרדו רצה להבין תנועה מבפנים. שרירים, עצמות ומפרקים מסבירים איך איבר זז — ביד, ברגל ובכנף.",
      },
    ],
  },
};


export const BONUS_SCROLL_POINTS = 25;
export const BONUS_RIDDLE_POINTS = 35;
export const FALLBACK_BONUS_POINTS = 25;

export const BONUS_CLUES = [
  {
    id: "scroll-floor-table",
    kind: "scroll",
    u: 0.41,
    v: 0.78,
    title: "מגילה על רצפת הסדנה",
    note: "מצאת מגילה על רצפת הסדנה! +25 נקודות בונוס",
    fact: "לאונרדו השאיר רמזים גם במקומות נמוכים: מתחת לשולחן, ליד רגלי הכיסא, ועל רצפת העץ.",
  },
  {
    id: "scroll-under-bench",
    kind: "scroll",
    u: 0.68,
    v: 0.82,
    title: "מגילה מתחת לשולחן",
    note: "מצאת מגילה מתחת לשולחן העבודה! +25 נקודות בונוס",
    fact: "עין סקרנית מסתכלת למטה. לפעמים הסוד הכי קרוב נמצא ממש מתחת לרגליים.",
  },
  {
    id: "scroll-left-floor",
    kind: "scroll",
    u: 0.19,
    v: 0.74,
    title: "מגילה ליד הקיר",
    note: "מצאת מגילה ליד הקיר השמאלי! +25 נקודות בונוס",
    fact: "לאונרדו אהב להתבונן בכל פינה בחדר — גם ברצפה וגם בצללים ליד הקיר.",
  },
  {
    id: "riddle-high-shelf",
    kind: "riddle",
    u: 0.34,
    v: 0.24,
    title: "חידת מדף גבוה",
    prompt: "מה מחזיק ציפור באוויר כשהכנף דוחפת אוויר?",
    options: ["עילוי", "כתב ראי", "ספומטו", "מראה"],
    correct: 0,
    hint: "האוויר מחזיר דחיפה כלפי מעלה.",
    explain: "עילוי הוא הכוח שמחזיק את הכנף באוויר כשהאוויר נדחף.",
  },
  {
    id: "riddle-ceiling-beam",
    kind: "riddle",
    u: 0.77,
    v: 0.27,
    title: "חידת קורת התקרה",
    prompt: "איזה כוח מושך גוף כלפי מטה?",
    options: ["כבידה", "עילוי", "שבירה", "ספומטו"],
    correct: 0,
    hint: "זה הכוח שגורם לתפוח ליפול.",
    explain: "כוח הכבידה מושך גופים כלפי מטה. מצנח רק מאט את הנפילה.",
  },
  {
    id: "riddle-wall-shelf",
    kind: "riddle",
    u: 0.58,
    v: 0.21,
    title: "חידת מדף הקיר",
    prompt: "איך קוראים בקלות את כתב הראי של לאונרדו?",
    options: ["עם מראה", "עם נר", "עם מים", "בחושך"],
    correct: 0,
    hint: "חפץ שמחזיר תמונה לכיוון הרגיל.",
    explain: "מראה מחזירה את האותיות ההפוכות לכיוון הקריאה הרגיל.",
  },
];

export const FALLBACK_BONUS_QUESTIONS = [
  {
    prompt: "מהו אורניתופטר?",
    options: ["מכונה עם כנפיים מתנפנפות", "סירה", "מראה", "כדור זכוכית"],
    correct: 0,
    explain: "אורניתופטר היא מכונת תעופה שמנסה לעוף בנפנוף כנפיים.",
  },
  {
    prompt: "באיזה כיוון נכתב כתב הראי?",
    options: ["מימין לשמאל", "מלמעלה למטה בלבד", "במעגל", "בלי אותיות"],
    correct: 0,
    explain: "כתב הראי נכתב מימין לשמאל, והאותיות הפוכות.",
  },
  {
    prompt: "למה מצנח רחב מאט נפילה?",
    options: ["הוא מגדיל את התנגדות האוויר", "הוא מבטל כבידה", "הוא הופך לזהב", "הוא מושך ברקים"],
    correct: 0,
    explain: "שטח גדול פוגש יותר אוויר, והנפילה נעשית איטית יותר.",
  },
  {
    prompt: "מהי טכניקת הספומטו?",
    options: ["מעברי אור וצל רכים", "ציור רק בזהב", "הדבקת נוצות", "כתב ראי על הבד"],
    correct: 0,
    explain: "ספומטו מרכך את הגבול בין אור לצל, כמו עשן.",
  },
  {
    prompt: "מה קורה לאור כשהוא נכנס לזכוכית?",
    options: ["הוא מאט ומשנה כיוון", "הוא נעצר לגמרי", "הוא הופך לקול", "הוא נעלם"],
    correct: 0,
    explain: "זוהי שבירת אור: האור מאט בזכוכית ומשנה כיוון.",
  },
  {
    prompt: "מה שריר יכול לעשות לעצם?",
    options: ["רק למשוך", "רק לדחוף", "להפוך לזכוכית", "לצבוע בזהב"],
    correct: 0,
    explain: "שריר מתכווץ ומושך. עצם ומפרק עובדים כמו מנוף.",
  },
  {
    prompt: "למה דומות עצמות ארוכות בזמן תנועה?",
    options: ["למנופים", "למראות", "לחלונות", "למצנחים"],
    correct: 0,
    explain: "העצמות הן מנופים, והמפרקים הם נקודות המשען.",
  },
  {
    prompt: "מה לאונרדו ראה מחלונות טוסקנה?",
    options: ["גבעות וציפורים", "רק קיר", "רק מחברת", "רק מודל אנטומיה"],
    correct: 0,
    explain: "מהחלונות נשקפות גבעות טוסקנה וציפורים מעל העמק.",
  },
  {
    prompt: "למה כתיבה מימין לשמאל התאימה ללאונרדו?",
    options: ["הוא היה שמאלי ולא רצה למרוח דיו", "הוא כתב רק בחושך", "הנייר היה שקוף", "המראה הייתה שבורה"],
    correct: 0,
    explain: "כשמאלי כותב מימין לשמאל, היד לא מורחת את הדיו הרטוב.",
  },
  {
    prompt: "מה קרה בשנת 2000 למצנח של לאונרדו?",
    options: ["הוא נבדק והרעיון עבד", "הוא נעלם", "הוא הפך למטוס", "הוא נבנה מזהב"],
    correct: 0,
    explain: "בשנת 2000 נבדק מצנח הפירמידה והתברר שהרעיון עובד.",
  },
  {
    prompt: "מה פירוש איש אשכולות?",
    options: ["מצטיין באמנות ובמדע", "מצייר רק ענבים", "כותב רק כתב ראי", "בונה רק חלונות"],
    correct: 0,
    explain: "איש אשכולות הוא אדם עם ידע רחב. לאונרדו היה אמן ומדען.",
  },
  {
    prompt: "למה לימוד אנטומיה עזר לחשוב על מעוף?",
    options: ["כנף זזה בעזרת שרירים, עצמות ומפרקים", "אנטומיה מבטלת אוויר", "ציפורים בלי עצמות עפות", "מפרקים הופכים אור לקול"],
    correct: 0,
    explain: "כדי להבין כנף, לאונרדו רצה להבין איך איבר זז מבפנים.",
  },
  {
    prompt: "מה כדור זכוכית יכול לעשות לתמונה?",
    options: ["להגדיל ולהפוך אותה", "להפוך אותה לקול", "למחוק אותה", "לצבוע אותה בזהב"],
    correct: 0,
    explain: "בגלל שבירת האור, כדור זכוכית יכול להגדיל ולהפוך תמונה.",
  },
  {
    prompt: "למה אדם לא עף בנפנוף כנפיים בלי מנוע?",
    options: ["השרירים חלשים ביחס למשקל הגוף", "הכנפיים חייבות להיות מזהב", "האוויר דוחה בני אדם", "ציפורים עפות רק בלילה"],
    correct: 0,
    explain: "שרירי האדם לא מספיק חזקים ביחס למשקל, ולכן צריך מקור כוח אחר.",
  },
  {
    prompt: "מה תפקיד המפרק?",
    options: ["נקודת משען שסביבה העצם זזה", "ייצור דם", "עצירת כל תנועה", "החלפת השריר"],
    correct: 0,
    explain: "המפרק הוא הציר. העצם זזה סביבו כמו דלת סביב ציר.",
  },
  {
    prompt: "למה המחברות של לאונרדו חשובות היום?",
    options: ["הן שומרות תצפיות והמצאות", "הן עשויות מזהב", "אי אפשר לפתוח אותן", "הן כתובות רק במספרים"],
    correct: 0,
    explain: "המחברות משמרות את דרך החשיבה שלו: תצפית, שאלה, סקיצה וניסוי.",
  },
];

const bonusState = {
  collected: new Set(),
  fallbackIndex: 0,
  fallbackSolved: 0,
};

export function resetBonusState() {
  bonusState.collected.clear();
  bonusState.fallbackIndex = 0;
  bonusState.fallbackSolved = 0;
}

export const PROGRESS_STORAGE_KEY = "leonardo360_progress_v1";
const PROGRESS_VERSION = 1;
const MAX_STORED_SCORE = 5000;
let persistEnabled = true;

function storageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (_) {
    return false;
  }
}

function storageRemove(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (_) {
    return false;
  }
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function clampInt(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function uniqueWrongIndexes(raw, optionCount) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  raw.forEach((item) => {
    const index = Number(item);
    if (Number.isInteger(index) && index >= 0 && index < optionCount) seen.add(index);
  });
  return Array.from(seen);
}

function serializeQuestion(question) {
  return {
    solved: Boolean(question?.solved),
    missed: Boolean(question?.missed),
    wrong: Array.from(question?.wrong || []),
    awarded: Math.max(0, Number(question?.awarded) || 0),
  };
}

function emptyInquiryNotes() {
  const notes = {};
  INQUIRY_STATION_IDS.forEach((id) => {
    notes[id] = "";
  });
  return notes;
}

function sanitizeInquiryNote(value) {
  if (typeof value !== "string") return "";
  return value.slice(0, INQUIRY_NOTE_MAX);
}

function serializeInquiryNotes() {
  const notes = emptyInquiryNotes();
  INQUIRY_STATION_IDS.forEach((id) => {
    notes[id] = sanitizeInquiryNote(inquiryNotes[id]);
  });
  return notes;
}

function parseInquiryNotes(raw) {
  const notes = emptyInquiryNotes();
  if (!raw || typeof raw !== "object") return notes;
  INQUIRY_STATION_IDS.forEach((id) => {
    notes[id] = sanitizeInquiryNote(raw[id]);
  });
  return notes;
}

function inquiryNotesHaveText(notes) {
  return INQUIRY_STATION_IDS.some((id) => Boolean(sanitizeInquiryNote(notes?.[id]).trim()));
}

function normalizeStationTab(tab, stationId) {
  if (tab === "questions") return "questions";
  if (tab === "inquiry" && hasInquiryChallenge(stationId)) return "inquiry";
  return "enrichment";
}

export function hasInquiryChallenge(stationId) {
  return INQUIRY_STATION_IDS.includes(stationId) && Boolean(STATION_CONTENT[stationId]?.inquiry);
}

function serializeStation(id) {
  const station = progress.get(id);
  if (!station) {
    return {
      currentIndex: 0,
      tab: "enrichment",
      enrichmentOpened: false,
      questions: Array.from({ length: QUESTIONS_PER_STATION }, () => serializeQuestion(emptyQuestionState())),
    };
  }
  return {
    currentIndex: clampInt(station.currentIndex, 0, QUESTIONS_PER_STATION - 1, 0),
    tab: normalizeStationTab(station.tab, id),
    enrichmentOpened: Boolean(station.enrichmentOpened),
    questions: station.questions.map(serializeQuestion),
  };
}

function serializeProgress() {
  const stations = {};
  STATION_IDS.forEach((id) => {
    stations[id] = serializeStation(id);
  });
  return {
    version: PROGRESS_VERSION,
    score: Math.max(0, Number(score) || 0),
    unlockAnnounced: Boolean(unlockAnnounced),
    windowUnlocked: score >= MIN_SCORE_TO_UNLOCK,
    stations,
    bonus: {
      collected: Array.from(bonusState.collected),
      fallbackIndex: Math.max(0, Number(bonusState.fallbackIndex) || 0),
      fallbackSolved: Math.max(0, Number(bonusState.fallbackSolved) || 0),
    },
    inquiryNotes: serializeInquiryNotes(),
  };
}

function parseQuestion(raw, optionCount) {
  if (!raw || typeof raw !== "object") return null;
  const solved = Boolean(raw.solved);
  const missed = Boolean(raw.missed);
  const wrong = uniqueWrongIndexes(raw.wrong, optionCount);
  const awarded = isFiniteNumber(raw.awarded) ? Math.max(0, raw.awarded) : 0;
  return { solved, missed, wrong: new Set(wrong), awarded };
}

function parseStation(raw, stationId) {
  if (!raw || typeof raw !== "object") return null;
  const content = STATION_CONTENT[stationId];
  if (!content || !Array.isArray(raw.questions) || raw.questions.length !== QUESTIONS_PER_STATION) {
    return null;
  }
  const questions = [];
  for (let i = 0; i < QUESTIONS_PER_STATION; i += 1) {
    const optionCount = content.questions[i]?.options?.length || 0;
    const parsed = parseQuestion(raw.questions[i], optionCount);
    if (!parsed) return null;
    questions.push(parsed);
  }
  return {
    currentIndex: clampInt(raw.currentIndex, 0, QUESTIONS_PER_STATION - 1, 0),
    tab: normalizeStationTab(raw.tab, stationId),
    enrichmentOpened: Boolean(raw.enrichmentOpened),
    questions,
  };
}

function parseBonus(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (!Array.isArray(raw.collected)) return null;
  const known = new Set(BONUS_CLUES.map((clue) => clue.id));
  const collected = [];
  raw.collected.forEach((id) => {
    if (typeof id === "string" && known.has(id) && !collected.includes(id)) collected.push(id);
  });
  return {
    collected,
    fallbackIndex: clampInt(raw.fallbackIndex, 0, 10000, 0),
    fallbackSolved: clampInt(raw.fallbackSolved, 0, 10000, 0),
  };
}

function parseSavedProgress(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (raw.version !== PROGRESS_VERSION) return null;
  if (!isFiniteNumber(raw.score) || raw.score < 0 || raw.score > MAX_STORED_SCORE) return null;
  if (!raw.stations || typeof raw.stations !== "object") return null;

  const stations = {};
  for (const id of STATION_IDS) {
    const parsed = parseStation(raw.stations[id], id);
    if (!parsed) return null;
    stations[id] = parsed;
  }

  const bonus = parseBonus(raw.bonus);
  if (!bonus) return null;

  return {
    score: raw.score,
    unlockAnnounced: Boolean(raw.unlockAnnounced),
    stations,
    bonus,
    inquiryNotes: parseInquiryNotes(raw.inquiryNotes),
  };
}

function savedProgressHasActivity(data) {
  if (!data) return false;
  if (data.score > 0) return true;
  if (data.bonus.collected.length > 0) return true;
  if (data.bonus.fallbackSolved > 0 || data.bonus.fallbackIndex > 0) return true;
  if (inquiryNotesHaveText(data.inquiryNotes)) return true;
  return STATION_IDS.some((id) =>
    data.stations[id].questions.some((question) => question.solved || question.missed || question.wrong.size > 0)
  );
}

function savedProgressShouldToast(data) {
  if (!data) return false;
  if (data.score > 0) return true;
  if (data.bonus.collected.length > 0) return true;
  if (inquiryNotesHaveText(data.inquiryNotes)) return true;
  return STATION_IDS.some((id) => data.stations[id].questions.some((question) => question.solved));
}

export function saveProgress() {
  if (!persistEnabled) return false;
  return storageSet(PROGRESS_STORAGE_KEY, JSON.stringify(serializeProgress()));
}

export function clearSavedProgress() {
  return storageRemove(PROGRESS_STORAGE_KEY);
}

export function restoreSavedProgress() {
  const rawText = storageGet(PROGRESS_STORAGE_KEY);
  if (!rawText) return { restored: false, showToast: false };

  let parsedJson = null;
  try {
    parsedJson = JSON.parse(rawText);
  } catch (_) {
    clearSavedProgress();
    return { restored: false, showToast: false };
  }

  const data = parseSavedProgress(parsedJson);
  if (!data || !savedProgressHasActivity(data)) {
    if (!data) clearSavedProgress();
    return { restored: false, showToast: false };
  }

  persistEnabled = false;
  try {
    progress.clear();
    resetBonusState();
    score = data.score;
    unlockAnnounced = data.unlockAnnounced || data.score >= MIN_SCORE_TO_UNLOCK;
    STATION_IDS.forEach((id) => {
      progress.set(id, data.stations[id]);
    });
    data.bonus.collected.forEach((id) => bonusState.collected.add(id));
    bonusState.fallbackIndex = data.bonus.fallbackIndex;
    bonusState.fallbackSolved = data.bonus.fallbackSolved;
    inquiryNotes = parseInquiryNotes(data.inquiryNotes);
  } finally {
    persistEnabled = true;
  }

  saveProgress();
  return { restored: true, showToast: savedProgressShouldToast(data) };
}

export function isBonusCollected(id) {
  return bonusState.collected.has(id);
}

export function collectedBonusCount() {
  return bonusState.collected.size;
}

export function allBonusCluesCollected() {
  return bonusState.collected.size >= BONUS_CLUES.length;
}

export function collectBonusClue(id) {
  if (bonusState.collected.has(id)) return { already: true, points: 0 };
  const clue = BONUS_CLUES.find((item) => item.id === id);
  if (!clue) return { already: true, points: 0 };
  if (clue.kind === "scroll") {
    bonusState.collected.add(id);
    addScore(BONUS_SCROLL_POINTS);
    saveProgress();
    return { already: false, points: BONUS_SCROLL_POINTS, clue };
  }
  return { already: false, points: 0, clue, needsAnswer: true };
}

export function answerBonusRiddle(id, choiceIndex) {
  const clue = BONUS_CLUES.find((item) => item.id === id);
  if (!clue || clue.kind !== "riddle") return { correct: false, points: 0 };
  if (bonusState.collected.has(id)) return { already: true, correct: true, points: 0, explain: clue.explain };
  if (choiceIndex === clue.correct) {
    bonusState.collected.add(id);
    addScore(BONUS_RIDDLE_POINTS);
    saveProgress();
    return { correct: true, points: BONUS_RIDDLE_POINTS, explain: clue.explain, hint: clue.hint };
  }
  return { correct: false, points: 0, penalty: 0, hint: clue.hint };
}

export function needsFallbackBonus() {
  return allQuestionsSolved() && allBonusCluesCollected() && score < MIN_SCORE_TO_UNLOCK;
}

export function currentFallbackQuestion() {
  if (!FALLBACK_BONUS_QUESTIONS.length) return null;
  return FALLBACK_BONUS_QUESTIONS[bonusState.fallbackIndex % FALLBACK_BONUS_QUESTIONS.length];
}

export function answerFallbackBonus(choiceIndex) {
  const question = currentFallbackQuestion();
  if (!question) return { correct: false, points: 0 };
  if (choiceIndex === question.correct) {
    addScore(FALLBACK_BONUS_POINTS);
    bonusState.fallbackSolved += 1;
    bonusState.fallbackIndex += 1;
    saveProgress();
    return { correct: true, points: FALLBACK_BONUS_POINTS, explain: question.explain };
  }
  return { correct: false, points: 0, penalty: 0, hint: "נסו תשובה אחרת — אין כאן הורדת נקודות." };
}

export function bonusDiscoveryMessage(needed) {
  return `חסרות לך עוד ${needed} נקודות לפתיחת החלון! חפש רמזי בונוס חבויים על רצפת החדר, מתחת לשולחן ועל המדפים — כל גילוי מעניק נקודות בונוס!`;
}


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
let inquiryNotes = emptyInquiryNotes();

function emptyQuestionState() {
  return { solved: false, missed: false, wrong: new Set(), awarded: 0 };
}

function ensureStation(id) {
  if (!progress.has(id)) {
    progress.set(id, {
      currentIndex: 0,
      tab: "enrichment",
      enrichmentOpened: false,
      questions: Array.from({ length: QUESTIONS_PER_STATION }, emptyQuestionState),
    });
  }
  return progress.get(id);
}

export function getScore() {
  return score;
}

export function getStationContent(id) {
  return STATION_CONTENT[id];
}

export function getStationState(id) {
  return ensureStation(id);
}

export function solvedQuestionCount() {
  let n = 0;
  progress.forEach((station) => {
    station.questions.forEach((question) => {
      if (question.solved) n += 1;
    });
  });
  return n;
}

export function solvedStationCount() {
  let n = 0;
  STATION_IDS.forEach((id) => {
    if (isStationSolved(id)) n += 1;
  });
  return n;
}

export function solvedCount() {
  return solvedStationCount();
}

export function isStationSolved(id) {
  const station = progress.get(id);
  if (!station) return false;
  return station.questions.every((question) => question.solved);
}

export function isSolved(id) {
  return isStationSolved(id);
}

export function isWindowUnlocked() {
  return score >= MIN_SCORE_TO_UNLOCK;
}

export function pointsNeededToUnlock() {
  return Math.max(0, MIN_SCORE_TO_UNLOCK - score);
}

export function remainingQuestions() {
  return Math.max(0, TOTAL_QUESTIONS - solvedQuestionCount());
}

export function allQuestionsSolved() {
  return solvedQuestionCount() >= TOTAL_QUESTIONS;
}

export function needsScoreRecovery() {
  return allQuestionsSolved() && score < MIN_SCORE_TO_UNLOCK;
}

export function addScore(points) {
  const gain = Math.max(0, Number(points) || 0);
  score += gain;
  saveProgress();
  return score;
}

export function deductScore(points) {
  const cost = Math.max(0, Number(points) || 0);
  score = Math.max(0, score - cost);
  saveProgress();
  return score;
}

export function resetQuiz() {
  progress.clear();
  score = 0;
  unlockAnnounced = false;
  inquiryNotes = emptyInquiryNotes();
  resetBonusState();
  clearSavedProgress();
}

export function getInquiryNote(stationId) {
  if (!hasInquiryChallenge(stationId)) return "";
  return sanitizeInquiryNote(inquiryNotes[stationId]);
}

export function setInquiryNote(stationId, value) {
  if (!hasInquiryChallenge(stationId)) return "";
  inquiryNotes[stationId] = sanitizeInquiryNote(value);
  saveProgress();
  return inquiryNotes[stationId];
}

export function getInquiryNotes() {
  return serializeInquiryNotes();
}

export function hasInquiryNotes() {
  return inquiryNotesHaveText(inquiryNotes);
}

export function formatInquiryNotesForCopy() {
  const titles = {
    pyramid: "המצנח",
    flight: "מכונת התעופה",
    anatomy: "האנטומיה",
  };
  return INQUIRY_STATION_IDS.map((id) => {
    const note = sanitizeInquiryNote(inquiryNotes[id]).trim();
    if (!note) return "";
    return `${titles[id] || id}:\n${note}`;
  })
    .filter(Boolean)
    .join("\n\n");
}

export function consumeUnlockAnnouncement() {
  if (!isWindowUnlocked() || unlockAnnounced) return false;
  unlockAnnounced = true;
  saveProgress();
  return true;
}

export function setStationTab(id, tab) {
  const station = ensureStation(id);
  station.tab = normalizeStationTab(STATION_TABS.has(tab) ? tab : "enrichment", id);
  if (station.tab === "enrichment") station.enrichmentOpened = true;
  saveProgress();
  return station.tab;
}

export function setCurrentQuestionIndex(id, index) {
  const station = ensureStation(id);
  const next = Math.max(0, Math.min(QUESTIONS_PER_STATION - 1, Number(index) || 0));
  station.currentIndex = next;
  saveProgress();
  return station.currentIndex;
}

export function firstUnsolvedQuestionIndex(id) {
  const station = ensureStation(id);
  const index = station.questions.findIndex((question) => !question.solved);
  return index === -1 ? QUESTIONS_PER_STATION - 1 : index;
}

export function recoverMissedQuestions() {
  let resetCount = 0;
  STATION_IDS.forEach((id) => {
    const station = ensureStation(id);
    station.questions.forEach((question, index) => {
      if (question.missed || !question.solved) {
        station.questions[index] = emptyQuestionState();
        resetCount += 1;
      }
    });
    if (resetCount && station.questions.some((question) => !question.solved)) {
      station.currentIndex = firstUnsolvedQuestionIndex(id);
      station.tab = "questions";
    }
  });
  if (resetCount === 0) {
    STATION_IDS.forEach((id) => {
      const station = ensureStation(id);
      station.questions = Array.from({ length: QUESTIONS_PER_STATION }, emptyQuestionState);
      station.currentIndex = 0;
      station.tab = "questions";
    });
    resetCount = TOTAL_QUESTIONS;
  }
  saveProgress();
  return resetCount;
}

export function titleForScore(total) {
  if (total >= 540) return "מאסטר לאונרדו";
  if (total >= 400) return "מהנדס הרנסאנס";
  return "שוליית הגאון";
}

function currentQuestion(item) {
  const content = STATION_CONTENT[item.id];
  const station = ensureStation(item.id);
  return content.questions[station.currentIndex];
}

export function renderQuizCard(item, els) {
  const content = STATION_CONTENT[item.id];
  const station = ensureStation(item.id);
  const question = currentQuestion(item);
  const state = station.questions[station.currentIndex];
  const solvedInStation = station.questions.filter((entry) => entry.solved).length;

  els.cardKicker.textContent = item.kicker;
  els.cardTitle.textContent = item.title;
  els.cardBody.textContent = item.body;
  els.cardBody.hidden = false;
  els.windowPanel.hidden = true;
  if (els.bonusPanel) els.bonusPanel.hidden = true;
  els.stationTools.hidden = false;
  els.recoveryPanel.hidden = true;

  const inquiryAvailable = hasInquiryChallenge(item.id);
  if (station.tab === "inquiry" && !inquiryAvailable) station.tab = "enrichment";
  const showEnrichment = station.tab === "enrichment";
  const showInquiry = station.tab === "inquiry";
  const showQuestions = station.tab === "questions";

  els.tabEnrichment.classList.toggle("is-active", showEnrichment);
  els.tabQuestions.classList.toggle("is-active", showQuestions);
  els.tabEnrichment.setAttribute("aria-selected", String(showEnrichment));
  els.tabQuestions.setAttribute("aria-selected", String(showQuestions));
  els.tabQuestions.textContent = `❓ שאלות (${solvedInStation}/${QUESTIONS_PER_STATION})`;
  if (els.tabInquiry) {
    els.tabInquiry.hidden = !inquiryAvailable;
    els.tabInquiry.classList.toggle("is-active", showInquiry);
    els.tabInquiry.setAttribute("aria-selected", String(showInquiry));
  }

  els.enrichmentPanel.hidden = !showEnrichment;
  if (els.inquiryPanel) els.inquiryPanel.hidden = !showInquiry;
  els.quizPanel.hidden = !showQuestions;
  els.cardQuestion.hidden = !showQuestions;
  els.cardBody.hidden = showInquiry;
  if (els.questionProgressRow) els.questionProgressRow.hidden = !showQuestions;

  els.enrichmentTitle.textContent = content.enrichment.title;
  els.enrichmentIntro.textContent = content.enrichment.intro;
  els.enrichmentList.innerHTML = "";
  content.enrichment.bullets.forEach((html) => {
    const li = document.createElement("li");
    li.innerHTML = html;
    els.enrichmentList.appendChild(li);
  });

  els.questionProgress.textContent = `שאלה ${station.currentIndex + 1} מתוך ${QUESTIONS_PER_STATION}`;
  els.questionDots.innerHTML = "";
  station.questions.forEach((entry, index) => {
    const dot = document.createElement("span");
    dot.className = "question-dot";
    if (entry.solved) dot.classList.add("is-solved");
    else if (index === station.currentIndex) dot.classList.add("is-current");
    dot.setAttribute("aria-hidden", "true");
    els.questionDots.appendChild(dot);
  });

  els.cardQuestion.textContent = question.prompt;
  els.quizOptions.innerHTML = "";
  els.quizFeedback.hidden = true;
  els.quizFeedback.textContent = "";
  els.quizFeedback.classList.remove("is-wrong-feedback");
  els.quizExplain.hidden = !state.solved;
  els.quizExplain.textContent = state.solved ? question.explain : "";
  els.btnNextQuestion.hidden = !(state.solved && station.currentIndex < QUESTIONS_PER_STATION - 1);
  els.btnOpenEnrichment.hidden = !showQuestions;

  if (els.inquiryPanel && inquiryAvailable) {
    const inquiry = content.inquiry;
    if (els.inquiryTitle) els.inquiryTitle.textContent = inquiry.title;
    if (els.inquiryPrompts) {
      els.inquiryPrompts.innerHTML = "";
      inquiry.prompts.forEach((prompt) => {
        const li = document.createElement("li");
        li.textContent = prompt;
        els.inquiryPrompts.appendChild(li);
      });
    }
    if (els.inquiryNotebook) {
      const stationChanged = els.inquiryNotebook.dataset.stationId !== item.id;
      if (stationChanged || document.activeElement !== els.inquiryNotebook) {
        els.inquiryNotebook.value = getInquiryNote(item.id);
      }
      els.inquiryNotebook.dataset.stationId = item.id;
    }
  }

  question.options.forEach((label, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.dataset.index = String(index);
    btn.textContent = label;
    if (state.solved) {
      btn.disabled = true;
      if (index === question.correct) btn.classList.add("is-correct");
    } else if (state.wrong.has(index)) {
      btn.disabled = true;
      btn.classList.add("is-wrong");
    }
    els.quizOptions.appendChild(btn);
  });
}

export function answerQuestion(item, choiceIndex) {
  const station = ensureStation(item.id);
  const question = currentQuestion(item);
  const state = station.questions[station.currentIndex];

  if (state.solved) {
    return {
      alreadySolved: true,
      correct: true,
      points: 0,
      penalty: 0,
      solvedNow: false,
      stationSolved: isStationSolved(item.id),
    };
  }

  if (choiceIndex === question.correct) {
    const points = state.missed ? POINTS_CORRECT_RETRY : POINTS_CORRECT_FIRST;
    state.solved = true;
    state.awarded = points;
    addScore(points);
    saveProgress();
    return {
      alreadySolved: false,
      correct: true,
      points,
      penalty: 0,
      solvedNow: true,
      explain: question.explain,
      stationSolved: isStationSolved(item.id),
      hasNext: station.currentIndex < QUESTIONS_PER_STATION - 1,
    };
  }

  state.missed = true;
  state.wrong.add(choiceIndex);
  const before = score;
  deductScore(POINTS_WRONG);
  saveProgress();
  const penalty = before - score;
  return {
    alreadySolved: false,
    correct: false,
    points: 0,
    penalty,
    solvedNow: false,
    hint: question.hint,
    stationSolved: false,
  };
}

export function renderWindowCard(els) {
  const unlocked = isWindowUnlocked();
  const needed = pointsNeededToUnlock();
  els.cardKicker.textContent = unlocked ? "החלון פתוח" : "הדרך החוצה";
  els.cardTitle.textContent = unlocked ? "פתיחת החלון וקפיצה!" : "החלון נעול";
  els.cardBody.textContent = unlocked
    ? "צברתם לפחות 400 נקודות. עכשיו אפשר לפתוח את החלון המקושת ולקפוץ עם המצנח הפירמידלי של לאונרדו. אפשר גם להמשיך לענות על שאלות כדי להגיע עד 600."
    : bonusDiscoveryMessage(needed);
  els.cardBody.hidden = false;
  els.cardQuestion.hidden = false;
  els.cardQuestion.textContent = unlocked
    ? "מוכנים לקפוץ מעל גבעות טוסקנה?"
    : "לחצו על נקודות הזהב בחדר, קראו את העשרת הידע, ענו על השאלות ואספו ניקוד.";
  els.stationTools.hidden = true;
  els.enrichmentPanel.hidden = true;
  if (els.inquiryPanel) els.inquiryPanel.hidden = true;
  if (els.tabInquiry) els.tabInquiry.hidden = true;
  els.quizPanel.hidden = true;
  els.windowPanel.hidden = false;
  if (els.bonusPanel) els.bonusPanel.hidden = true;
  els.recoveryPanel.hidden = true;
  els.btnLaunch.hidden = !unlocked;
  els.btnLaunch.textContent = "פתיחת החלון וקפיצה!";
}

export function renderRecoveryCard(els) {
  els.cardKicker.textContent = "עוד הזדמנות";
  els.cardTitle.textContent = "החלון עדיין נעול";
  els.cardBody.textContent = bonusDiscoveryMessage(pointsNeededToUnlock());
  els.cardBody.hidden = false;
  els.cardQuestion.hidden = true;
  els.stationTools.hidden = true;
  els.enrichmentPanel.hidden = true;
  if (els.inquiryPanel) els.inquiryPanel.hidden = true;
  if (els.tabInquiry) els.tabInquiry.hidden = true;
  els.quizPanel.hidden = true;
  els.windowPanel.hidden = true;
  if (els.bonusPanel) els.bonusPanel.hidden = true;
  els.recoveryPanel.hidden = false;
}
