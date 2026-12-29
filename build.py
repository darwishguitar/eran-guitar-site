# Eran Levy – guitar teacher site (Hebrew, RTL). Static, premium, accessible, SEO-ready.
# Change DOMAIN when the real domain is connected; PHONE/GA_ID live in config.js.
import os, json, datetime, html
DOMAIN = 'https://eran-gitara.netlify.app'
OUT = os.path.dirname(os.path.abspath(__file__)) + '/site'
TODAY = datetime.date.today().isoformat()
NAME = 'ערן לוי – מורה לגיטרה'
os.makedirs(OUT + '/articles', exist_ok=True)

LOGO = '''<svg viewBox="0 0 64 64" aria-hidden="true" width="40" height="40"><circle cx="32" cy="32" r="30" fill="none" stroke="#d4af37" stroke-width="2.5"/><path d="M22 46c-6-6-4-14 2-16 3-1 4-4 4-7l14-14 4 4-14 14c-3 0-6 1-7 4-2 6-10 8-16 2" fill="#d4af37"/><circle cx="27" cy="38" r="3" fill="#0d0d0f"/></svg>'''

HEAD = '''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{ogtype}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}"><meta property="og:image" content="https://www.darwishguitar.com/og-image.jpg"><meta property="og:locale" content="he_IL">
<meta name="theme-color" content="#0d0d0f">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700;900&family=Heebo:wght@300;400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
<script src="/config.js"></script>
{ld}
</head>
<body>
<a class="skip" href="#main">דילוג לתוכן הראשי</a>
<header class="top"><div class="wrap bar">
<a class="brand" href="/" aria-label="ערן לוי – דף הבית">''' + LOGO + '''<span><b>ערן לוי</b><small>מורה לגיטרה · 30+ שנות ניסיון</small></span></a>
<nav aria-label="ניווט ראשי"><a href="/#lessons">שיעורים</a><a href="/nagen.html">🎸 נגן עכשיו</a><a href="/galeria.html">גלריה</a><a href="/articles/">מאמרים</a><a href="/#faq">שאלות</a><a href="/#contact" class="btn sm">לשיעור ניסיון</a></nav>
</div></header>
<main id="main">
'''
FOOT = '''</main>
<footer class="foot"><div class="wrap">
<p class="fb">''' + LOGO + ''' <b>ערן לוי – מורה לגיטרה</b></p>
<p>שיעורי גיטרה פרטיים לילדים, נוער ומבוגרים · אקוסטית · חשמלית · קלאסית · גיטרה מזרחית ואתנית</p>
<p>📍 רמת גן, דקות מתחנת הרכבת · שיעורים גם אונליין</p>
<nav aria-label="קישורים משפטיים"><a href="/negishut.html">הצהרת נגישות</a> · <a href="/pratiyut.html">מדיניות פרטיות</a> · <a href="/takanon.html">תקנון</a> · <a href="/articles/">מאמרים</a> · <a href="/nagen.html">גיטרה וירטואלית</a> · <a href="/efektim.html">מולטי אפקט</a> · <a href="/tirgul.html">תרגול אקורדים</a> · <a href="/akordim.html">טבלת אקורדים</a> · <a href="/galeria.html">גלריה</a> · <a href="/videos.html">סרטונים</a> · <a href="/sitemap.xml">מפת אתר</a></nav>
<p class="mut">© <span id="yr"></span> ערן לוי. כל הזכויות שמורות.</p>
</div></footer>
<a class="wa" id="wa" href="#" target="_blank" rel="noopener" aria-label="שליחת הודעת וואטסאפ לערן"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.9 5.2c2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z"/></svg><span>וואטסאפ</span></a>
<button class="a11y-btn" id="a11yBtn" aria-expanded="false" aria-controls="a11yPanel" aria-label="תפריט נגישות"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="4" r="2" fill="#fff"/><path d="M4 8h16v2h-5v12h-2v-6h-2v6H9V10H4z" fill="#fff"/></svg></button>
<div class="a11y" id="a11yPanel" role="dialog" aria-label="אפשרויות נגישות" hidden>
<button data-a="big">הגדלת טקסט</button><button data-a="small">הקטנת טקסט</button><button data-a="contrast">ניגודיות גבוהה</button><button data-a="light">רקע בהיר</button>
<button data-a="links">הדגשת קישורים</button><button data-a="font">גופן קריא</button><button data-a="still">עצירת אנימציות</button><button data-a="reset">איפוס</button>
<a href="/negishut.html">הצהרת נגישות</a></div>
<script src="/site.js"></script>
</body></html>
'''

def page(path, title, desc, body, ld=None, ogtype='website'):
    url = DOMAIN + ('/' if path == 'index.html' else '/' + path.replace('index.html', ''))
    lds = ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + '</script>' for x in (ld or []))
    open(OUT + '/' + path, 'w', encoding='utf-8').write(HEAD.format(title=html.escape(title), desc=html.escape(desc), url=url, ld=lds, ogtype=ogtype) + body + FOOT)
    return url

# ---------- articles ----------
ARTS = [
 ('first-guitar', 'איזו גיטרה לקנות למתחילים? המדריך המלא לפני שקונים',
  'קלאסית, אקוסטית או חשמלית? מה חשוב באמת בגיטרה ראשונה, כמה כדאי להשקיע ואילו טעויות לא לעשות.',
  [('קודם כל – מה אתם רוצים לנגן?', 'השאלה הראשונה היא לא המחיר, אלא המוזיקה. מי שאוהב שירי מדורה ופופ ישראלי יתחבר לגיטרה אקוסטית. מי שחולם על רוק ובלוז – לחשמלית. ילדים צעירים ומי שאוהב מוזיקה קלאסית או ספרדית – גיטרה קלאסית עם מיתרי ניילון, רכים לאצבעות.'),
   ('מה חשוב בגיטרה ראשונה', 'גובה מיתרים נמוך (אקשן) – כדי שלא יכאב ללחוץ; מיתרים שמחזיקים כיוון; גודל שמתאים לגוף. גיטרה זולה מדי שלא מחזיקה כיוון היא הסיבה מספר אחת שמתחילים מוותרים.'),
   ('כמה להשקיע?', 'לא צריך את הגיטרה הכי יקרה, אבל כדאי להימנע מהזולות ביותר. גיטרה בינונית ממותג מוכר, שעברה כיוון בחנות, תשרת אתכם שנים. לפני שקונים – תתייעצו איתי, אני שמח לעזור לבחור.'),
   ('טעויות נפוצות', 'לקנות גיטרה גדולה מדי לילד; לקנות חשמלית בלי מגבר; לא לבדוק את גובה המיתרים; לקנות ברשת בלי לנסות. גיטרה טובה מרגישה נוח מהרגע הראשון.')],
  [('האם אפשר להתחיל על גיטרה חשמלית?', 'כן. חשמלית קלה יותר ללחיצה, ואם הסגנון שאתם אוהבים הוא רוק – זה דווקא יכול להחזיק את המוטיבציה.'), ('באיזה גיל אפשר להתחיל?', 'בדרך כלל מגיל 6–7 עם גיטרה קלאסית בגודל מותאם.')]),
 ('how-long', 'כמה זמן לוקח ללמוד לנגן בגיטרה?',
  'ציפיות ריאליות מהמורה: מה אפשר לנגן אחרי חודש, שלושה חודשים ושנה – ואיך מתקדמים מהר יותר.',
  [('החודש הראשון', 'אקורדים בסיסיים, מעברים פשוטים ושיר ראשון שלם. האצבעות כואבות קצת – זה טבעי ועובר.'),
   ('שלושה חודשים', 'מעברי אקורדים זורמים, מקצבי פריטה, כמה שירים מוכרים ותחילת קריאת טאבים.'),
   ('שנה', 'ברה, סולמות, אלתור ראשוני ונגינה עם אחרים. מי שמתאמן בעקביות כבר מנגן בחברה בביטחון.'),
   ('הסוד: עקביות ולא כמות', 'עשרים דקות ביום עדיפות על שעתיים פעם בשבוע. בשיעורים אני בונה לכל תלמיד תוכנית אימון קצרה שמתאימה לו.')],
  [('אפשר ללמוד לבד מיוטיוב?', 'אפשר להתחיל, אבל מורה חוסך הרגלים שגויים שקשה לתקן אחר כך ומתאים את הקצב אליכם.'), ('כמה שיעורים בשבוע?', 'לרוב שיעור אחד בשבוע ותרגול קצר בבית.')]),
 ('kids-lessons', 'שיעורי גיטרה לילדים – באיזה גיל ואיך שומרים על ההנאה',
  'מתי ילד מוכן לגיטרה, איזו גיטרה מתאימה לו, ואיך הופכים את התרגול לכיף ולא למטלה.',
  [('מתי להתחיל', 'רוב הילדים מוכנים בין 6 ל-8: יש מספיק כוח באצבעות וריכוז לשיעור קצר. לפני זה – משחקי קצב ושירה.'),
   ('גיטרה בגודל הנכון', 'גיטרה קלאסית בגודל 1/2 או 3/4 עם מיתרי ניילון. גיטרה גדולה מדי מתסכלת.'),
   ('איך שומרים על המוטיבציה', 'שירים שהילד אוהב, הצלחות קטנות בכל שיעור, ומחמאות אמיתיות. אני מלמד דרך השירים שהילד מכיר.'),
   ('תפקיד ההורים', 'לא לנדנד – לעודד. חמש דקות של "תנגן לי מה למדת" עושות יותר מכל תזכורת.')],
  [('כמה זמן נמשך שיעור לילד?', 'לרוב 30–45 דקות, לפי הגיל והריכוז.'), ('צריך לדעת לקרוא תווים?', 'לא. מתחילים מאקורדים ושירים, והתווים מגיעים בהמשך.')]),
 ('acoustic-electric-classical', 'גיטרה אקוסטית, חשמלית או קלאסית – מה ההבדל?',
  'השוואה פשוטה בין שלושת סוגי הגיטרות: צליל, נוחות, מחיר ולמי כל אחת מתאימה.',
  [('קלאסית', 'מיתרי ניילון, צליל חם ורך, צוואר רחב. מצוינת לילדים, למוזיקה ספרדית וקלאסית ולמי שרוצה בסיס טכני חזק.'),
   ('אקוסטית', 'מיתרי מתכת, צליל חזק וברור. הבחירה הטבעית לשירי פופ, רוק אקוסטי וליווי שירה.'),
   ('חשמלית', 'מיתרים דקים וקלים ללחיצה, צריכה מגבר. מאפשרת אינסוף צלילים – מבלוז ועד רוק כבד.'),
   ('אז מה לבחור?', 'את מה שמתאים למוזיקה שאתם אוהבים. כל מה שלומדים על אחת עובר לשנייה.')],
  [('אפשר לעבור מסוג לסוג?', 'בהחלט. האקורדים והמבנה זהים, רק התחושה שונה.'), ('איזו הכי קלה למתחילים?', 'לחיצה – החשמלית; צליל בלי ציוד נוסף – האקוסטית או הקלאסית.')]),
 ('daily-practice', 'איך להתאמן בגיטרה 15 דקות ביום ולהתקדם באמת',
  'תוכנית אימון יומית קצרה: חימום, אקורדים, מקצב ושיר – בדיוק מה שתלמידים מצליחים לעמוד בו.',
  [('דקות 1–3: חימום', 'תרגילי אצבעות פשוטים על כל המיתרים, לאט ובניקיון.'),
   ('דקות 4–8: מעברי אקורדים', 'שני אקורדים, מעבר הלוך-חזור, עם מטרונום איטי. מהירות מגיעה מניקיון.'),
   ('דקות 9–12: מקצב', 'מקצב פריטה אחד בכל שבוע עד שהוא יושב לבד ביד.'),
   ('דקות 13–15: שיר', 'לסיים במשהו שכיף לנגן. זה מה שמחזיר אתכם לגיטרה מחר.')],
  [('מה אם אין לי 15 דקות?', 'גם 5 דקות ביום עדיפות על כלום. העיקר הרצף.'), ('האם צריך מטרונום?', 'כן, יש אפליקציות חינמיות. הוא המורה השקט שלכם בבית.')]),
 ('oriental-guitar', 'גיטרה מזרחית ואתנית – הצליל של המזרח על שישה מיתרים',
  'סולמות מזרחיים, מקאמים, קישוטים ומקצבים – איך מביאים את הצליל של המזרח התיכון לגיטרה.',
  [('מה מיוחד בצליל', 'הסולמות המזרחיים – כמו חיג׳אז – והקישוטים העדינים יוצרים צבע שאי אפשר לטעות בו.'),
   ('איך מתחילים', 'סולם חיג׳אז אחד, מקצב בסיסי אחד ומנגינה קצרה. משם בונים אלתור.'),
   ('ניסיון מהבמה', 'ערן מופיע שנים עם מוזיקה אינסטרומנטלית אתנית, ומביא לשיעורים את הטכניקות שעובדות באמת על הבמה.'),
   ('למי זה מתאים', 'לגיטריסטים בכל רמה שרוצים להרחיב את השפה המוזיקלית שלהם.')],
  [('צריך גיטרה מיוחדת?', 'לא. מתחילים על כל גיטרה; בהמשך אפשר לחקור כיוונים מיוחדים.'), ('זה מתאים למתחילים?', 'כן, עם בסיס של כמה חודשי נגינה.')]),
]

for slug, title, desc, secs, faq in ARTS:
    body = '<article class="wrap art"><p class="crumbs"><a href="/">דף הבית</a> › <a href="/articles/">מאמרים</a></p><h1>' + title + '</h1><p class="lead">' + desc + '</p>'
    body += ''.join('<h2>' + h + '</h2><p>' + p + '</p>' for h, p in secs)
    body += '<h2>שאלות נפוצות</h2>' + ''.join('<details><summary>' + q + '</summary><p>' + a + '</p></details>' for q, a in faq)
    body += '<aside class="cta"><h2>רוצים להתחיל לנגן?</h2><p>שיעור ראשון של היכרות – נבין יחד מה אתם אוהבים ונבנה תוכנית.</p><a class="btn" href="/#contact">לתיאום שיעור ניסיון</a></aside>'
    body += '<nav class="more" aria-label="מאמרים נוספים"><h2>עוד מאמרים</h2><ul>' + ''.join('<li><a href="/articles/' + s + '.html">' + t + '</a></li>' for s, t, *_ in ARTS if s != slug) + '</ul></nav></article>'
    url = DOMAIN + '/articles/' + slug + '.html'
    ld = [{'@context': 'https://schema.org', '@type': 'Article', 'headline': title, 'description': desc, 'inLanguage': 'he-IL', 'datePublished': TODAY, 'dateModified': TODAY,
           'author': {'@type': 'Person', 'name': 'ערן לוי'}, 'mainEntityOfPage': url},
          {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]},
          {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'דף הבית', 'item': DOMAIN + '/'}, {'@type': 'ListItem', 'position': 2, 'name': 'מאמרים', 'item': DOMAIN + '/articles/'}, {'@type': 'ListItem', 'position': 3, 'name': title, 'item': url}]}]
    page('articles/' + slug + '.html', title + ' | ערן לוי', desc, body, ld, 'article')

page('articles/index.html', 'מאמרים על לימוד גיטרה | ערן לוי – מורה לגיטרה', 'מדריכים וטיפים מהמורה: בחירת גיטרה ראשונה, תרגול יומי, שיעורים לילדים, גיטרה מזרחית ועוד.',
     '<section class="wrap art"><h1>מאמרים וטיפים</h1><p class="lead">מה שלמדתי ביותר מ-30 שנה של נגינה והוראה – בכתב.</p><div class="cards">' +
     ''.join('<a class="card" href="/articles/' + s + '.html"><h2>' + t + '</h2><p>' + d + '</p><span>לקריאה ←</span></a>' for s, t, d, *_ in ARTS) + '</div></section>')

