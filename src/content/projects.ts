/**
 * Every project on the site, in one place, in both languages.
 *
 * WHY ONE FILE
 * The old site spread this across a 279-line Projects.tsx that opened with
 * seventy import statements. Adding a project meant touching imports, an array
 * and a card component; adding a language would have meant touching all three
 * again. Here a project is a record, and the components only decide how to draw
 * one.
 *
 * WHAT THE ORDER MEANS
 * This array is the running order of the site, and it is not chronological. It
 * is what a recruiter should see first, which is the work someone else depends
 * on. See docs/DESIGN.md for the four questions that ranked it.
 */
import type { Entry } from './types';

export const projects: Entry[] = [
  {
    id: 'kiryat-ata',
    name: 'Kiryat Ata Transport',
    meta: 'A. Keren Psagot · Python optimiser · Fastify · PostgreSQL · TypeScript · Capacitor',
    status: 'production',
    buckets: ['running', 'all'],
    summary: {
      en: 'A planning pipeline and a dispatch system for a real municipal operation: 461 children, 30 vehicles, 53 institutions, two directions a day. Drivers and escorts work from an Android and iPhone app, parents get a private page that tells them when to step out, and the municipality sees every route without seeing a child’s details.',
      he: 'צינור תכנון ומערכת מוקד למערך עירוני אמיתי: 461 ילדים, 30 רכבים, 53 מוסדות, שני כיוונים ביום. נהגים ומלוות עובדים מאפליקציה לאנדרואיד ולאייפון, הורים מקבלים דף פרטי שאומר להם מתי לצאת, והעירייה רואה כל מסלול בלי לראות פרטים של ילד.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Every child must be carried exactly once — not twice, and never zero times. A duplicate is visible on the board; a child with no ride is not.',
          he: 'כל ילד חייב להיות מוסע בדיוק פעם אחת — לא פעמיים, ולעולם לא אפס. כפילות נראית בלוח; ילד בלי הסעה לא.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'The optimiser constraints, the API, and the offline-first driver screen that keeps working through a dead spot.',
          he: 'מגבלות האופטימייזר, ה-API, ומסך הנהג שממשיך לעבוד גם בשטח מת.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'More than 1,600 checks in 39 suites · every planning rule re-verified on every plan, 0 failing · the morning plan solves in 4 seconds instead of 57, and gives the same plan every run.',
          he: 'יותר מ-1,600 בדיקות ב-39 חבילות · כל מגבלת תכנון נבדקת מחדש על כל תוכנית, 0 כשלים · תכנון הבוקר נפתר ב-4 שניות במקום 57, ונותן אותה תוכנית בכל הרצה.',
        },
      },
    ],
  },
  {
    id: 'shikum-psagot',
    name: 'Shikum Psagot',
    meta: 'A. Keren Psagot · taxi coordination for Ministry of Defense patients',
    status: 'production',
    buckets: ['running', 'all'],
    summary: {
      en: 'A taxi-coordination platform for Ministry of Defense rehabilitation patients — getting them to hospital treatment, and letting them recover from home. Built with one of my developers; a full-time dispatcher runs it every day.',
      he: 'פלטפורמת תיאום מוניות למטופלי שיקום של משרד הביטחון — להביא אותם לטיפול בבית החולים, ולאפשר להם להשתקם מהבית. נבנתה יחד עם אחד המתכנתים שלי; סדרן במשרה מלאה מפעיל אותה כל יום.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'A missed ride is a missed treatment. Coordination has to hold up on the day, not on average.',
          he: 'נסיעה שהוחמצה היא טיפול שהוחמץ. התיאום חייב להחזיק ביום עצמו, לא בממוצע.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'Product and architecture, written together with one of my developers. I lead the team that runs it.',
          he: 'מוצר וארכיטקטורה, נכתב יחד עם אחד המתכנתים שלי. אני מוביל את הצוות שמפעיל את זה.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'In daily operational use, coordinating real patient rides.',
          he: 'בשימוש תפעולי יומי, מתאם נסיעות אמיתיות של מטופלים.',
        },
      },
    ],
  },
  {
    id: 'psagot-bi',
    name: 'Psagot BI',
    meta: 'A. Keren Psagot · internal financial reporting',
    status: 'production',
    buckets: ['running', 'all'],
    summary: {
      en: 'The internal business-intelligence system for A. Keren Psagot: one live financial picture of the whole business, broad enough to scan in a minute and deep enough to act on. Built so the management team decides forward — where the money sits, what it is doing, and what the next move should be.',
      he: 'מערכת ה-BI הפנימית של א.קרן פסגות: תמונה פיננסית חיה אחת של כל העסק, רחבה מספיק לסריקה של דקה ועמוקה מספיק כדי לפעול לפיה. נבנתה כדי שההנהלה תחליט קדימה — איפה הכסף יושב, מה הוא עושה, ומה הצעד הבא.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'A dashboard that is wrong once is never trusted again. The numbers have to reconcile against the source every time, not most of the time.',
          he: 'דשבורד שטועה פעם אחת לא זוכה לאמון שוב. המספרים חייבים להתאים למקור כל פעם, לא ברוב הפעמים.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'I built it for our management team, so when a number looks wrong I hear about it the same day, and fix it.',
          he: 'בניתי את זה לצוות ההנהלה שלנו, כך שכשמספר נראה לא נכון אני שומע על זה באותו יום, ומתקן.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'The management team uses it for real financial decisions.',
          he: 'ההנהלה משתמשת בה להחלטות כספיות אמיתיות.',
        },
      },
    ],
  },
  {
    id: 'trip-intake',
    name: 'Bus Trip Intake',
    meta: 'A. Keren Psagot · Python · Flask · Claude API · WhatsApp Cloud API · Microsoft Graph · ElevenLabs',
    status: 'production',
    buckets: ['running', 'all'],
    summary: {
      en: 'How the bus department takes an order. A client writes by email or on WhatsApp; Claude reads the thread and its attachments into a draft; the client confirms on a form, signs the terms on screen, and the order leaves as an import file for the dispatch system. A WhatsApp bot collects price requests, a voice agent answers the phone, and clients can pay by card.',
      he: 'איך מחלקת האוטובוסים מקבלת הזמנה. לקוח כותב במייל או ב-WhatsApp; Claude קורא את השרשור והקבצים המצורפים לטיוטה; הלקוח מאשר בטופס, חותם על התנאים במסך, וההזמנה יוצאת כקובץ ייבוא למערכת הסידור. בוט WhatsApp אוסף בקשות מחיר, סוכנת קולית עונה לטלפון, ואפשר לשלם בכרטיס אשראי.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'A language model reading customer email must never be able to act on it. Claude only fills fields in a fixed schema; every value then passes the same validation as a human on the form, and nothing it writes can approve, price or send.',
          he: 'מודל שפה שקורא מייל של לקוח לעולם לא אמור לפעול לפיו. Claude רק ממלא שדות בסכימה קבועה; כל ערך עובר את אותה ולידציה כמו אדם בטופס, ושום דבר שהוא כותב לא יכול לאשר, לתמחר או לשלוח.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'Built by a developer on my team, under my lead. I took over its development in November 2026.',
          he: 'נבנה על ידי מתכנת בצוות שלי, בהובלתי. מנובמבר 2026 אני ממשיך את הפיתוח שלו בעצמי.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'The department takes real orders through it · 657 tests, with a fake Claude and a fake mailbox so they run offline.',
          he: 'המחלקה מקבלת דרכה הזמנות אמיתיות · 657 בדיקות, עם Claude מדומה ותיבת דואר מדומה כך שהן רצות בלי רשת.',
        },
      },
    ],
  },
  {
    id: 'hasaot-website',
    name: 'hasaot.co.il',
    meta: 'A. Keren Psagot · React · TypeScript · three.js · FastAPI · PostgreSQL',
    status: 'production',
    buckets: ['running', 'all'],
    summary: {
      en: 'The company’s public website. The home page is one continuous 3D bus ride told by scrolling: past the services, through the fleet, down a map of the country, and up to the order button. The other pages share the same look.',
      he: 'האתר הציבורי של החברה. עמוד הבית הוא נסיעת אוטובוס רציפה בתלת-ממד שמתקדמת עם הגלילה: דרך השירותים, הצי ומפת הארץ, ועד כפתור ההזמנה. שאר העמודים באותו מראה.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'A 3D page still has to work as a website: real text for search engines, a lighter version for phones, and a still version for anyone who prefers no motion.',
          he: 'עמוד בתלת-ממד עדיין צריך לעבוד כאתר: טקסט אמיתי למנועי חיפוש, גרסה קלה לטלפון, וגרסה ללא תנועה למי שמעדיף.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'The new look and the 3D ride, built in December 2026. The platform and the page texts are shared work with the team.',
          he: 'המראה החדש והנסיעה בתלת-ממד, שנבנו בדצמבר 2026. הפלטפורמה והטקסטים הם עבודה משותפת עם הצוות.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'Live, and the way new customers find the company.',
          he: 'באוויר, והדרך שבה לקוחות חדשים מוצאים את החברה.',
        },
      },
    ],
    links: { live: 'https://hasaot.co.il' },
  },
  {
    id: 'magani',
    name: 'Magani',
    meta: 'React · TypeScript · Node · Neon PostgreSQL · Drizzle · Cloudinary',
    status: 'production',
    buckets: ['running', 'all'],
    summary: {
      en: 'An order-management system for a business making handmade appreciation shields. A public gallery and request form, and a password-protected admin side that turns a request into an order.',
      he: 'מערכת ניהול הזמנות לעסק שמייצר מגני הוקרה בעבודת יד. גלריה ציבורית וטופס בקשה, וצד ניהול מוגן בסיסמה שהופך בקשה להזמנה.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'A request is not an order. Keeping those two apart in the schema is what stops a form submission becoming a commitment nobody agreed to.',
          he: 'בקשה אינה הזמנה. ההפרדה בין השניים בסכימה היא מה שמונע ממשלוח טופס להפוך להתחייבות שאף אחד לא אישר.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'All of it — schema, API, both front ends, image pipeline and the deploy.',
          he: 'הכל — סכימה, API, שני הממשקים, צינור התמונות והפריסה.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'A real client uses it. The seed script refuses to run against a database that already has data.',
          he: 'לקוח אמיתי משתמש בה. סקריפט הזריעה מסרב לרוץ מול מסד שכבר יש בו נתונים.',
        },
      },
    ],
  },
  {
    id: 'manisr',
    name: 'Manisr',
    meta: 'Built at Asaf Media · React · TypeScript · Node · PostgreSQL',
    status: 'live',
    buckets: ['running', 'all'],
    summary: {
      en: 'A food-sharing platform connecting people with extra food to people who need it. Authentication, meal uploads, reservations and live chat.',
      he: 'פלטפורמת שיתוף מזון שמחברת בין מי שיש לו עודפים למי שצריך. אימות, העלאת מנות, הזמנות וצ׳אט חי.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Chat that survives a reconnect without losing a message or showing it twice.',
          he: 'צ׳אט ששורד ניתוק בלי לאבד הודעה ובלי להציג אותה פעמיים.',
        },
      },
      { k: 'WHAT I OWN', v: { en: 'Full stack — schema, API and UI.', he: 'פול-סטאק — סכימה, API וממשק.' } },
      { k: 'CONTEXT', v: { en: 'Built during my internship at Asaf Media, Feb–Apr 2025. My first project for a real organisation.', he: 'נבנה במהלך ההתמחות באסף מדיה, פברואר–אפריל 2025. הפרויקט הראשון שלי עבור ארגון אמיתי.' } },
      { k: 'EVIDENCE', v: { en: 'Live, with a video walkthrough.', he: 'חי, עם סרטון הדגמה.' } },
    ],
    links: {
      live: 'https://manisr.onrender.com',
      code: 'https://github.com/Galomer310/ManisR-frontend',
      video: 'https://youtu.be/xZTdfzBigZU',
    },
  },
  {
    id: 'offroad-portfolio',
    name: 'Off-road Portfolio',
    meta: 'TypeScript · three.js · Rapier · Web Audio · Express · PostgreSQL',
    status: 'live',
    buckets: ['running', 'all'],
    summary: {
      en: 'My portfolio as a place you drive through: a small desert, an off-road buggy, and a stop for every part of my work. It has a playground, a guestbook, a daily lap board and four original pieces of music.',
      he: 'הפורטפוליו שלי כמקום שנוסעים בו: מדבר קטן, באגי שטח, ותחנה לכל חלק בעבודה שלי. יש בו מגרש משחקים, ספר אורחים, לוח הקפות יומי וארבע יצירות מוזיקה מקוריות.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Making the car feel soft without letting it roll over. The body sway is drawn on top of the physics, so it looks loose and still drives steadily.',
          he: 'לגרום לרכב להרגיש רך בלי שיתהפך. התנודה של המרכב מצוירת מעל הפיזיקה, כך שהוא נראה משוחרר ועדיין נוסע יציב.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'All of it. Every model is built in code and the music is generated in the browser.',
          he: 'הכל. כל המודלים נבנים בקוד, והמוזיקה נוצרת בדפדפן.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'Live, with open code. A test drives a real browser and measures the sound that comes out.',
          he: 'באוויר, עם קוד פתוח. בדיקה מפעילה דפדפן אמיתי ומודדת את הצליל שיוצא.',
        },
      },
    ],
    links: {
      live: 'https://gal-omer-offroad.onrender.com',
      code: 'https://github.com/Galomer310/gal-omer-offroad',
    },
  },
  {
    id: 'investments',
    name: 'Investments',
    meta: 'Formerly Stock Tracker · TypeScript · Express · Neon PostgreSQL · React · Redux',
    status: 'live',
    buckets: ['running', 'all'],
    summary: {
      en: 'A social investing game. Each player runs up to three virtual portfolios at real market prices, writes down why they made every trade, and is ranked, followed and measured against the S&P 500 and the Nasdaq, with monthly leagues in the Arena. It began as my bootcamp final project and has been rebuilt since.',
      he: 'משחק השקעות חברתי. כל שחקן מנהל עד שלושה תיקים וירטואליים במחירי שוק אמיתיים, כותב למה ביצע כל עסקה, ומדורג, נעקב ונמדד מול S&P 500 והנאסד״ק, עם ליגות חודשיות בזירה. התחיל כפרויקט הגמר שלי בבוטקמפ ונבנה מחדש מאז.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'A fair return. Daily portfolio values are rebuilt from the trades themselves, and capital a player is given as a reward is kept out of the performance index, so nobody climbs the board by being topped up.',
          he: 'תשואה הוגנת. ערכי התיק היומיים נבנים מחדש מהעסקאות עצמן, והון שהשחקן מקבל כפרס לא נכנס למדד הביצועים, כך שאף אחד לא מטפס בדירוג כי מילאו לו את הקופה.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'The product spec, the performance engine and most of the API and app. The Arena and the current design were built by a partner on the project.',
          he: 'אפיון המוצר, מנוע הביצועים ורוב ה-API והאפליקציה. את הזירה ואת העיצוב הנוכחי בנה שותף לפרויקט.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: '375 backend tests. Trades execute at the server’s own quote; any price a client sends is ignored.',
          he: '375 בדיקות בצד השרת. עסקאות מתבצעות במחיר שהשרת עצמו מושך; מחיר שהלקוח שולח נזרק.',
        },
      },
    ],
    links: {
      live: 'https://stocktrack-frontend-u3br.onrender.com',
      code: 'https://github.com/Galomer310/StockTracker-backend',
    },
  },
  {
    id: 'trip-planner',
    name: 'Trip Planner',
    meta: 'Python · Flask · SQLite · ReportLab',
    status: 'live',
    buckets: ['running', 'all'],
    summary: {
      en: 'An internal planning tool: around 1,100 lines of Flask with authentication, sessions, a SQLite store and PDF generation.',
      he: 'כלי תכנון פנימי: כ-1,100 שורות Flask עם אימות, סשנים, אחסון ב-SQLite ויצירת PDF.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Generating a document someone will print, from data that is still being edited.',
          he: 'לייצר מסמך שמישהו יידפיס, מתוך נתונים שעדיין נערכים.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: { en: 'All of it, in Python — where I learned web development outside JavaScript.', he: 'הכל, בפייתון — כאן למדתי פיתוח ווב מחוץ ל-JavaScript.' },
      },
      { k: 'EVIDENCE', v: { en: 'In use. Happy to walk through it.', he: 'בשימוש. אשמח להדגים.' } },
    ],
  },
  {
    id: 'taxi-pricer',
    name: 'Taxi Pricer',
    meta: 'Python · pandas · Excel',
    status: 'live',
    buckets: ['running', 'all'],
    summary: {
      en: 'Automates a monthly pricing rulebook out of a spreadsheet: removes rides that never happened, applies three pricing schemes, and exports an audit-friendly report.',
      he: 'מבצע אוטומציה של ספר כללי תמחור חודשי מתוך גיליון: מסיר נסיעות שלא התרחשו, מחיל שלוש שיטות תמחור, ומייצא דוח שאפשר לבקר.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Ghost rides — rows that look like work and were not. Finding them is the whole value; the arithmetic is the easy part.',
          he: 'נסיעות רפאים — שורות שנראות כמו עבודה ולא היו. למצוא אותן זה כל הערך; החשבון הוא החלק הקל.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: { en: 'All of it, and the rules file the operator edits themselves.', he: 'הכל, וגם קובץ הכללים שהמפעיל עורך בעצמו.' },
      },
      {
        k: 'EVIDENCE',
        v: { en: 'Runs monthly against real billing data.', he: 'רץ חודשית מול נתוני חיוב אמיתיים.' },
      },
    ],
  },
  {
    id: 'near-me',
    name: 'Near Me',
    meta: 'React · TypeScript · Google Maps API · i18n',
    status: 'live',
    buckets: ['running', 'all'],
    summary: {
      en: 'Find the nearest petrol station, shop or gym anywhere in the world. Mobile-first, multi-language, live map and a business-type selector.',
      he: 'למצוא את תחנת הדלק, החנות או חדר הכושר הקרובים — בכל מקום בעולם. מובייל-פירסט, רב-לשוני, מפה חיה ובורר סוגי עסק.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Multi-language over a map that is itself localised, on a phone, over a slow connection.',
          he: 'רב-לשוניות מעל מפה שבעצמה מתורגמת, בטלפון, על חיבור איטי.',
        },
      },
      { k: 'WHAT I OWN', v: { en: 'Frontend and the map integration.', he: 'הפרונטאנד ושילוב המפה.' } },
      { k: 'EVIDENCE', v: { en: 'Live on GitHub Pages.', he: 'חי ב-GitHub Pages.' } },
    ],
    links: {
      live: 'https://galomer310.github.io/Near-Me/',
      code: 'https://github.com/Galomer310/Near-Me',
      video: 'https://youtu.be/QBBOSC56Hco',
    },
  },
  {
    id: 'weekend-warrior',
    name: 'Weekend Warrior',
    meta: 'TypeScript · Express · Drizzle · PostgreSQL · React · three.js · Capacitor',
    status: 'private',
    buckets: ['all'],
    summary: {
      en: 'A private app for two off-road riders: the bikes, the gear, maintenance due by distance or by date, and the documents that go with them. A 3D garage shows each rider’s bike and gear, a test ride runs on three motocross tracks, and on a trip each rider sees the other on a topographic map.',
      he: 'אפליקציה פרטית לשני רוכבי שטח: האופנועים, הציוד, טיפולים שמגיעים לפי קילומטרים או לפי תאריך, והמסמכים שהולכים איתם. במוסך תלת-ממדי מופיעים האופנוע והציוד של כל רוכב, נסיעת מבחן רצה על שלושה מסלולי מוטוקרוס, ובטיול כל רוכב רואה את השני על מפה טופוגרפית.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Two users still deserve real security. Every uploaded file and VIN is encrypted with AES-256-GCM and bound to its own row, so a value copied to another record will not open; photos are re-encoded to strip their location.',
          he: 'גם לשני משתמשים מגיעה אבטחה אמיתית. כל קובץ שעולה וכל מספר שלדה מוצפנים ב-AES-256-GCM וקשורים לשורה שלהם, כך שערך שמועתק לרשומה אחרת לא נפתח; תמונות מקודדות מחדש כדי להסיר מהן את המיקום.',
        },
      },
      {
        k: 'WHAT I OWN',
        v: {
          en: 'All of it, from the spec to the 3D garage.',
          he: 'הכל, מהאפיון ועד המוסך התלת-ממדי.',
        },
      },
      {
        k: 'EVIDENCE',
        v: {
          en: 'Built and tested stage by stage, with nearly 200 tests and the database ones in CI. The Android app is written and not yet released. Private code — happy to walk through it.',
          he: 'נבנה ונבדק שלב אחר שלב, עם כמעט 200 בדיקות, ובדיקות המסד רצות ב-CI. אפליקציית האנדרואיד כתובה ועוד לא שוחררה. קוד פרטי — אשמח להדגים.',
        },
      },
    ],
  },
  {
    id: 'scrapers',
    name: 'Web Scrapers',
    meta: 'Python · Selenium · BeautifulSoup · BrightData · Docker · AWS',
    status: 'internship',
    buckets: ['running', 'all'],
    summary: {
      en: 'Automated scrapers built during a two-month startup internship, with proxy rotation through BrightData, containerised and deployed. The first time my code ran on someone else’s schedule.',
      he: 'סורקי אתרים אוטומטיים שנבנו בהתמחות של חודשיים בסטארטאפ, עם רוטציית פרוקסי דרך BrightData, בקונטיינרים ובפריסה. בפעם הראשונה הקוד שלי רץ לפי לוח זמנים של מישהו אחר.',
    },
    facts: [
      {
        k: 'WHY IT IS HARD',
        v: {
          en: 'Sites change their markup, sometimes specifically to block scrapers, so the work is as much maintenance as it is writing code.',
          he: 'אתרים משנים את ה-markup שלהם, לפעמים במיוחד כדי לחסום סורקים, כך שהעבודה היא תחזוקה לא פחות משהיא כתיבת קוד.',
        },
      },
      { k: 'WHAT I OWN', v: { en: 'The scrapers, the proxy layer and the container.', he: 'הסורקים, שכבת הפרוקסי והקונטיינר.' } },
      { k: 'EVIDENCE', v: { en: 'Private — happy to walk through it.', he: 'פרטי — אשמח להדגים.' } },
    ],
  },
  {
    id: 'recipe-finder',
    name: 'Recipe Finder',
    meta: 'React · Redux · Spoonacular API',
    status: 'live',
    buckets: ['all'],
    summary: {
      en: 'Enter what is in the fridge, get something to cook. Ingredient search, dietary filters and pagination over a third-party API.',
      he: 'מזינים מה יש במקרר ומקבלים מה לבשל. חיפוש לפי מרכיבים, סינון תזונתי ועימוד מעל API חיצוני.',
    },
    facts: [
      { k: 'WHY IT IS HARD', v: { en: 'Paginating an API that does not paginate well.', he: 'עימוד מעל API שלא באמת תומך בעימוד.' } },
      { k: 'WHAT I OWN', v: { en: 'Full stack.', he: 'פול-סטאק.' } },
      { k: 'EVIDENCE', v: { en: 'Live, with a video walkthrough.', he: 'חי, עם סרטון הדגמה.' } },
    ],
    links: {
      live: 'https://recipe-finder-frontend-wzop.onrender.com',
      code: 'https://github.com/Galomer310/recipe_finder_frontend',
      video: 'https://www.youtube.com/watch?v=iE7zy6EqTCw',
    },
  },
  {
    id: 'story-sharing',
    name: 'Story Sharing',
    meta: 'React · Redux · Node · PostgreSQL',
    status: 'live',
    buckets: ['all'],
    summary: {
      en: 'A social platform for writing, sharing and reading stories.',
      he: 'פלטפורמה חברתית לכתיבה, שיתוף וקריאה של סיפורים.',
    },
    facts: [
      { k: 'WHY IT IS HARD', v: { en: 'Modelling authorship and visibility in the schema.', he: 'מידול בעלות על תוכן ונראות בסכימה.' } },
      { k: 'WHAT I OWN', v: { en: 'Full stack.', he: 'פול-סטאק.' } },
      { k: 'EVIDENCE', v: { en: 'Live, with a video walkthrough.', he: 'חי, עם סרטון הדגמה.' } },
    ],
    links: {
      live: 'https://story-sharing-site.onrender.com',
      code: 'https://github.com/Galomer310/Story_Sharing',
      video: 'https://www.youtube.com/watch?v=n3H7QsP6v_0',
    },
  },
  {
    id: 'earlier',
    name: 'Earlier work',
    meta: 'Trivia Game · Night Out · Currency Converter · Robot Scientist',
    status: 'archive',
    buckets: ['all'],
    summary: {
      en: 'Four smaller builds from my bootcamp. I keep them here because they are where I started.',
      he: 'ארבעה פרויקטים קטנים מהבוטקמפ. אני משאיר אותם כאן כי מכאן התחלתי.',
    },
    facts: [
      {
        k: 'WHY THEY ARE HERE',
        v: { en: 'They show where I started, and how much I have learned since.', he: 'הם מראים מאיפה התחלתי, וכמה למדתי מאז.' },
      },
      { k: 'WHAT I OWN', v: { en: 'All of them, solo.', he: 'את כולם, לבד.' } },
      { k: 'EVIDENCE', v: { en: 'All still reachable.', he: 'כולם עדיין נגישים.' } },
    ],
  },
];