CITIES = [
 ('ramat-gan', 'רמת גן', 'השיעורים מתקיימים כאן, ברמת גן, דקות הליכה מתחנת הרכבת.'),
 ('givatayim', 'גבעתיים', 'מגבעתיים זו נסיעה קצרה ממש – אוטובוס או אופניים, ואתם בשיעור.'),
 ('tel-aviv', 'תל אביב', 'מתל אביב מגיעים ברכבת בכמה דקות, בלי לחפש חניה.'),
 ('bnei-brak', 'בני ברק', 'מבני ברק זו קפיצה קצרה – ברכבת, באוטובוס או ברגל.'),
 ('petah-tikva', 'פתח תקווה', 'מפתח תקווה מגיעים ברכבת או ברכב תוך זמן קצר.'),
 ('kiryat-ono', 'קריית אונו', 'מקריית אונו הדרך לרמת גן קצרה ונוחה.'),
 ('or-yehuda', 'אור יהודה', 'מאור יהודה מגיעים לרמת גן בנסיעה קצרה.'),
 ('holon', 'חולון', 'מחולון מגיעים ברכבת או באוטובוס, ומי שמעדיף – לומד אונליין.'),
 ('bat-yam', 'בת ים', 'מבת ים יש קו רכבת ישיר לאזור, ואפשר גם שיעורים אונליין.'),
 ('rishon-lezion', 'ראשון לציון', 'מראשון לציון מגיעים ברכבת, או לומדים אונליין מהבית.'),
 ('herzliya', 'הרצליה', 'מהרצליה הרכבת מביאה אתכם לרמת גן במהירות.'),
 ('ramat-hasharon', 'רמת השרון', 'מרמת השרון זו נסיעה קצרה, ואפשר גם אונליין.'),
 ('hod-hasharon', 'הוד השרון', 'מהוד השרון אפשר להגיע ברכבת או ברכב, או ללמוד אונליין.'),
 ('kfar-saba', 'כפר סבא', 'מכפר סבא מגיעים ברכבת, ומי שנוח לו – לומד אונליין.'),
 ('raanana', 'רעננה', 'מרעננה מגיעים ברכב או בתחבורה ציבורית, או לומדים אונליין.'),
 ('rosh-haayin', 'ראש העין', 'מראש העין מגיעים ברכבת לרמת גן, ואפשר גם אונליין.'),
]
LOCAL = {'ramat-gan': 'ברמת גן עצמה אפשר להגיע ברגל מרוב השכונות – מרמת חן, מהבורסה, מנחלת גנים ומקריית קריניצי. תלמידים רבים באים ישר אחרי בית הספר או העבודה.', 'givatayim': 'הרבה תלמידים מגבעתיים מגיעים אחרי בית הספר, בדרך הביתה. השכונות בורוכוב, שינקין וקריית יוסף נמצאות ממש ליד רמת גן.', 'tel-aviv': 'תלמידים מתל אביב מגיעים מרכבת השלום, מרכז ושבט ההגנה ומסיימים שיעור בלי פקקים. לעובדי הבורסה ומגדלי עזריאלי זה כמעט על הדרך.', 'bnei-brak': 'לתלמידים מבני ברק נוח לשלב שיעור באמצע היום. יש שעות גמישות גם לבוקר ולערב, ושיעורים לילדים ולמבוגרים.', 'petah-tikva': 'מפתח תקווה – משכונות כפר גנים, אם המושבות וקריית אריה – מגיעים בקו הרכבת הקלה האדומה ישר לרמת גן, בלי לחפש חניה.', 'kiryat-ono': 'מקריית אונו ומגני תקווה הנסיעה לרמת גן קצרה מאוד. הרבה משפחות מהאזור שולחות שני ילדים באותו יום, בזה אחר זה.', 'or-yehuda': 'מאור יהודה ומיהוד יש גישה מהירה לרמת גן דרך כביש 461. מתאים מאוד לתלמידים שרוצים שיעור קבוע פעם בשבוע.', 'holon': 'מחולון מגיעים ברכבת מתחנת חולון-וולפסון או בקווי אוטובוס ישירים. מי שמעדיף לחסוך את הנסיעה – לומד אונליין באותה איכות.', 'bat-yam': 'מבת ים יש רכבת קלה (הקו האדום) עד רמת גן. תלמידים מבת ים בוחרים לא פעם שילוב: שיעור פרונטלי פעם בחודש ואונליין בשאר.', 'rishon-lezion': 'מראשון לציון – מהמערב, מנחלת יהודה או מהמרכז – הרכבת מגיעה לאזור תוך כחצי שעה. אונליין חוסך את הנסיעה לגמרי.', 'herzliya': 'מהרצליה הרכבת מגיעה לתל אביב ולרמת גן במהירות. תלמידים רבים מהרצליה פיתוח לומדים אונליין בערב, אחרי העבודה.', 'ramat-hasharon': 'מרמת השרון זו נסיעה של רבע שעה בערך. מתאים במיוחד לנוער שרוצה לנגן רוק, בלוז או גיטרה חשמלית.', 'hod-hasharon': 'מהוד השרון יש רכבת דרך תחנת הוד השרון-סוקולוב. כדאי לתאם שעה שמתאימה לרכבת, או ללמוד אונליין מהבית.', 'kfar-saba': 'תלמידים מכפר סבא בוחרים לרוב בשיעורים אונליין עם מפגש פרונטלי מדי פעם. כך לומדים קבוע בלי נסיעות כל שבוע.', 'raanana': 'מרעננה הדרך לרמת גן עוברת בכביש 4 או בכביש החוף. הרבה מבוגרים מרעננה לומדים אונליין בערב – זה נוח ויעיל.', 'rosh-haayin': 'מראש העין יש רכבת ישירה לאזור תל אביב. גם תלמידים מאלעד ומשוהם לומדים כך, פרונטלי או אונליין.'}
for c, n, how in CITIES:
    others = ' · '.join('<a href="/' + c2 + '.html">' + n2 + '</a>' for c2, n2, _ in CITIES if c2 != c)
    body = ('<article class="wrap art"><p class="crumbs"><a href="/">דף הבית</a> › שיעורי גיטרה ב' + n + '</p><h1>שיעורי גיטרה ב' + n + ' – ערן לוי</h1>'
      '<p class="lead">מחפשים מורה לגיטרה ב' + n + '? ערן לוי, מוזיקאי עם יותר מ-30 שנה על הבמה, מלמד גיטרה לילדים, נוער ומבוגרים. ' + how + '</p>'
      '<h2>מה לומדים</h2><ul><li>גיטרה אקוסטית, חשמלית וקלאסית</li><li>מתחילים מאפס ועד מתקדמים</li><li>שירים שאתם אוהבים, מקצב, אקורדים וסולואים</li><li>גיטרה מזרחית ואתנית – הסגנון שערן מופיע איתו בעולם</li></ul>'
      '<h2>למה ערן</h2><p>ערן הוא הגיטריסט של Darwish Guitar – הרכב אינסטרומנטלי ים-תיכוני עם 7 אלבומים וסינגלים מקוריים והופעות ברחבי העולם. בשיעור הוא מביא את מה שעובד באמת על הבמה, בסבלנות ובגובה העיניים.</p>'
      '<h2>איך מגיעים</h2><p>' + how + ' השיעורים ברמת גן, דקות מתחנת הרכבת. אפשר גם ללמוד אונליין בשיחת וידאו.</p><p>' + LOCAL[c] + '</p>'
      '<details><summary>יש שיעור ניסיון?</summary><p>כן. מתאמים בוואטסאפ, נפגשים, ובונים יחד תוכנית.</p></details>'
      '<details><summary>מאיזה גיל?</summary><p>בדרך כלל מגיל 6–7, ואין גיל עליון.</p></details>'
      '<aside class="cta"><h2>לשיעור ניסיון</h2><a class="btn" href="/#contact">לתיאום בוואטסאפ</a></aside>'
      '<nav class="more" aria-label="ערים נוספות"><h2>שיעורי גיטרה בערים נוספות</h2><p>' + others + '</p></nav></article>')
    url = DOMAIN + '/' + c + '.html'
    ldc = [{'@context': 'https://schema.org', '@type': 'Service', 'name': 'שיעורי גיטרה ב' + n, 'serviceType': 'שיעורי גיטרה פרטיים', 'areaServed': {'@type': 'City', 'name': n},
            'provider': {'@type': 'Person', 'name': 'ערן לוי', 'url': DOMAIN + '/'}, 'url': url},
           {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'דף הבית', 'item': DOMAIN + '/'}, {'@type': 'ListItem', 'position': 2, 'name': 'שיעורי גיטרה ב' + n, 'item': url}]}]
    page(c + '.html', 'שיעורי גיטרה ב' + n + ' | מורה לגיטרה ערן לוי – 30+ שנות ניסיון', 'מורה לגיטרה ב' + n + ' והסביבה: שיעורים פרטיים לילדים ומבוגרים, אקוסטית, חשמלית וגיטרה מזרחית. ' + how, body, ldc)

# ---------- home ----------
LESSONS = [('🎸', 'מאפס למאה', 'מהאקורד הראשון ועד נגינה חופשית – שיעור אישי 1:1, בקצב שלכם.'),
           ('🧒', 'ילדים ונוער', 'שיעורים חווייתיים דרך השירים שהם אוהבים, בקצב שלהם.'),
           ('🎼', 'מבוגרים שחוזרים לנגן', 'אף פעם לא מאוחר. מחזירים את הביטחון ואת ההנאה.'),
           ('⚡', 'גיטרה חשמלית', 'רוק, בלוז וסאונד – טכניקה, סולואים ועבודה עם מגבר.'),
           ('🌙', 'גיטרה מזרחית ואתנית', 'סולמות המזרח, קישוטים ומקצבים – מהבמה אל השיעור.'),
           ('💻', 'שיעורים אונליין', 'אותה איכות מכל מקום, בשיחת וידאו.')]
FAQ = [('צריך ניסיון קודם?', 'לא. רוב התלמידים מתחילים מאפס, ואני בונה את הדרך מהשיעור הראשון.'),
       ('מאיזה גיל אפשר להתחיל?', 'בדרך כלל מגיל 6–7, ואין גיל עליון.'),
       ('צריך גיטרה לפני השיעור הראשון?', 'לא חובה. אשמח לעזור לבחור גיטרה מתאימה.'),
       ('יש שיעורים אונליין?', 'כן, שיעורים בשיחת וידאו לכל מי שלא נוח לו להגיע.'),
       ('איך מתאמים שיעור ניסיון?', 'בלחיצה על כפתור הוואטסאפ או בטופס שבתחתית העמוד.')]
home = '''<section class="hero hero2"><div class="wrap hero-in">
<div class="hero-txt"><p class="kicker">שיעור אישי 1:1 · רמת גן ואונליין</p>
<h1>ללמוד גיטרה<br><span>עם מי שחי את הבמה</span></h1>
<p class="lead">ערן לוי, הגיטריסט של Darwish Guitar – 30 שנה על הבמה. שיעורים פרטיים לילדים, נוער ומבוגרים.</p>
<div class="row"><a class="btn" href="#contact">לשיעור ניסיון</a><a class="btn ghost" href="/nagen.html">🎸 לנגן עכשיו בחינם</a></div></div>
<figure class="hero-ph"><img src="/gal/hero-eran.webp" alt="ערן לוי מנגן בגיטרה" width="640" height="640" fetchpriority="high"></figure>
</div></section>
<section id="lessons" class="wrap sec"><h2 class="h">מסלולי לימוד</h2><p class="sub">כל תלמיד מקבל תוכנית משלו – לפי הגיל, הרמה והמוזיקה שהוא אוהב.</p><div class="cards">''' + \
''.join('<div class="card"><div class="ic" aria-hidden="true">' + i + '</div><h3>' + t + '</h3><p>' + d + '</p></div>' for i, t, d in LESSONS) + '''</div></section>
<section class="wrap sec"><div class="cta"><h2>מתרגלים בבית – בחינם</h2><p>גיטרה וירטואלית, ומיקרופון שמקשיב ומתקן.</p><div class="row" style="justify-content:center"><a class="btn" href="/nagen.html">🎸 לנגן עכשיו</a><a class="btn ghost" href="/tirgul.html">🎤 לתרגל עם מיקרופון</a></div></div></section>
<section id="about" class="sec dark"><div class="wrap two"><div><h2 class="h">על ערן</h2>
<p>ערן לוי מנגן ומופיע כבר יותר מ-30 שנה, עם אהבה מיוחדת למוזיקה אינסטרומנטלית אתנית ולצליל של המזרח. את הניסיון הזה, מהבמה ומהאולפן, הוא מביא לכל שיעור.</p>
<p>השיטה פשוטה: מתחילים מהמוזיקה שאתם אוהבים, מתקדמים בצעדים קטנים ובטוחים, ונהנים מכל שלב. בלי לחץ, בלי שיעורי בית מתישים – עם הרבה סבלנות וחיוך.</p>
<a class="btn" href="#contact">בואו נכיר</a></div>
<ul class="why"><li><b>ניסיון של 30+ שנה</b> על הבמה ובהוראה</li><li><b>תוכנית אישית</b> לכל תלמיד</li><li><b>לומדים דרך שירים</b> שאתם אוהבים</li><li><b>כל הסגנונות</b> – מפופ ורוק ועד מזרחית</li><li><b>אונליין או פנים מול פנים</b></li></ul></div></section>
<section class="wrap sec"><h2 class="h">ערן על הבמה – Darwish Guitar</h2><p class="sub">מוזיקה אינסטרומנטלית ים-תיכונית ולבנטינית מקורית: גיטרה, כינור ודרבוקה. זה הניסיון שמגיע לכל שיעור.</p>
<div class="gstrip">''' + ''.join('<a href="/galeria.html"><img src="/gal/eran-' + str(k) + '.webp" alt="ערן לוי בהופעה" loading="lazy"></a>' for k in (2,4,5,9,11,1)) + '''</div><p class="center"><a class="btn ghost" href="/galeria.html">לגלריה ולסרטונים</a></p>
<p class="plat"><a href="https://open.spotify.com/artist/2fUi7XJvG6TqqH43yYyitR" rel="noopener" target="_blank">Spotify</a><a href="https://music.apple.com/gr/artist/darwish-guitar/1749253350" rel="noopener" target="_blank">Apple Music</a><a href="https://www.youtube.com/@DarwishGuitar" rel="noopener" target="_blank">YouTube</a><a href="https://www.instagram.com/darwishguitar" rel="noopener" target="_blank">Instagram</a><a href="https://www.tiktok.com/@darwish.guitar" rel="noopener" target="_blank">TikTok</a><a href="https://www.darwishguitar.com/" rel="noopener" target="_blank">darwishguitar.com</a></p></section>
<section id="where" class="wrap sec"><h2 class="h">איפה לומדים</h2><p class="sub">השיעורים מתקיימים ברמת גן, דקות הליכה מתחנת הרכבת – נוח להגיע מכל גוש דן. מי שרחוק יכול ללמוד אונליין.</p><div class="video" style="margin-bottom:24px"><iframe src="https://www.google.com/maps?q=%D7%A8%D7%9E%D7%AA+%D7%92%D7%9F&z=13&output=embed" title="מפה – רמת גן" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><details class="citiesD"><summary>שיעורי גיטרה לפי עיר</summary><div class="cities">''' + ''.join('<a href="/' + c + '.html">שיעורי גיטרה ב' + n + '</a>' for c, n, *_ in CITIES) + '''</div></details></section>
<section class="wrap sec"><h2 class="h">מהמאמרים</h2><div class="cards">''' + \
''.join('<a class="card" href="/articles/' + s + '.html"><h3>' + t + '</h3><p>' + d + '</p><span>לקריאה ←</span></a>' for s, t, d, *_ in ARTS[:3]) + '''</div><p class="center"><a class="btn ghost" href="/articles/">לכל המאמרים</a></p></section>
<section id="faq" class="wrap sec"><h2 class="h">שאלות נפוצות</h2>''' + ''.join('<details><summary>' + q + '</summary><p>' + a + '</p></details>' for q, a in FAQ) + '''</section>
<section id="contact" class="sec dark"><div class="wrap narrow"><h2 class="h">לשיעור ניסיון</h2><p class="sub">משאירים פרטים – וההודעה נפתחת ישר בוואטסאפ של ערן.</p>
<form id="lead" name="lead" class="form" method="POST" data-netlify="true" netlify-honeypot="hp" novalidate><input type="hidden" name="form-name" value="lead"><p hidden><label>x<input name="hp"></label></p>
<label>שם מלא<input name="n" required autocomplete="name"></label>
<label>טלפון<input name="p" type="tel" required autocomplete="tel" inputmode="tel"></label>
<label>למי השיעור?<select name="w"><option>לי</option><option>לילד/ה</option><option>לנער/ה</option></select></label>
<label>רמה<select name="l"><option>מתחיל/ה מאפס</option><option>מנגן/ת קצת</option><option>מתקדם/ת</option></select></label>
<label>הודעה (לא חובה)<textarea name="m" rows="3"></textarea></label>
<label class="chk"><input type="checkbox" name="ok" required> קראתי ואני מסכים/ה ל<a href="/pratiyut.html">מדיניות הפרטיות</a></label>
<button class="btn" type="submit">שליחה בוואטסאפ</button><p id="fmsg" role="status" aria-live="polite"></p></form></div></section>
'''
ld = [{'@context': 'https://schema.org', '@type': ['Person'], 'name': 'ערן לוי', 'jobTitle': 'מורה לגיטרה ומוזיקאי', 'url': DOMAIN + '/', 'knowsAbout': ['גיטרה', 'גיטרה אקוסטית', 'גיטרה חשמלית', 'גיטרה קלאסית', 'מוזיקה מזרחית', 'מוזיקה אתנית']},
      {'@context': 'https://schema.org', '@type': 'MusicSchool', 'name': NAME, 'telephone': '+972-54-4303244', 'url': DOMAIN + '/', 'description': 'שיעורי גיטרה פרטיים עם ערן לוי – מעל 30 שנות ניסיון.', 'founder': {'@type': 'Person', 'name': 'ערן לוי'}, 'areaServed': [n for _, n, _ in CITIES], 'address': {'@type': 'PostalAddress', 'addressLocality': 'רמת גן', 'addressCountry': 'IL'}, 'sameAs': ['https://www.darwishguitar.com/', 'https://www.youtube.com/@DarwishGuitar', 'https://www.instagram.com/darwishguitar', 'https://open.spotify.com/artist/2fUi7XJvG6TqqH43yYyitR'], 'inLanguage': 'he-IL'},
      {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]},
      {'@context': 'https://schema.org', '@type': 'WebSite', 'name': NAME, 'url': DOMAIN + '/', 'inLanguage': 'he-IL'}]
page('index.html', 'מורה לגיטרה ברמת גן – ערן לוי | שיעורי גיטרה פרטיים', 'שיעורי גיטרה פרטיים ברמת גן ובגוש דן עם ערן לוי: מתחילים, ילדים, מבוגרים, חשמלית, קלאסית וגיטרה מזרחית. מעל 30 שנות ניסיון. שיעור ניסיון בוואטסאפ.', home, ld)

# ---------- gallery ----------
GAL_ALT = ['ערן לוי מנגן על הבמה', 'ערן לוי – גיטרה אקוסטית מקרוב', 'ערן לוי בהופעה בחצר', 'ערן לוי וכנרת בהופעה', 'ערן לוי באולפן', 'ערן לוי שר בהופעה',
           'Darwish Guitar בהופעה מול קהל', 'Darwish Guitar על הבמה', 'הופעה בגג – גיטרה ודרבוקה', 'ערן לוי בהופעה בערב', 'הופעה חיה – Darwish Guitar', 'הרכב Darwish Guitar בהופעה']
GAL_VID = [('clip1', 'גיטרה ודרבוקה – הופעה חיה'), ('clip2', 'Darwish Guitar – לייב'), ('clip3', 'הופעה בחוץ'), ('clip4', 'על הבמה')]
gal = ('<section class="wrap sec"><p class="crumbs"><a href="/">דף הבית</a> › גלריה</p><h1 class="h">גלריה – ערן לוי על הבמה</h1>'
  '<p class="sub">רגעים מהופעות, מהאולפן ומהשיעורים. לחיצה על תמונה פותחת אותה בגדול.</p><div class="galg">' +
  ''.join('<button type="button" data-full="/gal/eran-' + str(k+1) + '.webp"><img src="/gal/eran-' + str(k+1) + '.webp" alt="' + a + '" loading="lazy"></button>' for k, a in enumerate(GAL_ALT)) +
  '</div><h2 class="h" style="margin-top:40px">וידאו מהופעות</h2><div class="galv">' +
  ''.join('<video src="https://www.darwishguitar.com/' + c + '.mp4#t=0.5" poster="https://www.darwishguitar.com/' + c + '-poster.jpg" controls playsinline preload="none" aria-label="' + t + '"></video>' for c, t in GAL_VID) +
  '</div><p class="center" style="margin-top:22px"><a class="btn ghost" href="/videos.html">לכל הסרטונים</a> <a class="btn" href="/#contact">לשיעור ניסיון</a></p></section>'
  '<div class="lb" id="lb" hidden role="dialog" aria-label="תמונה בגדול"><button type="button" aria-label="סגירה">✕</button><img alt=""></div>'
  '<script>(function(){var lb=document.getElementById("lb"),im=lb.querySelector("img");document.querySelectorAll(".galg button").forEach(function(b){b.addEventListener("click",function(){im.src=b.dataset.full;im.alt=b.querySelector("img").alt;lb.hidden=false;});});lb.addEventListener("click",function(){lb.hidden=true;});document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.hidden=true;});})();</script>')
page('galeria.html', 'גלריה – ערן לוי, מורה לגיטרה | תמונות ווידאו מהופעות', 'תמונות ווידאו של ערן לוי, מורה לגיטרה ברמת גן והגיטריסט של Darwish Guitar – מהופעות, מהאולפן ומהשיעורים.', gal,
     [{'@context': 'https://schema.org', '@type': 'ImageGallery', 'name': 'גלריה – ערן לוי', 'url': DOMAIN + '/galeria.html', 'image': [DOMAIN + '/gal/eran-' + str(k) + '.webp' for k in range(1, 13)]}])

# ---------- legal ----------
LEGAL = {
 'negishut.html': ('הצהרת נגישות', '''<p>אנו רואים חשיבות רבה במתן שירות שוויוני לכל אדם, ופועלים להנגשת האתר בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013, ולתקן הישראלי ת"י 5568 המבוסס על הנחיות WCAG 2.0 ברמה AA.</p>
<h2>מה הונגש באתר</h2><ul><li>תפריט נגישות: הגדלה והקטנה של טקסט, ניגודיות גבוהה, רקע בהיר, הדגשת קישורים, גופן קריא ועצירת אנימציות.</li><li>ניווט מלא במקלדת וקישור "דילוג לתוכן".</li><li>מבנה כותרות היררכי, תגיות לכל שדה בטופס וטקסט חלופי לרכיבים גרפיים.</li><li>תמיכה בקוראי מסך ובתצוגה בכל גודל מסך.</li></ul>
<h2>הסתייגות</h2><p>אנו ממשיכים לשפר את נגישות האתר. ייתכן שחלקים מסוימים, בעיקר תכנים של צד שלישי, עדיין אינם נגישים במלואם.</p>
<h2>פנייה בנושא נגישות</h2><p>נתקלתם בבעיה? נשמח לשמוע ולתקן. פנו אלינו בוואטסאפ דרך הכפתור באתר, ונחזור אליכם בהקדם.</p><p>תאריך עדכון ההצהרה: ''' + TODAY + '</p>'),
 'pratiyut.html': ('מדיניות פרטיות', '''<p>הפרטיות שלכם חשובה לנו. מסמך זה מסביר אילו פרטים נאספים באתר ולשם מה.</p><p><b>מיקרופון בדף התרגול:</b> הצליל מנותח בתוך הדפדפן שלכם בלבד, רק אחרי שאישרתם. הוא לא מוקלט, לא נשמר ולא נשלח לאף אחד. ההתקדמות בתרגול נשמרת רק במכשיר שלכם.</p>
<h2>איזה מידע נאסף</h2><p>כשאתם ממלאים את טופס יצירת הקשר, הפרטים (שם, טלפון והודעה) נשמרים בשירות הטפסים של ספק האחסון (Netlify) כדי שלא תאבד פנייה, ובמקביל נפתחת הודעת וואטסאפ שאתם שולחים בעצמכם. הפרטים משמשים רק לחזרה אליכם.</p>
<h2>סטטיסטיקה ועוגיות</h2><p>האתר עשוי להשתמש בכלי סטטיסטיקה (כגון Google Analytics) לצורך שיפור האתר. הכלים אוספים מידע אנונימי על השימוש. ניתן לחסום עוגיות בהגדרות הדפדפן.</p>
<h2>שימוש במידע</h2><p>המידע משמש אך ורק לחזרה אליכם בנוגע לשיעורים. לא נעביר את פרטיכם לצד שלישי ולא נשלח דיוור ללא הסכמתכם.</p>
<h2>זכויותיכם</h2><p>ניתן לבקש לעיין במידע עליכם, לתקנו או למחוק אותו – בפנייה בוואטסאפ.</p><p>עודכן: ''' + TODAY + '</p>'),
 'takanon.html': ('תקנון האתר', '''<p>השימוש באתר כפוף לתנאים הבאים. הגלישה באתר מהווה הסכמה להם.</p>
<h2>תוכן האתר</h2><p>המידע והמאמרים באתר הם כלליים ונועדו להעשרה בלבד. כל הזכויות בתכנים, בעיצוב ובטקסטים שמורות לערן לוי, ואין להעתיקם ללא אישור.</p>
<h2>שיעורים</h2><p>מועדים, מחירים ותנאי ביטול של שיעורים נקבעים בתיאום אישי מול ערן. שיעור שבוטל בהתראה סבירה מראש יתואם מחדש.</p>
<h2>אחריות</h2><p>אנו עושים מאמץ שהמידע באתר יהיה מדויק ועדכני, אך לא נישא באחריות לנזק שייגרם מהסתמכות עליו. קישורים לאתרים חיצוניים הם לנוחות בלבד.</p>
<h2>שינויים ודין</h2><p>אנו רשאים לעדכן תקנון זה מעת לעת. על התקנון יחולו דיני מדינת ישראל.</p><p>עודכן: ''' + TODAY + '</p>'),
}
for f, (t, b) in LEGAL.items():
    page(f, t + ' | ערן לוי – מורה לגיטרה', t + ' – אתר ערן לוי, מורה לגיטרה.', '<article class="wrap art"><h1>' + t + '</h1>' + b + '</article>')
page('404.html', 'העמוד לא נמצא | ערן לוי', 'העמוד לא נמצא.', '<section class="wrap art center"><h1>העמוד לא נמצא</h1><p><a class="btn" href="/">לדף הבית</a></p></section>')

# ---------- sitemap / robots ----------
urls = [('/', '1.0'), ('/articles/', '0.8')] + [('/articles/' + s + '.html', '0.7') for s, *_ in ARTS] + [('/' + c + '.html', '0.6') for c, *_ in CITIES] + [('/negishut.html', '0.3'), ('/pratiyut.html', '0.3'), ('/takanon.html', '0.3')]
open(OUT + '/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join('<url><loc>' + DOMAIN + u + '</loc><lastmod>' + TODAY + '</lastmod><priority>' + p + '</priority></url>\n' for u, p in urls) + '</urlset>\n')
open(OUT + '/robots.txt', 'w').write('User-agent: *\nAllow: /\nSitemap: ' + DOMAIN + '/sitemap.xml\n')
print('ok', len(urls))

# ================= 12.12 additions: chords, videos, more articles, business card =================
CH = [('C','x32010'),('D','xx0232'),('E','022100'),('G','320003'),('A','x02220'),('Am','x02210'),('Em','022000'),('Dm','xx0231'),
      ('F','xx3211'),('B7','x21202'),('E7','020100'),('A7','x02020'),('D7','xx0212'),('G7','320001'),('Cmaj7','x32000'),('Fmaj7','xx3210'),
      ('Asus2','x02200'),('Dsus4','xx0233'),('Bm','x24432'),('F#m','244222')]
def chord_svg(name, f):
    fr = [None if c == 'x' else int(c) for c in f]
    used = [x for x in fr if x]; base = 1 if not used or max(used) <= 4 else min(used)
    W, H, L, T, sx, sy = 150, 190, 25, 45, 20, 28
    s = ['<svg viewBox="0 0 %d %d" role="img" aria-label="אקורד %s" class="chd">' % (W, H, name)]
    s.append('<text x="75" y="18" text-anchor="middle" class="cn">%s</text>' % name)
    if base == 1: s.append('<rect x="%d" y="%d" width="%d" height="5" fill="currentColor"/>' % (L, T - 5, sx * 5))
    else: s.append('<text x="%d" y="%d" class="bf">%dfr</text>' % (L + sx * 5 + 6, T + sy * .6, base))
    for i in range(6): s.append('<line x1="%d" y1="%d" x2="%d" y2="%d" class="ln"/>' % (L + i * sx, T, L + i * sx, T + sy * 5))
    for j in range(6): s.append('<line x1="%d" y1="%d" x2="%d" y2="%d" class="ln"/>' % (L, T + j * sy, L + sx * 5, T + j * sy))
    # barre: lowest fret used on 4+ strings starting from the lowest played string
    if base > 1:
        b = base; idx = [i for i, x in enumerate(fr) if x == b]
        if len(idx) >= 2: s.append('<rect x="%d" y="%d" width="%d" height="14" rx="7" class="dot"/>' % (L + idx[0] * sx - 7, T + (b - base) * sy + sy / 2 - 7, (idx[-1] - idx[0]) * sx + 14))
    for i, x in enumerate(fr):
        cx = L + i * sx
        if x is None: s.append('<text x="%d" y="%d" text-anchor="middle" class="mk">×</text>' % (cx, T - 10))
        elif x == 0: s.append('<circle cx="%d" cy="%d" r="5" class="op"/>' % (cx, T - 14))
        else: s.append('<circle cx="%d" cy="%d" r="8" class="dot"/>' % (cx, T + (x - base) * sy + sy / 2))
    s.append('</svg>'); return ''.join(s)
chord_css = '<style>.chords{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px}.chords figure{margin:0;background:#f7f3e8;color:#111;border-radius:16px;padding:10px;text-align:center}.chd{width:100%;max-width:170px}.chd .ln{stroke:#333;stroke-width:1.5}.chd .dot{fill:#b8901f}.chd .op{fill:none;stroke:#333;stroke-width:2}.chd .mk{font-size:16px;fill:#a00}.chd .cn{font:800 20px Heebo,Arial;fill:#111}.chd .bf{font:12px Arial;fill:#333}</style>'
groups = [('אקורדים בסיסיים – מתחילים כאן', ['C','D','E','G','A','Am','Em','Dm']), ('אקורדי ספטים (7)', ['B7','E7','A7','D7','G7']), ('צבעים יפים לשירים', ['Cmaj7','Fmaj7','Asus2','Dsus4']), ('השלב הבא – F וברה', ['F','Bm','F#m'])]
CD = dict(CH)
body = '<article class="wrap art" style="max-width:1100px">' + chord_css + '<p class="crumbs"><a href="/">דף הבית</a> › אקורדים</p><h1>טבלת אקורדים לגיטרה – עם ציורים</h1><p class="lead">כל האקורדים שתלמידים צריכים בשנה הראשונה. הקווים האנכיים הם המיתרים (משמאל: המיתר העבה), הנקודות – איפה שמים אצבע, ○ = מיתר פתוח, × = לא מנגנים.</p>'
for t, names in groups: body += '<h2>' + t + '</h2><div class="chords">' + ''.join('<figure>' + chord_svg(n, CD[n]) + '</figure>' for n in names) + '</div>'
body += '<aside class="cta"><h2>🎤 לתרגל עם תיקון בזמן אמת</h2><p>האתר מקשיב דרך המיקרופון ואומר איזו אצבע לתקן.</p><a class="btn" href="/tirgul.html">לתרגול 8 אקורדים</a></aside><h2>איך מתרגלים אקורדים</h2><p>בוחרים שני אקורדים (למשל G ו-C), מחליפים ביניהם לאט 20 פעמים, ורק אחר כך מוסיפים מקצב. מהירות מגיעה מניקיון. בשיעור אני מראה טריקים קטנים לאצבעות שחוסכים שבועות.</p><aside class="cta"><h2>תקועים על אקורד?</h2><p>בשיעור אישי 1:1 פותרים את זה מהר.</p><a class="btn" href="/#contact">לשיעור ניסיון</a></aside></article>'
page('akordim.html', 'טבלת אקורדים לגיטרה עם ציורים | ערן לוי – מורה לגיטרה', 'טבלת אקורדים לגיטרה למתחילים: C, G, D, Am, Em, F, ספטים וברה – עם ציורי אצבעות ברורים וטיפים לתרגול.', body,
     [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': 'טבלת אקורדים לגיטרה', 'inLanguage': 'he-IL', 'educationalLevel': 'מתחילים', 'url': DOMAIN + '/akordim.html', 'author': {'@type': 'Person', 'name': 'ערן לוי'}}])

# videos page – reads /videos.json (add {"id":"YOUTUBE_ID","t":"title"} entries later)
open(OUT + '/videos.json', 'w', encoding='utf-8').write(json.dumps([{'id': '3v4-teMgSpE', 't': 'Darwish Guitar – Tuti (Official Video)'}], ensure_ascii=False, indent=1))
vbody = ('<article class="wrap art" style="max-width:1100px"><p class="crumbs"><a href="/">דף הבית</a> › סרטונים</p><h1>סרטונים – שיעורים, טיפים והופעות</h1>'
  '<p class="lead">כאן יעלו סרטוני לימוד קצרים, טיפים לאקורדים ולמקצבים, וקטעים מהבמה עם Darwish Guitar.</p>'
  '<div id="vids" class="vgrid"></div><p class="mut" id="vsoon">סרטונים חדשים בדרך – שווה לחזור לכאן.</p>'
  '<style>.vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}.vgrid figure{margin:0}.vgrid .video{margin:0}.vgrid figcaption{margin-top:8px;font-weight:700}.soon{aspect-ratio:16/9;border:2px dashed #3a3730;border-radius:18px;display:grid;place-items:center;color:#857f72}</style>'
  '<script>fetch("/videos.json").then(r=>r.json()).then(a=>{const g=document.getElementById("vids");const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c]));'
  'g.innerHTML=a.map(v=>\'<figure><div class="video"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/\'+e(v.id)+\'" title="\'+e(v.t)+\'" allowfullscreen></iframe></div><figcaption>\'+e(v.t)+\'</figcaption></figure>\').join("")+\'<div class="soon">🎬 בקרוב</div><div class="soon">🎬 בקרוב</div>\'}).catch(()=>{});</script></article>')
page('videos.html', 'סרטוני גיטרה – שיעורים והופעות | ערן לוי', 'סרטוני לימוד גיטרה, טיפים והופעות של ערן לוי ו-Darwish Guitar.', vbody)

# more articles
MORE = [

 ('first-chords', 'האקורדים הראשונים בגיטרה – 8 אקורדים שפותחים מאות שירים', 'G, C, D, Em, Am, E, A ו-Dm: ציורי אצבעות, באיזה סדר ללמוד, ואילו שירים אפשר לנגן איתם.',
  [('למה דווקא אלה', 'שמונת האקורדים האלה פתוחים (בלי ברה), נוחים למתחילים, ומכסים את רוב שירי הפופ, הרוק והשירים הישראליים.'),
   ('הציורים', '<div class="chords">' + ''.join('<figure>' + chord_svg(n, CD[n]) + '</figure>' for n in ['G','C','D','Em','Am','E','A','Dm']) + '</div>'),
   ('באיזה סדר ללמוד', 'מתחילים מ-Em ו-Am, עוברים ל-G, C ו-D, ומסיימים ב-E, A ו-Dm. כל שבוע זוג חדש.'),
   ('זוגות מנצחים', 'G–C, G–D, Am–Em, C–Am. כל זוג כזה הוא כבר שיר. כשהמעבר נקי – מוסיפים מקצב.')],
  [('כמה זמן לוקח ללמוד אותם?', 'לרוב 4–8 שבועות של תרגול קצר ויומי.'), ('איפה כל האקורדים?', 'בטבלת האקורדים באתר, עם ציורים.')]),
 ('chord-changes', 'איך מחליפים אקורדים מהר – 5 טריקים מהמורה', 'למה המעבר בין אקורדים נתקע, ו-5 טריקים שהופכים אותו לזורם: אצבע עוגן, תנועה אחת, תרגיל דקה אחת ועוד.',
  [('1. אצבע עוגן', 'מחפשים אצבע שנשארת במקום בין שני האקורדים – היא העוגן, והשאר מסתובבות סביבה.'),
   ('2. כל האצבעות ביחד', 'לא מניחים אצבע-אצבע. מרימים את כל היד ומנחיתים את הצורה כולה בבת אחת.'),
   ('3. תרגיל "דקה אחת"', 'טיימר לדקה, סופרים כמה מעברים נקיים עושים. כל יום מנסים לשבור שיא.'),
   ('4. מעבר "באוויר"', 'מתרגלים את הצורה בלי ללחוץ – רק תנועה. ככה המוח לומד את הדרך.'),
   ('5. לא לעצור את היד הימנית', 'גם אם האקורד עוד לא מוכן – ממשיכים לפרוט. הקצב חשוב יותר מאקורד מושלם.')],
  [('המעבר ל-F תמיד נתקע לי', 'נורמלי. מתחילים מ-F קטן על ארבעה מיתרים – יש מאמר על ברה באתר.'), ('כמה זמן לתרגל מעברים?', '5 דקות ביום מספיקות כדי לראות שיפור בתוך שבוע.')]),
 ('chord-families', 'משפחות אקורדים – למה G, C ו-D תמיד מופיעים ביחד', 'הסבר פשוט על סולמות ומשפחות אקורדים: איך לנחש אקורדים בשיר, ולמה כמעט כל שיר משתמש ב-3–4 אקורדים מאותה משפחה.',
  [('מה זו משפחה', 'בכל סולם יש קבוצת אקורדים שנשמעים טוב ביחד. בסולם G: G, C, D ו-Em. בסולם C: C, F, G ו-Am.'),
   ('איך זה עוזר', 'כשאקורד בשיר לא מסתדר – בודקים את האקורדים מאותה משפחה. ככה מנגנים שירים מהאוזן.'),
   ('המשפחות הכי שימושיות', 'G (G C D Em), C (C F G Am), D (D G A Bm), A (A D E F#m), E (E A B7 C#m).'),
   ('בשיעור', 'לומדים את זה דרך השירים שהתלמיד אוהב – ופתאום הגיטרה נפתחת.')],
  [('צריך לדעת תיאוריה?', 'לא חייב, אבל קצת תיאוריה חוסכת המון זמן.'), ('מה עם מוזיקה מזרחית?', 'שם משתמשים גם בסולמות אחרים, כמו חיג׳אז – יש על זה מאמר נפרד.')]),
 ('tuning', 'איך מכוונים גיטרה – מדריך קצר למתחילים', 'כיוון גיטרה בעזרת טיונר או אפליקציה, סדר המיתרים E-A-D-G-B-E, ומה עושים כשהמיתר לא מחזיק כיוון.',
  [('סדר המיתרים', 'מהמיתר העבה לדק: E-A-D-G-B-E. משפט לזכירה: "אבא דוד גנב בננות ענקיות" – כל מילה מתחילה באות של מיתר.'), ('עם טיונר או אפליקציה', 'מנגנים מיתר אחד, מסובבים את המפתח לאט עד שהמחוג במרכז. תמיד מכוונים "מלמטה למעלה" – מתחת לצליל ואז עולים אליו.'), ('מיתרים חדשים', 'מיתרים חדשים נמתחים בימים הראשונים ויוצאים מכיוון. זה נורמלי – מכוונים שוב ושוב עד שהם מתייצבים.')],
  [('כל כמה זמן לכוון?', 'בכל פעם שמתחילים לנגן. זה לוקח דקה.'), ('איזה טיונר כדאי?', 'טיונר קליפס זול על ראש הגיטרה מצוין, ואפליקציה חינמית מספיקה להתחלה.')]),
 ('strumming', 'מקצבי פריטה לגיטרה – 4 מקצבים שכל אחד צריך', 'מקצב מטה-מטה, מטה-מעלה, מקצב הפופ הקלאסי ומקצב בלדה – איך לומדים אותם ומתי משתמשים בכל אחד.',
  [('1. ארבע מטה', 'ארבע פריטות למטה בכל תיבה. פשוט, אבל מלמד את היד להחזיק קצב יציב.'), ('2. מטה-מעלה', 'שמונה פריטות: מטה-מעלה-מטה-מעלה. היד זזה כל הזמן כמו מטוטלת, גם כשלא נוגעים במיתרים.'), ('3. מקצב הפופ', 'מטה, מטה-מעלה, מעלה-מטה-מעלה. נמצא באלפי שירים – מהרדיו ועד המדורה.'), ('4. בלדה', 'פריטת אצבעות עדינה: בס ואז מיתרים דקים. מושלם לשירים שקטים.')],
  [('המקצב לא יוצא לי, מה עושים?', 'מאטים, סופרים בקול "1 ו 2 ו", ומנגנים עם מטרונום. אחרי כמה ימים זה יושב.'), ('צריך מפרט?', 'מפרט דק-בינוני עוזר מאוד למתחילים.')]),
 ('barre', 'אקורד ברה – איך מתגברים על המכשול הכי מפורסם בגיטרה', 'למה F וברה קשים, איך מחזקים את האצבע המשמשת כבר, ותרגילים שעובדים באמת.',
  [('למה זה קשה', 'אצבע אחת צריכה ללחוץ שישה מיתרים. זה עניין של זווית ולא של כוח.'), ('הסוד: זווית ומשקל', 'מגלגלים קצת את האצבע לצד שלה, מקרבים לסריג, ונותנים למשקל של הזרוע לעבוד במקום לסחוט עם האגודל.'), ('תרגול הדרגתי', 'מתחילים מ-F קטן על ארבעה מיתרים, עוברים לברה בסריג 5 (קל יותר), ויורדים בהדרגה לסריג 1.')],
  [('כמה זמן לוקח ללמוד ברה?', 'לרוב כמה שבועות של תרגול יומי קצר.'), ('זה הורס את הגיטרה אם קשה ללחוץ?', 'לא, אבל גובה מיתרים גבוה מקשה מאוד. כוונון בחנות עוזר.')]),
 ('guitar-lessons-ramat-gan', 'שיעורי גיטרה ברמת גן – מה כדאי לדעת לפני שמתחילים', 'מורה לגיטרה ברמת גן: איך נראה שיעור ראשון, כמה זמן לוקח לנגן שיר, מה צריך להביא, ולמה שיעור אישי מתקדם מהר יותר.',
  [('למי זה מתאים', 'מתחילים מאפס, מי שניגן פעם ונתקע, ומי שרוצה לעבור מאקורדים לשירים שלמים. ילדים מגיל 8, נוער ומבוגרים – כל אחד בקצב שלו.'),
   ('איך נראה שיעור ראשון', 'מכירים, מכוונים יחד את הגיטרה, ובודקים מה אתם אוהבים לשמוע. כבר בשיעור הראשון יוצאים עם שני אקורדים ומקצב פשוט שאפשר לנגן בבית.'),
   ('איפה ומתי', 'השיעורים ברמת גן, דקות מתחנת הרכבת – נוח מגבעתיים, בני ברק, תל אביב וקריית אונו. מי שרחוק יכול ללמוד גם אונליין, באותה רמה.'),
   ('מה צריך להביא', 'גיטרה (אקוסטית, קלאסית או חשמלית), מפרט, ומחברת. אין גיטרה עדיין? בשיעור הראשון נתייעץ איזו לקנות.'),
   ('למה שיעור אישי', 'בשיעור 1:1 רואים מיד איפה היד מתוחה, איזה מיתר חנוק ולמה המקצב בורח – ומתקנים לפני שזה הופך להרגל.')],
  [('כמה שיעורים צריך כדי לנגן שיר?', 'רוב התלמידים מנגנים שיר פשוט ראשון אחרי 3–5 שיעורים, עם תרגול קצר בבית.'), ('יש שיעור ניסיון?', 'כן. שולחים הודעה בוואטסאפ וקובעים.')]),
 ('learn-guitar-adults', 'ללמוד גיטרה בגיל מבוגר – אף פעם לא מאוחר מדי', 'מתחילים לנגן בגיל 30, 50 או 70? למה מבוגרים מתקדמים מהר, איך מתמודדים עם אצבעות כואבות, ותוכנית התחלה של 4 שבועות.',
  [('היתרון של מבוגרים', 'מבוגרים יודעים מה הם רוצים לנגן, מבינים הסברים מהר ומתרגלים בצורה מסודרת. הרבה פעמים הם מתקדמים מהר יותר מילדים.'),
   ('אצבעות כואבות – זה עובר', 'בשבועיים הראשונים קצות האצבעות רגישות. תרגול קצר של 10–15 דקות בכל יום עדיף על שעה פעם בשבוע – העור מתחזק והכאב נעלם.'),
   ('תוכנית של 4 שבועות', 'שבוע 1: Em ו-Am ומקצב ארבע מטה. שבוע 2: D ו-G. שבוע 3: החלפות אקורדים בלי לעצור. שבוע 4: שיר שלם שאתם אוהבים.'),
   ('מה עוזר להתמיד', 'זמן קבוע ביום, גיטרה שנשארת מחוץ לנרתיק, ושירים שאתם באמת אוהבים. תרגול עם המיקרופון באתר נותן משוב מיידי גם בבית.')],
  [('אני בן 60, זה לא מאוחר?', 'ממש לא. יש תלמידים שהתחילו בגיל 70 ומנגנים היום במסיבות משפחתיות.'), ('צריך לדעת לקרוא תווים?', 'לא. מתחילים עם אקורדים וטאבים.')]),
 ('online-vs-frontal', 'שיעורי גיטרה אונליין או פרונטלי – מה מתאים לכם?', 'השוואה כנה בין שיעור גיטרה בזום לשיעור פנים מול פנים: יתרונות, חסרונות, ציוד שצריך, ולמי מתאים כל אחד.',
  [('שיעור פרונטלי', 'המורה רואה מקרוב את היד, יכול לתקן תנוחה ולנגן איתכם יחד. מתאים במיוחד למתחילים גמורים ולילדים.'),
   ('שיעור אונליין', 'חוסך נסיעות, אפשר ללמוד מכל מקום בארץ ובעולם, והשיעור מוקלט לחזרה. מתאים למי שכבר מכיר את הבסיס ולמי שגר רחוק.'),
   ('מה צריך לשיעור אונליין', 'טלפון או מחשב עם מצלמה, חיבור אינטרנט יציב, ומקום שקט. כדאי להציב את המצלמה כך שרואים את שתי הידיים.'),
   ('השילוב המנצח', 'הרבה תלמידים מתחילים בכמה שיעורים פרונטליים, ואז ממשיכים אונליין – ובין לבין מתרגלים עם כלי האימון החינמי באתר.')],
  [('האם אונליין פחות יעיל?', 'למי שכבר יודע להחזיק גיטרה ולנגן כמה אקורדים – כמעט אין הבדל.'), ('איך קובעים?', 'שולחים הודעה בוואטסאפ ובוחרים אונליין או ברמת גן.')]),
 ('electric-guitar-beginners', 'גיטרה חשמלית למתחילים – מה צריך ואיך מתחילים', 'גיטרה חשמלית למתחילים: איזו גיטרה ומגבר לקנות, מה ההבדל מאקוסטית, ואיך מקבלים סאונד טוב כבר מהיום הראשון.',
  [('האם אפשר להתחיל בחשמלית?', 'כן. המיתרים דקים יותר והצוואר נוח, כך שהאצבעות כואבות פחות. אם אתם אוהבים רוק, בלוז או פאנק – זו התחלה מצוינת.'),
   ('מה צריך לקנות', 'גיטרה חשמלית בסיסית, מגבר תרגול קטן (או אוזניות עם ממשק), כבל ומפרט. סט התחלה טוב לא חייב להיות יקר.'),
   ('סאונד טוב מהיום הראשון', 'מתחילים עם סאונד נקי, ורק אחר כך מוסיפים דיסטורשן. אפשר לנסות אפקטים בחינם במולטי אפקט אונליין שבאתר, לפני שקונים דוושות.'),
   ('מה לומדים ראשון', 'אקורדי כוח (Power chords), ריף פשוט ומקצב יציב. תוך כמה שבועות כבר מנגנים ריפים מוכרים.')],
  [('חשמלית או אקוסטית?', 'מה שגורם לכם לרצות לנגן. שתיהן מלמדות את אותם יסודות.'), ('צריך מגבר גדול?', 'לא. בבית מספיק מגבר תרגול קטן או אוזניות.')]),
 ('practice-with-mic', 'תרגול גיטרה עם מיקרופון – משוב מיידי מהבית', 'איך עובד תרגול אקורדים עם המיקרופון של הטלפון או המחשב, למה זה עוזר למתחילים, ואיך מפיקים מזה את המקסימום.',
  [('איך זה עובד', 'פותחים את דף התרגול, מאשרים מיקרופון ומנגנים. הדף שומע את האקורד ואומר אם הוא נכון, כמעט נכון או לא נכון.'),
   ('למה זה עוזר', 'בבית אין מורה שיגיד שמיתר אחד חנוק. המשוב המיידי מלמד את האוזן ואת האצבעות לתקן לבד, בין השיעורים.'),
   ('טיפים לתוצאה טובה', 'מקום שקט, הטלפון קרוב לגיטרה, וגיטרה מכוונת (יש טיונר באתר). אם אקורד לא נקלט – מנגנים מיתר אחרי מיתר.'),
   ('פרטיות', 'הצליל נשאר בדפדפן ולא נשלח לשום מקום.')],
  [('זה עובד באייפון?', 'כן, בדפדפן מעודכן עם אישור מיקרופון.'), ('זה מחליף מורה?', 'לא. זה כלי תרגול בין השיעורים – השילוב נותן את ההתקדמות הכי מהירה.')]),
]
for slug, title, desc, secs, faq in MORE:
    ARTS.append((slug, title, desc, secs, faq))
for slug, title, desc, secs, faq in ARTS:   # rebuild every article so "more articles" links include the new ones
    body = '<article class="wrap art">' + chord_css + '<p class="crumbs"><a href="/">דף הבית</a> › <a href="/articles/">מאמרים</a></p><h1>' + title + '</h1><p class="lead">' + desc + '</p>'
    body += ''.join('<h2>' + h + '</h2>' + (p if p.startswith('<') else '<p>' + p + '</p>') for h, p in secs)
    body += '<h2>שאלות נפוצות</h2>' + ''.join('<details><summary>' + q + '</summary><p>' + a + '</p></details>' for q, a in faq)
    body += '<p>👉 <a href="/akordim.html">טבלת האקורדים עם ציורים</a> · <a href="/tirgul.html">תרגול אקורדים עם מיקרופון</a> · <a href="/videos.html">סרטונים</a></p>'
    body += '<aside class="cta"><h2>רוצים להתחיל לנגן?</h2><p>שיעור אישי 1:1 – מאפס למאה.</p><a class="btn" href="/#contact">לתיאום שיעור ניסיון</a></aside>'
    body += '<nav class="more" aria-label="מאמרים נוספים"><h2>עוד מאמרים</h2><ul>' + ''.join('<li><a href="/articles/' + s + '.html">' + t + '</a></li>' for s, t, *_ in ARTS if s != slug) + '</ul></nav></article>'
    url = DOMAIN + '/articles/' + slug + '.html'
    ld = [{'@context': 'https://schema.org', '@type': 'Article', 'headline': title, 'description': desc, 'inLanguage': 'he-IL', 'datePublished': TODAY, 'dateModified': TODAY, 'author': {'@type': 'Person', 'name': 'ערן לוי'}, 'mainEntityOfPage': url},
          {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}]
    page('articles/' + slug + '.html', title + ' | ערן לוי', desc, body, ld, 'article')
page('articles/index.html', 'מאמרים על לימוד גיטרה | ערן לוי – מורה לגיטרה', 'מדריכים וטיפים מהמורה: בחירת גיטרה, כיוון, מקצבים, ברה, תרגול יומי, ילדים וגיטרה מזרחית.',
     '<section class="wrap art"><h1>מאמרים וטיפים</h1><p class="lead">מה שלמדתי ביותר מ-30 שנה של נגינה והוראה – בכתב.</p><p>👉 <a href="/akordim.html">טבלת אקורדים עם ציורים</a> · <a href="/videos.html">סרטונים</a></p><div class="cards">' +
     ''.join('<a class="card" href="/articles/' + s + '.html"><h2>' + t + '</h2><p>' + d + '</p><span>לקריאה ←</span></a>' for s, t, d, *_ in ARTS) + '</div></section>')

# digital business card (WhatsApp-ready): /card.html + vCard
open(OUT + '/eran-levi.vcf', 'w', encoding='utf-8').write('BEGIN:VCARD\r\nVERSION:3.0\r\nN:לוי;ערן;;;\r\nFN:ערן לוי – מורה לגיטרה\r\nORG:Darwish Guitar\r\nTITLE:מורה לגיטרה ומוזיקאי\r\nTEL;TYPE=CELL:+972544303244\r\nEMAIL:darwishguitar@gmail.com\r\nURL:' + DOMAIN + '/\r\nADR;TYPE=WORK:;;;רמת גן;;;ישראל\r\nNOTE:שיעורי גיטרה פרטיים 1:1 · מאפס למאה · 30+ שנות ניסיון\r\nEND:VCARD\r\n')
LINKS = [('💬 וואטסאפ', 'https://wa.me/972544303244?text=' + __import__('urllib.parse').parse.quote('היי ערן, אשמח לפרטים על שיעורי גיטרה 🎸'), 'g'),
         ('📞 התקשרו 054-4303244', 'tel:+972544303244', ''), ('👤 שמירה באנשי קשר', '/eran-levi.vcf', ''), ('🌐 האתר – שיעורי גיטרה', '/', ''),
         ('🎤 תרגול אקורדים – האתר מקשיב', '/tirgul.html', ''), ('🎸 טבלת אקורדים', '/akordim.html', ''), ('▶️ YouTube – Darwish Guitar', 'https://www.youtube.com/@DarwishGuitar', ''),
         ('🎵 Spotify', 'https://open.spotify.com/artist/2fUi7XJvG6TqqH43yYyitR', ''), ('🍎 Apple Music', 'https://music.apple.com/gr/artist/darwish-guitar/1749253350', ''),
         ('📸 Instagram', 'https://www.instagram.com/darwishguitar', ''), ('🎶 TikTok', 'https://www.tiktok.com/@darwish.guitar', ''), ('🌍 darwishguitar.com', 'https://www.darwishguitar.com/', '')]
card = ('<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ערן לוי – כרטיס ביקור</title>'
  '<meta name="description" content="ערן לוי – מורה לגיטרה ומוזיקאי (Darwish Guitar). שיעורים פרטיים 1:1 ברמת גן ואונליין. 054-4303244">'
  '<meta property="og:title" content="ערן לוי – מורה לגיטרה · Darwish Guitar"><meta property="og:description" content="שיעור אישי 1:1 · מאפס למאה · 30+ שנות ניסיון · רמת גן"><meta property="og:image" content="' + DOMAIN + '/card.jpg"><meta property="og:url" content="' + DOMAIN + '/card.html">'
  '<link rel="icon" href="/favicon.svg"><link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@700;900&family=Heebo:wght@400;700&display=swap" rel="stylesheet">'
  '<style>body{margin:0;min-height:100vh;background:#0d0d0f url(/hero.jpg) center top/cover fixed;font-family:Heebo,Arial;color:#f4f1ea}main{max-width:460px;margin:0 auto;padding:28px 18px 40px;background:linear-gradient(rgba(13,13,15,.55),#0d0d0f 40%)}'
  'h1{font:900 2.4rem "Frank Ruhl Libre",serif;margin:170px 0 0;text-align:center}p.t{text-align:center;color:#d4af37;font-weight:700;margin:6px 0 4px}p.s{text-align:center;color:#cfc8b8;margin:0 0 22px}'
  'a{display:block;text-align:center;text-decoration:none;color:#f4f1ea;background:#1c1c22;border:1px solid #3a3326;border-radius:14px;padding:15px;margin:10px 0;font-weight:700;font-size:1.05rem}a.g{background:#25d366;border:0;color:#fff;font-size:1.2rem}a:focus-visible{outline:3px solid #f1d47a}'
  'footer{text-align:center;font-size:.8rem;color:#857f72;margin-top:18px}footer a{display:inline;background:none;border:0;padding:0;color:#857f72;font-weight:400;font-size:.8rem}</style></head><body><main>'
  '<h1>ערן לוי</h1><p class="t">מורה לגיטרה · Darwish Guitar</p><p class="s">שיעור אישי 1:1 · מאפס למאה · 30+ שנות ניסיון<br>📍 רמת גן, דקות מהרכבת · וגם אונליין</p>' +
  ''.join('<a %shref="%s"%s>%s</a>' % ('class="g" ' if c else '', h, ' target="_blank" rel="noopener"' if h.startswith('http') else '', t) for t, h, c in LINKS) +
  '<button id="sh" style="display:block;width:100%;padding:16px;border-radius:14px;border:2px solid #d4af37;background:#16130a;color:#f1d47a;font:700 1.1rem Heebo,Arial;cursor:pointer;margin-top:14px">📤 שתפו את הכרטיס</button><script>document.getElementById("sh").onclick=function(){var d={title:"ערן לוי – מורה לגיטרה",text:"ערן לוי – מורה לגיטרה · Darwish Guitar 🎸 054-4303244",url:location.href};if(navigator.share)navigator.share(d).catch(function(){});else location.href="https://wa.me/?text="+encodeURIComponent(d.text+" "+d.url)}</script><footer><a href="/negishut.html">הצהרת נגישות</a> · <a href="/pratiyut.html">פרטיות</a></footer></main></body></html>')
open(OUT + '/card.html', 'w', encoding='utf-8').write(card)

# ---------- chord practice with the microphone (tirgul.js + mic-engine.js) ----------
TCSS = """<style>
.trn{max-width:1160px;padding-top:18px}.trn .crumbs{margin:0 0 6px}#fb{scroll-margin-top:84px}.trn h1{font-size:clamp(1.8rem,4.5vw,2.7rem);margin-bottom:.2em}.trn .lead{margin:0 0 18px}
.modes,.pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.modes button,.pick button{font:inherit;font-weight:700;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:14px;padding:10px 16px;min-height:48px;cursor:pointer}
.modes button[aria-pressed=true],.pick button[aria-pressed=true]{border-color:var(--gold);background:var(--gold);color:#111}
.pick{display:grid;grid-template-columns:repeat(8,1fr)}.pick button{position:relative;padding:12px 4px;font-size:1.35rem}.pick i{position:absolute;top:2px;right:8px;font:400 .7rem Heebo,Arial;opacity:.7}.pick em{position:absolute;top:0;left:5px;font-size:.8rem;font-style:normal}
.fb2{background:#1c1c22;color:#f4f1ea;border:3px solid #4a453a;border-radius:20px;padding:16px 20px;text-align:center;min-height:112px;display:grid;align-content:center;margin:0 0 12px}
.fb2 b{font-size:clamp(1.35rem,4.5vw,2rem);line-height:1.25}.fb2 span{font-size:1.08rem}
.fb2.ok{background:#0e3d22;border-color:#37d67a}.fb2.mid{background:#4a3206;border-color:#ffb020}.fb2.bad{background:#4c1512;border-color:#ff5a4d}
.ctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 16px}.ctl .btn.on{background:#c0392b;color:#fff;box-shadow:none}.btn[hidden]{display:none}
.lv{flex:1;min-width:110px;height:12px;border-radius:9px;background:#2c2a26;overflow:hidden}.lv i{display:block;height:100%;width:0;background:linear-gradient(90deg,#37d67a,#f1d47a)}
#dots i{display:inline-block;width:20px;height:20px;border-radius:50%;border:2px solid var(--gold);margin-left:6px;vertical-align:middle}#dots i.on{background:#37d67a;border-color:#37d67a}
.play{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;align-items:stretch}.pan{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:14px;text-align:center}.pan h2{font-size:1.15rem;margin:0 0 6px;color:var(--gold2)}.pan h2 bdi{font-size:2rem}.pan svg{width:100%;max-height:430px;direction:ltr;display:block;margin:auto}
#board{background:#17171c;border-radius:14px}
.pan .num{font:800 26px Heebo,Arial;fill:#fff}.pan .fn{font:600 18px Heebo,Arial;fill:#b9b3a6}.pan .sn{font:600 17px Heebo,Arial;fill:#e7e1d4}.pan .xx{font:800 24px Arial;fill:#ff7a6e}
.f1{fill:#1f6fd6}.f2{fill:#188a4b}.f3{fill:#c2570c}.f4{fill:#8e3fb0}.b1{background:#1f6fd6}.b2{background:#188a4b}.b3{background:#c2570c}.b4{background:#8e3fb0}
.stp{list-style:none;margin:0;padding:0;display:grid;gap:12px;text-align:right}.stp li{display:flex;gap:12px;align-items:center;font-weight:700;font-size:1.1rem;line-height:1.35}.stp b{flex:none;width:48px;height:48px;border-radius:50%;color:#fff;display:grid;place-items:center;font-size:1.5rem;border:3px solid #fff}.stp small{color:var(--mut);font-weight:400;font-size:.98rem}
.names{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;font-size:.92rem;color:var(--mut);margin:6px 0 0}
@keyframes pl{50%{opacity:.08}}.pulse{animation:pl 1s infinite}
#tuner{position:relative;height:74px;border-radius:16px;margin:0 0 14px;background:linear-gradient(90deg,#5a1a16,#4a3206 30%,#0e5a2e 47%,#0e5a2e 53%,#4a3206 70%,#5a1a16);direction:ltr}#tuner[hidden]{display:none}#tuner::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;background:#fff8}#needle{position:absolute;top:8px;bottom:8px;left:50%;width:8px;margin-left:-4px;border-radius:6px;background:#fff;transition:left .12s}#needle.ok{background:#37d67a}
.tun .play,.tun .pick,.tun #demo{display:none}#pairs{margin:0 0 12px;font-weight:700}#pairs[hidden]{display:none}#pairs select{font:inherit;padding:10px;border-radius:12px;background:#0f0f12;color:#f4f1ea;border:1px solid #6b6557}
#deco{position:absolute;left:0;top:-6px;width:min(560px,52vw);height:auto;pointer-events:none;z-index:0}.trn .hd{position:relative;z-index:1;max-width:53%}.trn{position:relative}
#vid{position:fixed;inset:0;z-index:200;background:rgba(4,3,8,.94);display:grid;place-items:center;padding:8px}#vid[hidden],#vid [hidden]{display:none!important}
.vbx{position:relative;height:min(96dvh,860px);aspect-ratio:540/760;max-width:100%;max-height:calc((100vw - 16px)*760/540);border-radius:22px;overflow:hidden;box-shadow:0 0 70px #ff6a1f55;border:2px solid #ffd45e66}#vcan{width:100%;height:100%;display:block}
#vcap{position:absolute;bottom:22px;left:14px;right:14px;margin:0;text-align:center;color:#fff;font-weight:800;font-size:clamp(1.05rem,4.4vw,1.45rem);line-height:1.3;text-shadow:0 2px 8px #000}
.vpr{position:absolute;bottom:0;left:0;right:0;height:7px;background:#fff3}#vbar{height:100%;width:0;background:#ffd45e;margin-right:auto}#vx{position:absolute;top:12px;left:12px;z-index:3;font:inherit;font-weight:700;color:#fff;background:#000a;border:1px solid #fff6;border-radius:999px;padding:9px 16px;min-height:44px;cursor:pointer}#vttl{position:absolute;top:18px;right:16px;margin:0;font-size:1.05rem;color:#ffe9b0;text-shadow:0 1px 6px #000}
#vbig{position:absolute;inset:0;margin:auto;width:108px;height:108px;border-radius:50%;border:4px solid #fff;background:#e8481c;color:#fff;font-size:46px;padding-left:10px;cursor:pointer;box-shadow:0 0 50px #ff8a3d}#vend{position:absolute;inset:auto 0 92px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}#vend .ghost{background:#000b;color:#fff}
#song{background:linear-gradient(160deg,#2a0f1a,#17131f);border:1px solid #6b2b3f;border-radius:20px;padding:14px 16px;margin:0 0 14px}#song[hidden]{display:none}#song h2{margin:0 0 10px;font-size:1.4rem}#song small{font-weight:400;font-size:.95rem;color:var(--mut)}
.lvs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}.lvs button{font:inherit;font-weight:700;font-size:.95rem;min-height:46px;padding:4px;color:#f4f1ea;background:#0f0d14;border:2px solid #57424c;border-radius:12px;cursor:pointer}.lvs button[aria-pressed=true]{background:#e8481c;border-color:#ffd45e;color:#fff}
#lyr{position:relative;max-height:250px;overflow-y:auto;scroll-behavior:smooth}#lyr p{display:flex;align-items:center;gap:12px;margin:3px 0;padding:6px 10px;border-radius:12px;font-size:1.2rem;font-weight:600;color:#f4f1ea}#lyr bdi{flex:none;width:52px;text-align:center;font-weight:800;color:#111;background:#ffd45e;border-radius:9px;padding:2px 0}#lyr p.now{background:#e8481c55;outline:2px solid #ffd45e;font-size:1.4rem}#lyr p.old{opacity:.5}#lyr em{margin-right:auto;font-style:normal;letter-spacing:3px;color:#ffd45e}#lyr hr{border:0;height:8px;margin:0}.sbt{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.sng .pick,.sng #demo{display:none}
@media(max-width:860px){.lvs{grid-template-columns:1fr 1fr}.pick{grid-template-columns:repeat(4,1fr)}.trn .hd{max-width:none}#deco{opacity:.22;width:86vw;top:10px}.play{grid-template-columns:1fr 1fr;gap:10px}.play .p3{grid-column:1/-1}.stp{grid-template-columns:1fr 1fr}.pan{padding:8px}.stp li{font-size:.98rem}.stp b{width:40px;height:40px}}
@media(max-width:520px){.modes{display:grid;grid-template-columns:1fr 1fr}.modes button{padding:8px;font-size:.95rem}.trn{padding:20px 12px 60px}.pick{gap:5px}.pan h2{font-size:1rem}.pan h2 bdi{font-size:1.6rem}.lv{order:5;min-width:100%}.trn h1{font-size:1.5rem}.trn .lead{font-size:1rem;margin-bottom:12px}.ctl .btn{padding:12px 16px;font-size:.95rem}.wa span{display:none}.wa{padding:12px}.fb2{position:sticky;top:76px;z-index:20;padding:10px 14px;min-height:96px}}
</style>"""
TFAQ = [('האם ההקלטה נשמרת?', 'לא. הצליל מנותח בתוך הדפדפן שלך בלבד – שום דבר לא מוקלט, לא נשמר ולא נשלח.'),
        ('מה אם הזיהוי לא מדויק?', 'מנגנים בחדר שקט, קרוב למיקרופון, עם גיטרה מכוונת. בפריטה מלאה קשה לשמוע כל מיתר עמום – לבדיקה מדויקת עוברים ל"מיתר-מיתר".'),
        ('אפשר עם גיטרה חשמלית?', 'כן – דרך מגבר ליד המיקרופון, עם צליל נקי בלי דיסטורשן.'),
        ('מאיזה אקורד מתחילים?', 'מ-Em: שתי אצבעות בלבד. אחריו Am, E, A, D ו-G – שישה אקורדים שמספיקים להמון שירים. Bm ו-F# הם אקורדי בארה, לשלב הבא.')]
tb = TCSS + """<article class="wrap art trn"><p class="crumbs"><a href="/">דף הבית</a> › תרגול אקורדים</p>
<canvas id="deco" aria-hidden="true"></canvas><div class="hd"><h1>תרגול אקורדים – האתר מקשיב ומתקן</h1><p class="lead">לוחצים על אקורד, רואים סרטון קצר, ומנגנים – והאתר אומר מה נכון ומה לתקן.</p></div>
<div id="trainer"><div class="modes" role="group" aria-label="סוג תרגול"><button type="button" data-m="strum">🎸 פריטה מלאה</button><button type="button" data-m="single">☝️ מיתר-מיתר</button><button type="button" data-m="swap">🔁 מעבר בין אקורדים</button><button type="button" data-m="song">🎵 השיר שלנו</button><button type="button" data-m="tune">🎚️ כיוון גיטרה</button></div>
<div class="pick" id="pick" role="group" aria-label="בחירת אקורד"></div>
<div id="pairs" hidden><label>איזה מעבר? <select id="pair"><option value="Em-Am">Em ↔ Am</option><option value="Am-E">Am ↔ E</option><option value="A-D">A ↔ D</option><option value="A-E">A ↔ E</option><option value="G-Em">G ↔ Em</option><option value="G-D">G ↔ D</option><option value="D-Bm">D ↔ Bm</option><option value="Bm-F#">Bm ↔ &lrm;F#&lrm;</option></select></label> <span id="clock" role="timer"></span></div>
<div id="fb" class="fb2" role="status" aria-live="polite"><b id="fbt"></b><span id="fbs"></span></div>
<div id="song" hidden><h2>סיננת אותי <small>– שיר מקורי שלנו</small></h2><div class="lvs" id="lv" role="group" aria-label="רמה"></div><div id="lyr"></div><div class="sbt"><button type="button" class="btn" id="sgo">🎸 לנגן את השיר</button><button type="button" class="btn ghost" id="shear">🔊 לשמוע את השיר</button></div></div>
<div class="ctl"><button type="button" class="btn" id="mic">🎤 להתחיל – האתר מקשיב</button><button type="button" class="btn" id="go" hidden>▶ התחל דקה</button><button type="button" class="btn ghost" id="film">🎬 לצפות בסרטון שוב</button><button type="button" class="btn ghost" id="demo">🔊 צליל</button><span id="dots"></span><div class="lv" aria-hidden="true"><i id="lvl"></i></div></div>
<div id="tuner" hidden aria-hidden="true"><i id="needle"></i></div>
<div class="play"><section class="pan p1"><h2 id="cname"></h2><div id="board"></div></section>
<section class="pan p2"><h2>מספרי האצבעות</h2><div id="hand"></div><p class="names"><span>1 מורה</span><span>2 אמה</span><span>3 קמיצה</span><span>4 זרת</span></p></section>
<section class="pan p3"><h2>איפה שמים</h2><ul class="stp" id="steps"></ul><p id="nop" style="margin:14px 0 4px;font-weight:700"></p><label style="display:inline-flex;gap:8px;align-items:center;color:var(--mut)"><input type="checkbox" id="left" style="width:20px;height:20px"> אני שמאלי</label></section></div></div>
<div id="vid" role="dialog" aria-modal="true" aria-labelledby="vttl" hidden><div class="vbx"><canvas id="vcan" aria-hidden="true"></canvas><h2 id="vttl"></h2><button type="button" id="vx">דלג ✕</button><button type="button" id="vbig" aria-label="הפעלת הסרטון">▶</button><div id="vend" hidden><button type="button" class="btn" id="vgo">🎸 עכשיו אני מנגן</button><button type="button" class="btn ghost" id="vagain">↻ שוב</button></div><p id="vcap" aria-live="polite"></p><div class="vpr"><div id="vbar"></div></div></div></div>
<noscript><p>לתרגול עם מיקרופון צריך להפעיל JavaScript בדפדפן.</p></noscript>
<h2>3 כללים לצליל נקי</h2><ul><li>לוחצים עם <b>קצה</b> האצבע, קרוב לפס המתכת – לא באמצע הסריג.</li><li>האגודל מאחורי הצוואר, והאצבעות מקושתות – כדי לא לגעת במיתר השכן.</li><li>חמש דקות ביום עדיפות על שעה פעם בשבוע.</li></ul>
<h2>שאלות נפוצות</h2>""" + ''.join('<details><summary>' + q + '</summary><p>' + a + '</p></details>' for q, a in TFAQ) + """
<p>👉 <a href="/akordim.html">טבלת כל האקורדים</a> · <a href="/articles/first-chords.html">האקורדים הראשונים</a> · <a href="/articles/chord-changes.html">איך עוברים מהר בין אקורדים</a> · <a href="/articles/tuning.html">איך מכוונים גיטרה</a></p>
<aside class="cta"><h2>תקועים על אקורד?</h2><p>האתר שומע – ערן רואה את היד. בשיעור אישי 1:1 פותרים את זה מהר.</p><a class="btn" href="/#contact">לשיעור ניסיון עם ערן</a></aside></article>
<script src="/mic-engine.js"></script><script src="/sirton.js"></script><script src="/tirgul.js"></script>"""
page('tirgul.html', 'תרגול אקורדים לגיטרה עם מיקרופון – חינם | ערן לוי', 'מתרגלים 8 אקורדים בגיטרה: סרטון קצר לכל אקורד, אצבעות ממוספרות, והאתר מקשיב במיקרופון ואומר מה נכון ומה לתקן. כולל מכוון גיטרה. חינם, בלי הרשמה.', tb,
     [{'@context': 'https://schema.org', '@type': ['WebApplication', 'LearningResource'], 'name': 'תרגול אקורדים לגיטרה עם מיקרופון', 'inLanguage': 'he-IL', 'applicationCategory': 'EducationalApplication', 'operatingSystem': 'Any', 'browserRequirements': 'מיקרופון', 'educationalLevel': 'מתחילים', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'ILS'}, 'url': DOMAIN + '/tirgul.html', 'author': {'@type': 'Person', 'name': 'ערן לוי'}},
      {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in TFAQ]}])

# sitemap again with the new pages
# ---------- virtual guitar: play and learn chords (nagen.js) ----------
NCSS = """<style>
.micbar:not(.lis) .mlv,.micbar:not(.lis) .sens{display:none}.micbar.lis .mlv::before{content:"עוצמה";position:absolute;margin-top:-16px;font-size:.7rem;color:var(--mut)}.micbar .mlv{position:relative}#mic{font-size:1.1rem;padding:14px 22px}#mic:not(.on){animation:micp 2.2s ease-in-out infinite}@keyframes micp{50%{box-shadow:0 0 0 8px #d4af3733}}@media (prefers-reduced-motion:reduce){#mic{animation:none}}
.how3{list-style:none;display:flex;flex-wrap:wrap;gap:10px;padding:0;margin:14px 0 18px}.how3 li{flex:1 1 220px;display:flex;align-items:center;gap:10px;background:#16120c;border:1px solid #3a2f1c;border-radius:12px;padding:10px 14px;font-size:15px;color:#e9e2d2}.how3 b{flex:none;width:30px;height:30px;border-radius:50%;background:#d4af37;color:#111;display:grid;place-items:center;font-weight:800}.how3 em{font-style:normal;color:#f1d47a}
@media (max-width:700px){.how3{gap:6px;flex-wrap:nowrap;margin:8px 0 12px}.how3 li{flex:1 1 0;flex-direction:column;text-align:center;gap:4px;padding:8px 6px;font-size:12px;line-height:1.3}.how3 b{width:24px;height:24px;font-size:13px}}

.ngn{max-width:1200px;padding-top:18px}.ngn h1{font-size:clamp(1.9rem,4.6vw,3rem);margin-bottom:.15em}.ngn .lead{margin:0 0 16px;color:var(--mut);font-size:1.12rem}
.hero2{display:grid;grid-template-columns:1.2fr .8fr;gap:18px;align-items:end;margin-bottom:14px}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.stats div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;text-align:center}.stats b{display:block;font:700 1.6rem "Frank Ruhl Libre",serif;color:var(--gold2)}.stats span{font-size:.85rem;color:var(--mut)}
.stage{background:radial-gradient(120% 140% at 70% 0%,#2a2117 0%,#141216 55%,#0d0d0f 100%);border:1px solid #3a3226;border-radius:24px;padding:16px;box-shadow:0 30px 80px #0008}
.typ{display:flex;gap:8px;margin-bottom:10px}.typ button,.roots button,#songs button,.ctl2 button,.dir button{font:inherit;color:var(--ink);background:#1c1a1f;border:2px solid #3a352c;border-radius:14px;cursor:pointer;transition:.15s}
.typ button{padding:8px 16px;font-weight:700}.typ button[aria-pressed=true]{background:var(--gold);border-color:var(--gold);color:#111}
.roots3{display:grid;gap:6px}.rrow{display:grid;grid-template-columns:84px repeat(7,1fr);gap:6px;align-items:stretch}.rlab{display:flex;align-items:center;gap:6px;color:var(--mut);font-weight:700;font-size:.9rem}.roots3 button{font:inherit;color:var(--ink);background:#1c1a1f;border:2px solid #3a352c;border-radius:12px;cursor:pointer;position:relative;padding:6px 2px;display:grid;justify-items:center}.roots3 bdi{font:800 1.35rem Heebo,Arial;line-height:1.1}.roots3 small{color:var(--mut);font-size:.75rem}.roots3 kbd{position:absolute;top:3px;left:4px;font-size:.62rem}.roots3 button[aria-pressed=true]{border-color:var(--gold);background:linear-gradient(180deg,#3a2e14,#1c1a1f);box-shadow:0 0 0 3px #d4af3733}.roots3 button.want{border-color:#37d67a;background:#0e3d22;animation:wp 1s infinite}@keyframes p2{50%{opacity:.25}}#neck .pulse2{animation:p2 .8s infinite}.roots{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}.roots button{position:relative;padding:10px 4px 8px;display:grid;justify-items:center;gap:0}.roots bdi{font:800 1.7rem Heebo,Arial;line-height:1.1}.roots small{color:var(--mut);font-size:.82rem}
.roots button[aria-pressed=true]{border-color:var(--gold);background:linear-gradient(180deg,#3a2e14,#1c1a1f);box-shadow:0 0 0 3px #d4af3733}.roots button.want{border-color:#37d67a;background:#0e3d22;animation:wp 1s infinite}@keyframes wp{50%{box-shadow:0 0 0 6px #37d67a44}}
kbd{font:700 .72rem ui-monospace,Consolas,monospace;background:#0d0d0f;border:1px solid #4a453a;border-bottom-width:3px;border-radius:6px;padding:1px 6px;color:#e7e1d4}.roots kbd{position:absolute;top:5px;left:6px}
#neck{margin:14px 0 6px;direction:ltr;touch-action:none;user-select:none;-webkit-user-select:none}#neck svg{width:100%;display:block;cursor:grab}#neck svg.lefty{transform:scaleX(-1)}#neck svg.lefty text{transform-box:fill-box;transform-origin:center;transform:scaleX(-1)}
#neck .num{font:800 22px Heebo,Arial;fill:#fff}#neck .num.sm{font-size:15px;fill:#f1d47a}#neck .fn{font:600 16px Heebo,Arial;fill:#8d8576}#neck .sn{font:700 17px Heebo,Arial;fill:#e7e1d4}
.f1{fill:#1f6fd6}.f2{fill:#188a4b}.f3{fill:#c2570c}.f4{fill:#8e3fb0}.b1{background:#1f6fd6}.b2{background:#188a4b}.b3{background:#c2570c}.b4{background:#8e3fb0}
.sl.vib{filter:drop-shadow(0 0 6px #f1d47a)}#neck .glow{stroke-width:18}#neck{position:relative}@media(max-width:700px){#neck{overflow:hidden}#neck svg{width:138%;max-width:none}#neck svg.lefty{margin-left:-38%}.ngn~.wa,body .wa{padding:10px;font-size:0;gap:0;bottom:14px;left:12px}.ngn~.wa svg,body .wa svg{width:26px;height:26px}.micbar{top:64px}.micbar .btn{font-size:.95rem;padding:10px 14px}.sens input{width:70px}.mini{top:auto;bottom:80px;left:10px}}.modes2{margin:6px 0 12px!important}.modes2 button{border-radius:14px!important;font-size:1.05rem;padding:12px 18px}.sens{display:flex;align-items:center;gap:6px;color:var(--mut);font-size:.85rem;font-weight:700}.sens input{width:90px;accent-color:var(--gold)}.nextc{font-size:.9rem;color:var(--mut);margin-inline-start:10px}#cname .nextc bdi{color:#37d67a;font-weight:800;font-size:1.1rem;margin:0}.h1s{font-size:clamp(1.6rem,4vw,2.4rem)!important;margin:.1em 0}.ptabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0 0}.ptabs button{font:inherit;font-weight:700;color:var(--ink);background:#1c1a1f;border:2px solid #3a352c;border-radius:14px 14px 0 0;padding:10px 16px;cursor:pointer}.ptabs button[aria-selected=true]{background:var(--card);border-color:var(--gold);color:var(--gold2)}.pp{margin-top:14px}.snd{margin-top:12px;border-top:1px solid #3a352c;padding-top:8px}.snd summary{cursor:pointer;color:var(--mut);font-weight:700}#grid{margin-top:12px}.micbar #cname{margin-inline-start:auto}.tabbox{margin-top:16px}.sbt2{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0}.tablyr{font:700 1.5rem "Frank Ruhl Libre",serif;color:var(--gold2);margin:8px 0 4px;min-height:1.6em}#tab{direction:ltr;overflow:hidden}.tabsvg{width:100%;height:auto;display:block}.tabsvg .tl{font:700 14px ui-monospace,monospace;fill:#8d8576}.tabsvg rect{fill:#1c1a1f;stroke:#4a453a}.tabsvg text{font:800 15px Heebo,Arial;fill:#e7e1d4}.tabsvg .tnow rect{fill:#37d67a;stroke:#fff;stroke-width:2}.tabsvg .tnow text{fill:#0d0d0f}.tabsvg .tdone{opacity:.35}.tabmsg{font-weight:800;font-size:1.1rem;color:#f1d47a;min-height:1.4em}.mini{position:fixed;left:16px;top:96px;z-index:60;width:132px;background:#141216ee;border:2px solid #3a352c;border-radius:16px;padding:8px 10px;text-align:center;box-shadow:0 10px 30px #0009;backdrop-filter:blur(6px)}.mini[hidden]{display:none}.mini small{display:block;color:var(--mut);font-size:.72rem}.mini b{font:900 1.3rem Heebo,Arial;direction:ltr;display:block}.mini.ok{border-color:#37d67a}.mini.bad{border-color:#ff5a4d}.mini.bad b{color:#ff8a80}.mini.ok b{color:#37d67a}.mbar{position:relative;height:10px;border-radius:6px;margin:4px 0;direction:ltr;background:linear-gradient(90deg,#5a1a16,#4a3206 38%,#0e5a2e 46%,#0e5a2e 54%,#4a3206 62%,#5a1a16)}#mneedle{position:absolute;top:-3px;bottom:-3px;left:50%;width:4px;margin-left:-2px;border-radius:2px;background:#fff;transition:left .15s}.mini span{font-weight:800;font-size:.85rem;direction:ltr;display:block}@media(max-width:700px){.mini{top:auto;bottom:90px;left:10px;width:112px}}.live{display:none;align-items:center;gap:10px;background:#141216;border:2px solid #3a352c;border-radius:14px;padding:6px 14px;min-width:170px;position:relative;overflow:hidden}.live.on{display:flex}.live small{color:var(--mut)}.live bdi{font:900 1.8rem Heebo,Arial;color:#f1d47a}.live.match{border-color:#37d67a}.live.match bdi{color:#37d67a}.live i{position:absolute;bottom:0;right:0;height:4px;background:#37d67a;transition:width .15s}.crs{background:linear-gradient(160deg,#1d1a12,#141216);border:1px solid #4a3f26;border-radius:22px;padding:14px 16px;margin:0 0 16px}.crh{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}.crh h2{margin:0;font-size:1.3rem;color:var(--gold2)}#ctxt{color:var(--mut);font-weight:700}.cbar{height:8px;background:#2c2a26;border-radius:9px;overflow:hidden;margin:10px 0}.cbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#d4af37,#37d67a);transition:width .6s}#course{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}.cs{font:inherit;color:var(--ink);background:#1c1a1f;border:2px solid #3a352c;border-radius:12px;padding:6px 2px;cursor:pointer;display:grid;justify-items:center;gap:1px}.cs b{font-size:.75rem;color:var(--mut)}.cs bdi{font:800 1.15rem Heebo,Arial}.cs span{font-size:.65rem;color:#37d67a;letter-spacing:1px}.cs.done{border-color:#37d67a55;background:#0e2a1a}.cs.next{border-color:var(--gold);box-shadow:0 0 0 3px #d4af3733;animation:wp 1.4s infinite}.cs.cur{outline:2px solid #fff}.cnote{margin:8px 0 0;color:var(--mut);font-size:.9rem}@media(max-width:700px){#course{grid-template-columns:repeat(4,1fr)}}.yay{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none;background:radial-gradient(circle,#37d67a55,transparent 65%);animation:yf 1.6s ease-out forwards;direction:rtl}.yay b{font:900 clamp(2rem,6vw,4rem) Heebo,Arial;color:#fff;text-shadow:0 0 24px #37d67a,0 4px 10px #000}.yay span{font-weight:800;font-size:1.2rem;color:#b9f5cf;text-shadow:0 2px 6px #000}.yay i{position:absolute;left:50%;top:55%;width:10px;height:10px;border-radius:2px;animation:cf 1.2s ease-out forwards}@keyframes cf{to{transform:translate(var(--x),var(--y)) rotate(400deg);opacity:0}}@keyframes yf{0%{opacity:0;transform:scale(.7)}15%{opacity:1;transform:scale(1.08)}30%{transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.under{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center}.dir{display:flex;gap:8px}.dir button{padding:12px 18px;font-weight:800;font-size:1.05rem}.dir button:active{background:var(--gold);color:#111}
#cname{margin:0;font-size:1.25rem;color:var(--mut)}#cname bdi{font:800 2.1rem Heebo,Arial;color:var(--gold2);margin-left:8px}
.ctl2{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-end}.ctl2 label{display:flex;gap:6px;align-items:center;color:var(--mut);font-size:.92rem}.ctl2 select,.ctl2 input[type=range]{font:inherit;background:#0f0f12;color:var(--ink);border:1px solid #4a453a;border-radius:10px;padding:6px}.ctl2 input[type=range]{accent-color:var(--gold);padding:0;width:110px}.ctl2 button{padding:8px 14px;font-weight:700}.ctl2 button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}.pan2{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px}.pan2 h2{font-size:1.3rem;margin:0 0 10px;color:var(--gold2)}
#steps{list-style:none;margin:0;padding:0;display:grid;gap:10px}#steps li{display:flex;gap:12px;align-items:center;font-weight:600}#steps b{flex:none;width:42px;height:42px;border-radius:50%;color:#fff;display:grid;place-items:center;font-size:1.3rem;border:3px solid #fff}#steps .mt b{background:#3a1512;border-color:#ff7a6e;color:#ff7a6e}#steps em{font-style:normal;color:var(--gold2)}
#songs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}#songs button{padding:10px 6px;font-weight:700;display:grid}#songs small{color:var(--mut);font-weight:400;font-size:.8rem;direction:ltr}#songs button[aria-pressed=true]{border-color:#e8481c;background:#3a1610}
#lyr{max-height:260px;overflow-y:auto;scroll-behavior:smooth}#lyr p{display:flex;align-items:center;gap:12px;margin:3px 0;padding:6px 10px;border-radius:12px;font-size:1.12rem}#lyr bdi{flex:none;width:52px;text-align:center;font-weight:800;color:#111;background:var(--gold2);border-radius:9px}#lyr p.now{background:#0e3d22;outline:2px solid #37d67a}#lyr p.now bdi{background:#37d67a}#lyr p.old{opacity:.45}#lyr i{margin-right:auto;color:#37d67a;font-style:normal;letter-spacing:3px}#lyr hr{border:0;border-top:1px dashed #3a352c;margin:8px 0}#lyr .hint{color:var(--mut);font-size:1rem}
#sgmsg{min-height:1.5em;font-weight:700;color:#f1d47a;margin:8px 0 0}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}.keys div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;text-align:center}.keys b{display:block;margin-bottom:4px}
@media(max-width:900px){.ptabs button{flex:1 1 45%;border-radius:12px}.hero2,.cols,.under{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}.ctl2{justify-content:flex-start}.keys{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.rrow{grid-template-columns:repeat(7,1fr)}.rlab{grid-column:1/-1}.roots3 kbd{display:none}.roots3 bdi{font-size:1.05rem}.roots3 small{display:none}.roots{grid-template-columns:repeat(4,1fr)}.roots kbd{display:none}.ngn{padding:18px 10px 50px}.stage{padding:10px;border-radius:18px}#songs{grid-template-columns:1fr}.typ button{flex:1;padding:8px 6px}.typ kbd{display:none}}
.micbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:0 0 14px;padding:10px 0;border-bottom:1px solid #3a352c;position:sticky;top:72px;z-index:20;background:#17141a}#mic.on{background:#c0392b;color:#fff;box-shadow:none}.mlv{width:120px;height:10px;border-radius:9px;background:#2c2a26;overflow:hidden}.mlv i{display:block;height:100%;width:0;background:linear-gradient(90deg,#37d67a,#f1d47a)}.nfb{display:flex;gap:10px;align-items:stretch;margin:10px 0 0}.heard{margin:0;flex:1;min-width:220px;font-weight:800;font-size:1.3rem;padding:8px 14px;border-radius:12px;min-height:1.6em}.heard:empty{display:none}.heard.ok{background:#0e3d22;color:#b9f5cf;border:2px solid #37d67a}.heard.mid{background:#4a3206;color:#ffe0a3;border:2px solid #ffb020}.heard.bad{background:#4c1512;color:#ffc2bb;border:2px solid #ff5a4d}#neck .hd{animation:hp .9s ease-out}.tunbox{background:#141216;border:2px solid #3a352c;border-radius:16px;padding:12px 16px;margin:0 0 14px;text-align:center}.tunbox.ok{border-color:#37d67a;background:#0e2a1a}.tunbox p{margin:4px 0;font-weight:800;font-size:1.2rem}#tmsg{font-size:1rem;color:#f1d47a}.tbar{position:relative;height:46px;border-radius:12px;direction:ltr;background:linear-gradient(90deg,#5a1a16,#4a3206 35%,#0e5a2e 46%,#0e5a2e 54%,#4a3206 65%,#5a1a16)}.tbar::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;background:#fff9}#tneedle{position:absolute;top:5px;bottom:5px;left:50%;width:8px;margin-left:-4px;border-radius:4px;background:#fff;box-shadow:0 0 10px #fff;transition:left .12s}#tun[aria-pressed=true]{background:var(--gold);color:#111}@keyframes hp{from{opacity:.2}}
@media(prefers-reduced-motion:reduce){.sl.vib,.roots button.want{animation:none}}
</style>"""
NFAQ = [('האתר באמת שומע אותי?', 'כן. לוחצים על "🎤 נגן על הגיטרה שלך", מאשרים מיקרופון, בוחרים אקורד ומנגנים: האתר אומר אם הוא נקי, ואם לא – איזה מיתר לא נשמע ואיזו אצבע לתקן, ומסמן אותו באדום על הצוואר. בשירים הוא מתקדם לבד כשניגנת נכון. הצליל לא נשמר ולא נשלח.'),
        ('צריך להוריד משהו או להירשם?', 'לא. הגיטרה עובדת ישר בדפדפן, בחינם, בלי הרשמה – במחשב, בטאבלט ובטלפון.'),
        ('איך מנגנים עם המקלדת?', 'אותיות C D E F G A B בוחרות אקורד, Shift+אות = מינור, 1/2/3 מחליפים מז׳ור/מינור/ספטים. רווח או J = פריטה למטה, H = פריטה למעלה.'),
        ('ובטלפון?', 'נוגעים באקורד וגוררים את האצבע על המיתרים – כמו בגיטרה אמיתית.'),
        ('זה מחליף שיעור?', 'זה מצוין כדי להכיר אקורדים ומקצבים. אבל על גיטרה אמיתית צריך מישהו שיראה את היד – בשביל זה יש שיעור ניסיון עם ערן.'),
        ('השירים מוכרים?', 'לא – כל השירים כאן מקוריים שלנו, נכתבו במיוחד ללימוד.')]
nb = NCSS + """<article class="wrap art ngn"><p class="crumbs"><a href="/">דף הבית</a> › גיטרה וירטואלית</p>
<h1 class="h1s">🎸 נגן – והאתר מקשיב לך</h1><p class="lead">לוחצים על 🎤, בוחרים אקורד ומנגנים על הגיטרה שלך. האתר מראה מה ניגנת, מתקן, ואומר כל הכבוד. חינם.</p><ol class="how3"><li><b>1</b>לחצו <em>"נגן על הגיטרה שלך"</em> ואשרו מיקרופון</li><li><b>2</b>שימו אצבעות כמו בציור</li><li><b>3</b>פרטו – האתר אומר אם נכון ומתקן</li></ol>
<nav class="ptabs modes2" role="tablist" aria-label="מה עושים עכשיו"><button type="button" role="tab" data-p="p1" aria-selected="true">🎓 מסלול לימוד</button><button type="button" role="tab" data-p="p2" aria-selected="false">🎸 נגינה חופשית</button><button type="button" role="tab" data-p="p3" aria-selected="false">🎵 שירים</button><button type="button" role="tab" data-p="p4" aria-selected="false">🎼 התקווה</button></nav><section class="stage" aria-label="הגיטרה">
<div class="micbar"><button type="button" class="btn" id="mic">🎤 נגן על הגיטרה שלך – האתר מקשיב</button><div class="mlv" aria-hidden="true"><i id="mlv"></i></div><button type="button" class="btn ghost" id="tun" aria-pressed="false">🎚 טיונר</button><label class="sens">רגישות <input type="range" id="sens" min="1" max="10" value="6"></label><h2 id="cname" aria-live="polite"></h2></div>
<div id="tunbox" class="tunbox" hidden><p id="tnote">נגן מיתר אחד פתוח</p><div class="tbar"><i id="tneedle"></i></div><p id="tmsg" role="status" aria-live="polite"></p></div>
<div class="nfb"><p id="heard" class="heard" role="status" aria-live="polite"></p><div id="live" class="live" aria-hidden="true"></div></div>
<div id="neck"></div>
<div id="grid"></div>
<details class="snd"><summary>⚙ צליל, מקצב ומטרונום</summary><div class="under"><div class="dir"><button type="button" data-dir="D" aria-label="פריטה למטה">⬇ למטה <kbd>רווח</kbd></button><button type="button" data-dir="U" aria-label="פריטה למעלה">⬆ למעלה <kbd>H</kbd></button></div>
<div class="ctl2"><label>גיטרה <select id="inst"></select></label><label>מקצב <select id="pat"></select></label><label>קצב <input type="range" id="bpm" min="50" max="150"><b id="bpmv"></b></label><button type="button" id="met" aria-pressed="false">⏱ מטרונום</button><button type="button" id="stop">⏹</button><label>ווליום <input type="range" id="vol" min="0" max="100"></label><label><input type="checkbox" id="left"> אני שמאלי</label></div></div></details>
</section>

<section class="pan2 pp" id="p1" role="tabpanel"><div class="crh"><h2>🏆 אקורד אחרי אקורד</h2><span id="ctxt"></span></div><div class="cbar"><i id="cprog"></i></div><div id="course"></div><p class="cnote">כל אקורד נקי 3 פעמים – ועוברים לבא. ההתקדמות נשמרת.</p></section>
<section class="pan2 pp" id="p2" role="tabpanel" hidden><h2>👆 נגינה חופשית – בחר כל אקורד ונגן</h2><p class="cnote">האתר אומר מה הוא שומע ומה לתקן. כך שמים את האצבעות:</p><ul id="steps"></ul><p class="cnote">1 מורה · 2 אמה · 3 קמיצה · 4 זרת · ○ מיתר פתוח · ✕ לא מנגנים</p></section>
<section class="pan2 pp" id="p3" role="tabpanel" hidden><h2>🎵 השיר מחכה לך</h2><div id="songs"></div><div id="lyr"></div><p id="sgmsg" role="status" aria-live="polite"></p></section>
<section class="pan2 pp tabbox" id="p4" role="tabpanel" hidden><h2>🎼 התקווה – צליל אחרי צליל</h2><p class="cnote">האתר מתקדם רק כשניגנת נכון. טעית? הוא עוצר ומראה איפה לשים את האצבע.</p><div class="sbt2"><button type="button" class="btn" id="tabgo">🎸 להתחיל לנגן</button><button type="button" class="btn ghost" id="tabhear">🔊 לשמוע</button></div><p id="tablyr" class="tablyr"></p><div id="tab"></div><div class="cbar"><i id="tabbar"></i></div><p id="tabmsg" class="tabmsg" role="status" aria-live="polite"></p></section>
<noscript><p>כדי לנגן צריך להפעיל JavaScript בדפדפן.</p></noscript>
<h2>שאלות נפוצות</h2>""" + ''.join('<details><summary>' + q + '</summary><p>' + a + '</p></details>' for q, a in NFAQ) + """
<p>👉 <a href="/efektim.html">מולטי אפקט</a> · <a href="/tirgul.html">תרגול עם מיקרופון</a> · <a href="/akordim.html">טבלת אקורדים</a></p>
<aside class="cta"><h2>מוכנים לגיטרה אמיתית?</h2><p>שיעור אישי 1:1 עם ערן – ברמת גן או אונליין.</p><a class="btn" href="/#contact">לשיעור ניסיון</a></aside></article>
<div id="mini" class="mini" hidden aria-hidden="true"><small>טיונר</small><b id="mn">–</b><div class="mbar"><i id="mneedle"></i></div><span id="mc"></span></div><script>document.querySelectorAll('.ptabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.ptabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});document.querySelectorAll('.pp').forEach(function(p){p.hidden=p.id!==b.dataset.p})}})</script><script src="/mic-engine.js"></script><script src="/nagen.js"></script>"""
page('nagen.html', 'גיטרה וירטואלית אונליין – לנגן וללמוד אקורדים בחינם | ערן לוי', 'גיטרה וירטואלית בעברית: 21 אקורדים עם מספרי אצבעות, 3 גיטרות, מקצבים, מטרונום ושירים מקוריים שמחכים לך. מנגנים עם העכבר, המקלדת או בטלפון – חינם, בלי הרשמה.', nb,
     [{'@context': 'https://schema.org', '@type': ['WebApplication', 'LearningResource'], 'name': 'גיטרה וירטואלית – ערן לוי', 'inLanguage': 'he-IL', 'applicationCategory': 'MusicApplication', 'operatingSystem': 'Any', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'ILS'}, 'url': DOMAIN + '/nagen.html', 'author': {'@type': 'Person', 'name': 'ערן לוי'}},
      {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in NFAQ]}])

# ---------- multi-effect (efektim.js) ----------
EB = "<style>"+'\n.gfx{--bg:#0d0d0f;--card:#17171b;--line:#2a2a30;--fg:#f2f2f2;--mut:#9a9aa3;--acc:#e8b04a}\n.gfx{max-width:960px;padding-top:18px;--fg:#f2f2f2;--acc:#d4af37}\nh1{font-weight:300;letter-spacing:.05em;margin:.2em 0 .1em}.gfx>p{color:var(--mut);margin:0 0 14px}\n#go{width:100%;padding:16px;border:0;border-radius:14px;background:var(--acc);color:#111;font-size:1.2rem;font-weight:800;cursor:pointer}\n#go.on{background:#2a2a30;color:var(--fg)}\n.meter{height:10px;background:#222;border-radius:9px;overflow:hidden;margin:12px 0 4px}.meter i{display:block;height:100%;width:0;background:linear-gradient(90deg,#4caf50,#e8b04a,#e53935)}\n.row{display:flex;justify-content:space-between;color:var(--mut);font-size:.85rem}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-top:14px}\n.fx{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}\n.fx select{width:100%;margin-top:4px;background:#0f0f12;color:var(--fg);border:1px solid var(--line);border-radius:8px;padding:6px}.fx h2{font-size:1rem;margin:0 0 10px;display:flex;justify-content:space-between;align-items:center}\n.sw{width:46px;height:26px;border-radius:99px;background:#333;position:relative;cursor:pointer;border:0}\n.sw::after{content:"";position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#888;transition:.2s}\n.sw.on{background:var(--acc)}.sw.on::after{right:23px;background:#111}\nlabel{display:block;font-size:.85rem;color:var(--mut);margin-top:8px}\ninput[type=range]{width:100%;accent-color:var(--acc)}\n.pre{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.pre button{flex:1;min-width:110px;padding:10px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer;font-weight:700}\n.pre button.sel{border-color:var(--acc);color:var(--acc)}\n#msg{color:#ff8a80;margin-top:8px;min-height:1.2em}\nsmall{color:var(--mut)}\n'+".gfx label{display:block}.gfx details{margin:6px 0}</style>" + '<article class="wrap art gfx">' + '\n<p class="crumbs"><a href="/">דף הבית</a> › מולטי אפקט</p><h1>🎛 מולטי אפקט לגיטרה – אונליין בחינם</h1>\n<p>חבר Guitar Link ואוזניות, לחץ הפעל ואשר מיקרופון. ה-Noise Gate משתיק רעש כשלא מנגנים.</p>\n<button id="go">▶ הפעל</button><div id="msg"></div>\n<div class="meter"><i id="lvl"></i></div><div class="row"><span>עוצמת כניסה</span><span id="db">–</span></div>\n<div class="pre">\n<button data-p="clean">קלין</button><button data-p="crunch">קראנץ\'</button><button data-p="rock">רוק</button><button data-p="metal">מטאל</button><button data-p="ambient">אמביינט</button><button data-p="funk">פאנק וואה</button><button data-p="surf">סרף</button><button data-p="psych">פסיכדלי</button><button data-p="fuzz">פאז 70׳</button>\n</div>\n<div class="grid">\n<div class="fx"><h2>Noise Gate <button class="sw on" data-sw="gate"></button></h2>\n<label>סף (dB): <b id="v_gth"></b></label><input type="range" id="gth" min="-80" max="-20" value="-52"></div>\n<div class="fx"><h2>Compressor <button class="sw" data-sw="comp"></button></h2>\n<label>לחיצה: <b id="v_cmp"></b></label><input type="range" id="cmp" min="0" max="100" value="50"></div>\n<div class="fx"><h2>Wah <button class="sw" data-sw="wah"></button></h2>\n<label>מצב: <select id="wahm"><option value="auto">אוטו-וואה (לפי הנגינה)</option><option value="lfo">וואה מתנדנד</option><option value="man">ידני (פדל)</option></select></label>\n<label>פדל / רגישות: <b id="v_wahp"></b></label><input type="range" id="wahp" min="0" max="100" value="55"></div>\n<div class="fx"><h2>Drive <button class="sw on" data-sw="drive"></button></h2>\n<label>סוג: <select id="dtype"><option value="od">Overdrive</option><option value="dist">Distortion</option><option value="fuzz">Fuzz</option></select></label>\n<label>Gain: <b id="v_gain"></b></label><input type="range" id="gain" min="0" max="100" value="30"></div>\n<div class="fx"><h2>EQ</h2>\n<label>Bass: <b id="v_bass"></b></label><input type="range" id="bass" min="-12" max="12" value="2">\n<label>Mid: <b id="v_mid"></b></label><input type="range" id="mid" min="-12" max="12" value="0">\n<label>Treble: <b id="v_treb"></b></label><input type="range" id="treb" min="-12" max="12" value="1"></div>\n<div class="fx"><h2>Chorus <button class="sw" data-sw="chorus"></button></h2>\n<label>עומק: <b id="v_chd"></b></label><input type="range" id="chd" min="0" max="100" value="40"></div>\n<div class="fx"><h2>Phaser <button class="sw" data-sw="phaser"></button></h2>\n<label>מהירות: <b id="v_phs"></b></label><input type="range" id="phs" min="5" max="100" value="25"></div>\n<div class="fx"><h2>Flanger <button class="sw" data-sw="flanger"></button></h2>\n<label>עומק: <b id="v_fld"></b></label><input type="range" id="fld" min="0" max="100" value="50"></div>\n<div class="fx"><h2>Tremolo <button class="sw" data-sw="trem"></button></h2>\n<label>מהירות: <b id="v_trs"></b></label><input type="range" id="trs" min="1" max="100" value="35">\n<label>עומק: <b id="v_trd"></b></label><input type="range" id="trd" min="0" max="100" value="60"></div>\n<div class="fx"><h2>Delay <button class="sw" data-sw="delay"></button></h2>\n<label>זמן (ms): <b id="v_dt"></b></label><input type="range" id="dt" min="60" max="900" value="380">\n<label>חזרות: <b id="v_dfb"></b></label><input type="range" id="dfb" min="0" max="85" value="35">\n<label>מיקס: <b id="v_dmix"></b></label><input type="range" id="dmix" min="0" max="100" value="30"></div>\n<div class="fx"><h2>Reverb <button class="sw on" data-sw="rev"></button></h2>\n<label>מיקס: <b id="v_rmix"></b></label><input type="range" id="rmix" min="0" max="100" value="22"></div>\n<div class="fx"><h2>Master</h2>\n<label>ווליום: <b id="v_vol"></b></label><input type="range" id="vol" min="0" max="100" value="60">\n<small>אם יש דיליי בשמיעה – זה מהדפדפן/Windows, לא מהגיטרה.</small></div>\n</div>\n' + """<h2>מה צריך?</h2><p>גיטרה חשמלית, כבל, ממשק USB (למשל Guitar Link) ואוזניות. מחברים, פותחים את הדף בכרום, לוחצים הפעל ומאשרים מיקרופון.</p>
<h2>שאלות נפוצות</h2><details><summary>יש רעש כשאני לא מנגן</summary><p>מזיזים את הסף של ה-Noise Gate ימינה עד שהרעש נעלם. מנתקים את מטען המחשב הנייד – הוא גורם לזמזום.</p></details><details><summary>יש דיליי בשמיעה</summary><p>שומעים באוזניות דרך הממשק, ובהגדרות הסאונד של Windows מכבים "Listen to this device".</p></details><details><summary>הצליל נשמר?</summary><p>לא. הכל רץ בתוך הדפדפן שלך בלבד.</p></details>
<p>👉 <a href="/nagen.html">גיטרה וירטואלית</a> · <a href="/tirgul.html">תרגול אקורדים עם מיקרופון</a></p><aside class="cta"><h2>רוצים סאונד כמו על במה?</h2><p>בשיעור עם ערן לומדים גם להוציא סאונד נכון מהמגבר והאפקטים.</p><a class="btn" href="/#contact">לשיעור ניסיון</a></aside></article><script src="/efektim.js"></script>"""
page('efektim.html', 'מולטי אפקט לגיטרה אונליין בחינם | ערן לוי', 'מולטי אפקט לגיטרה חשמלית בדפדפן: דיסטורשן, דיליי, ריוורב, כורוס ועוד, 9 סאונדים מוכנים. מחברים Guitar Link ומנגנים – חינם.', EB,
     [{'@context': 'https://schema.org', '@type': 'WebApplication', 'name': 'מולטי אפקט לגיטרה – ערן לוי', 'inLanguage': 'he-IL', 'applicationCategory': 'MusicApplication', 'operatingSystem': 'Any', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'ILS'}, 'url': DOMAIN + '/efektim.html'}])

urls = [('/', '1.0'), ('/nagen.html', '0.95'), ('/efektim.html', '0.85'), ('/tirgul.html', '0.9'), ('/akordim.html', '0.8'), ('/videos.html', '0.6'), ('/galeria.html', '0.7'), ('/card.html', '0.4'), ('/articles/', '0.8')] + [('/articles/' + s + '.html', '0.7') for s, *_ in ARTS] + [('/' + c + '.html', '0.6') for c, *_ in CITIES] + [('/negishut.html', '0.3'), ('/pratiyut.html', '0.3'), ('/takanon.html', '0.3')]
open(OUT + '/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('<url><loc>' + DOMAIN + u + '</loc><lastmod>' + TODAY + '</lastmod><priority>' + p + '</priority></url>\n' for u, p in urls) + '</urlset>\n')
print('extras ok', len(urls))
