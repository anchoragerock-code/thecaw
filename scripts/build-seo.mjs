// Builds the crawlable pages (en/, ru/, sr/), sitemap.xml and robots.txt from data.js and the page copy below.
// The app itself is a single page that fills in its text with JavaScript; these pages give search engines
// (and parents) plain text: what The Caw is, and the headlines of the newest issue.
// Runs by itself: tools/build.py calls it after every build, and .github/workflows/seo.yml reruns it every Saturday morning (when the new issue's date arrives).
// By hand: node scripts/build-seo.mjs   (node scripts/build-seo.mjs --check only reports whether the files are stale)
import fs from 'node:fs';
import vm from 'node:vm';
const SITE = 'https://thecaw.app';
const w = {};
vm.runInNewContext(fs.readFileSync('data.js', 'utf8'), { window: w });
// Issues are built ahead of time, so only list issues whose date has come.
// --today=YYYY-MM-DD pins the date; --as-committed pins it to the lastmod already in sitemap.xml
// (CI uses that one: the pages must match the newest issue they were built for, and must not go "stale" just because a later issue's date arrived).
const arg = process.argv.find(a => a.startsWith('--today='));
const committed = process.argv.includes('--as-committed') && fs.existsSync('sitemap.xml') ? (fs.readFileSync('sitemap.xml', 'utf8').match(/<lastmod>(\d{4}-\d\d-\d\d)<\/lastmod>/) || [])[1] : null;
const today = (arg && arg.slice(8)) || committed || new Date().toISOString().slice(0, 10);
const issues = w.CAW_ISSUES.filter(i => i.status === 'published' && i.date <= today);
const latest = issues[issues.length - 1];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const heads = lang => latest.stories.map((s, i) => (lang !== 'en' && latest.i18n?.[lang]?.[`stories.${i}.headline`]) || s.headline);
const MON = { en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  ru: ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
  sr: ['januar','februar','mart','april','maj','jun','jul','avgust','septembar','oktobar','novembar','decembar'] };
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
const dateStr = (lang, iso) => { const [y, m, d] = iso.split('-').map(Number); return lang === 'en' ? `${MON.en[m - 1]} ${ord(d)}, ${y}` : lang === 'ru' ? `${d} ${MON.ru[m - 1]} ${y}` : `${d}. ${MON.sr[m - 1]} ${y}.`; };
const T = {
  en: { htmlLang: 'en', title: 'News for Kids: The Caw, a free weekly kids’ newspaper (ages 7 to 12)', desc: 'Kid-safe news for kids aged 7 to 12, every Saturday: good news stories, animals, space, inventions, a quiz, reviews, recipes and jokes. The Caw is free, with no ads.',
    h1: 'News for kids: The Caw, a weekly kids’ newspaper', lead: 'Good news from around the world, written for kids 7 to 12 to read all by themselves. A new issue comes out every Saturday.',
    open: 'Open The Caw', what: 'What is inside', items: ['8 good news stories every week: animals, nature, space, dinosaurs, inventions, sports, kids who did something brave, and more','3 reviews (a game, a movie, an album, a book or an app), a kids’ recipe, a funny story or joke, a famous prank and “On this day”','A Saturday quiz, a crow to dress up and Caw Radio with calm music','Words explained right in the text, and a link to the original source for every story'],
    free: 'Free and gentle', freeP: 'The Caw is completely free. There are no ads, no accounts, no comments and no chat. Every story is checked for kids, and grown-ups can read how little data the app keeps in the privacy policy.',
    langs: 'Read in English, Русский or Srpski', latest: 'In the newest issue', issueOf: 'Issue of', priv: 'Privacy policy', ageH: 'For parents and teachers', ageP: 'The app works in any browser and can be added to a phone or tablet home screen. It also works offline once this week’s issue is loaded.' },
  ru: { htmlLang: 'ru', title: 'Новости для детей: The Caw, бесплатная детская газета (7–12 лет)', desc: 'Безопасные новости для детей 7–12 лет каждую субботу: добрые истории, животные, космос, изобретения, викторина, обзоры, рецепты и шутки. The Caw бесплатна и без рекламы.',
    h1: 'Новости для детей: еженедельная детская газета The Caw', lead: 'Добрые новости со всего мира, которые дети 7–12 лет читают сами. Новый выпуск выходит каждую субботу.',
    open: 'Открыть The Caw', what: 'Что внутри', items: ['8 добрых новостей в неделю: животные, природа, космос, динозавры, изобретения, спорт, дети-герои и многое другое','3 обзора (игра, фильм, альбом, книга или приложение), детский рецепт, смешная история или шутка, знаменитый розыгрыш и «В этот день»','Субботняя викторина, ворона, которую можно наряжать, и Caw Radio со спокойной музыкой','Подсказки к словам прямо в тексте и ссылка на первоисточник у каждой новости'],
    free: 'Бесплатно и спокойно', freeP: 'The Caw полностью бесплатна. Здесь нет рекламы, аккаунтов, комментариев и чата. Каждая новость проверяется для детей, а родители могут прочитать в политике конфиденциальности, как мало данных хранит приложение.',
    langs: 'Читайте на английском, русском или сербском', latest: 'В последнем выпуске', issueOf: 'Выпуск от', priv: 'Политика конфиденциальности', ageH: 'Родителям и учителям', ageP: 'Приложение работает в любом браузере, его можно добавить на главный экран телефона или планшета. Когда выпуск недели загружен, оно работает и без интернета.' },
  sr: { htmlLang: 'sr-Latn', title: 'Vesti za decu: The Caw, besplatne dečje novine (7–12 godina)', desc: 'Bezbedne vesti za decu od 7 do 12 godina svake subote: dobre priče, životinje, svemir, pronalasci, kviz, recenzije, recepti i šale. The Caw je besplatan i bez reklama.',
    h1: 'Vesti za decu: nedeljne dečje novine The Caw', lead: 'Dobre vesti iz celog sveta koje deca od 7 do 12 godina čitaju sama. Novi broj izlazi svake subote.',
    open: 'Otvori The Caw', what: 'Šta je unutra', items: ['8 dobrih vesti nedeljno: životinje, priroda, svemir, dinosaurusi, pronalasci, sport, hrabra deca i još mnogo toga','3 recenzije (igra, film, album, knjiga ili aplikacija), dečji recept, smešna priča ili šala, čuvena podvala i „Na današnji dan“','Subotnji kviz, vrana koju možeš da obučeš i Caw Radio sa mirnom muzikom','Objašnjenja reči odmah u tekstu i veza ka izvoru za svaku vest'],
    free: 'Besplatno i mirno', freeP: 'The Caw je potpuno besplatan. Nema reklama, naloga, komentara ni četa. Svaka vest je proverena za decu, a roditelji u politici privatnosti mogu da pročitaju koliko malo podataka aplikacija čuva.',
    langs: 'Čitaj na engleskom, ruskom ili srpskom', latest: 'U najnovijem broju', issueOf: 'Broj od', priv: 'Politika privatnosti', ageH: 'Za roditelje i nastavnike', ageP: 'Aplikacija radi u svakom pregledaču, a može da se doda na početni ekran telefona ili tableta. Kad se nedeljni broj učita, radi i bez interneta.' }
};
const FAQ = {
  en: [['Is there a news site for kids that is safe and free?','Yes. The Caw is a free weekly kids’ newspaper with good news, no ads, no comments, no chat and no accounts. Every story is written in simple words for ages 7 to 12.'],
    ['What kind of news does The Caw have?','Animals, nature, space, dinosaurs, inventions, technology, sports without scandals, kids who did something brave, art and music, food, the ocean, records and funny facts, plus a “Coming up” list of events around the world.'],
    ['Is it good news only?','Yes. The Caw picks cheerful, kind and curious stories and leaves out scary and grown-up topics, so children can read it on their own.'],
    ['How often does a new issue come out?','Every Saturday. Each issue has 15 cards: 8 kids news stories, 3 reviews, a recipe, a joke or funny story, a famous prank and “On this day”.'],
    ['Is The Caw good for school, reading practice and learning English?','It is written for ages 7 to 12 with word hints inside the text, a quiz and a link to the original source for every story, so it works well for reading practice at home or in class. It is also available in Russian and Serbian.'],
    ['Does The Caw cost anything?','No. The Caw is completely free and has no ads. It works in any browser and can be added to a phone or tablet like an app.']],
  ru: [['Есть ли безопасный и бесплатный новостной сайт для детей?','Да. The Caw — бесплатная еженедельная детская газета с добрыми новостями: без рекламы, комментариев, чата и аккаунтов. Каждая новость написана простыми словами для детей 7–12 лет.'],
    ['Какие новости есть в The Caw?','Животные, природа, космос, динозавры, изобретения, техника, спорт без скандалов, дети-герои, искусство и музыка, еда, океан, рекорды и курьёзы, а ещё список «Скоро» с событиями в мире.'],
    ['Это только хорошие новости?','Да. The Caw выбирает весёлые, добрые и познавательные истории и обходит страшные и взрослые темы, чтобы ребёнок мог читать сам.'],
    ['Как часто выходит новый выпуск?','Каждую субботу. В выпуске 15 карточек: 8 детских новостей, 3 обзора, рецепт, шутка или смешная история, знаменитый розыгрыш и «В этот день».'],
    ['Подходит ли The Caw для школы и практики чтения?','Газета написана для детей 7–12 лет: в тексте есть подсказки к словам, викторина и ссылка на первоисточник у каждой новости, так что она удобна для чтения дома и в классе. Есть версии на английском и сербском, их можно использовать и для практики языка.'],
    ['Сколько это стоит?','Ничего. The Caw полностью бесплатна и без рекламы. Она работает в любом браузере и добавляется на телефон или планшет как приложение.']],
  sr: [['Postoje li bezbedni i besplatni sajtovi sa vestima za decu?','Da. The Caw je besplatne nedeljne dečje novine sa dobrim vestima: bez reklama, komentara, četa i naloga. Svaka vest je napisana jednostavnim rečima za decu od 7 do 12 godina.'],
    ['Kakve vesti ima The Caw?','Životinje, priroda, svemir, dinosaurusi, pronalasci, tehnika, sport bez skandala, hrabra deca, umetnost i muzika, hrana, okean, rekordi i zanimljivosti, kao i spisak „Uskoro“ sa događajima širom sveta.'],
    ['Da li su to samo dobre vesti?','Da. The Caw bira vesele, lepe i zanimljive priče, a zastrašujuće i odrasle teme izostavlja, pa dete može da čita samo.'],
    ['Koliko često izlazi novi broj?','Svake subote. Svaki broj ima 15 kartica: 8 dečjih vesti, 3 recenzije, recept, šalu ili smešnu priču, čuvenu podvalu i „Na današnji dan“.'],
    ['Da li je The Caw dobar za školu i vežbanje čitanja?','Pisan je za decu od 7 do 12 godina, sa objašnjenjima reči u tekstu, kvizom i vezom ka izvoru za svaku vest, pa je koristan za čitanje kod kuće i u učionici. Postoji i na engleskom i ruskom.'],
    ['Koliko košta?','Ništa. The Caw je potpuno besplatan i bez reklama. Radi u svakom pregledaču, a može da se doda na telefon ili tablet kao aplikacija.']]
};
const FAQH = { en: 'Questions about kids’ news', ru: 'Вопросы о новостях для детей', sr: 'Pitanja o vestima za decu' };
const hreflang = () => [['en', 'en/'], ['ru', 'ru/'], ['sr-Latn', 'sr/'], ['x-default', '']].map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE}/${p}">`).join('\n');
const CSP = "default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'";
const page = lang => {
  const t = T[lang], url = `${SITE}/${lang}/`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebApplication', name: 'The Caw', url: SITE + '/', description: t.desc, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', isAccessibleForFree: true, audience: { '@type': 'PeopleAudience', suggestedMinAge: 7, suggestedMaxAge: 12 }, inLanguage: ['en', 'ru', 'sr-Latn'], offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    { '@type': 'FAQPage', mainEntity: FAQ[lang].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'WebSite', name: 'The Caw', url: SITE + '/', inLanguage: t.htmlLang } ] };
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
${hreflang()}
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Caw">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Caw: a crow reading a newspaper">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<meta name="theme-color" content="#FFF4DC">
<link rel="icon" href="../icon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="manifest" href="../manifest.webmanifest">
<link rel="stylesheet" href="../fonts/fonts.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
body{margin:0;background:#FBF1DA;color:#243B35;font:18px/1.55 'PT Serif',Georgia,serif}
main{max-width:680px;margin:0 auto;padding:12px 18px 48px}
.mast{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;margin:0}
.mast img{width:104px;height:auto;justify-self:start;margin-bottom:-4px}
.mast .name{font-family:UnifrakturMaguntia,serif;font-size:48px;line-height:1;text-align:center;padding-bottom:8px}
.dateline{position:relative;z-index:2;background:var(--bg,#FBF1DA);border-top:3px double #243B35;border-bottom:2px solid #243B35;padding:6px 0;margin:0 0 18px;display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:800;flex-wrap:wrap}
h1,h2,h3{font-family:'Pangolin','PT Serif',serif;font-weight:700;line-height:1.2}h1{font-size:30px;margin:0 0 10px}h2{font-size:22px;margin:28px 0 6px}h3{font-size:18px;margin:18px 0 2px}
a{color:#243B35;font-weight:700}
.go{display:inline-block;background:#FFCB47;color:#243B35;border:2px solid #243B35;border-radius:999px;padding:10px 22px;font-weight:800;text-decoration:none;margin:8px 0}
li{margin:6px 0}
.langs a{margin-right:14px}
</style>
</head>
<body>
<main>
<div class="mast"><img src="../crow-head.svg" alt="" width="104" height="80"><span class="name"><img src="../img/ui/masthead.webp" alt="The Caw" style="height:44px;width:auto;display:block"></span><span></span></div>
<div class="dateline"><span>${esc(t.issueOf)} ${esc(dateStr(lang, latest.date))}</span><span>${esc(t.langs)}</span></div>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.lead)}</p>
<p><a class="go" href="${SITE}/?lang=${lang}">${esc(t.open)}</a></p>
<h2>${esc(t.what)}</h2>
<ul>${t.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
<h2>${esc(t.latest)}</h2>
<ul>${heads(lang).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
<h2>${esc(t.free)}</h2>
<p>${esc(t.freeP)}</p>
<h2>${esc(FAQH[lang])}</h2>
${FAQ[lang].map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<h2>${esc(t.ageH)}</h2>
<p>${esc(t.ageP)}</p>
<p class="langs"><a href="../en/" hreflang="en" lang="en">English</a><a href="../ru/" hreflang="ru" lang="ru">Русский</a><a href="../sr/" hreflang="sr-Latn" lang="sr-Latn">Srpski</a></p>
<p><a href="../privacy.html">${esc(t.priv)}</a> · <a href="mailto:hello@thecaw.app">hello@thecaw.app</a></p>
</main>
</body>
</html>
`;
};
const sitemap = () => {
  const alt = hreflang().replace(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g, '<xhtml:link rel="alternate" hreflang="$1" href="$2"/>');
  const u = (p, extra = '') => `<url><loc>${SITE}/${p}</loc><lastmod>${latest.date}</lastmod>${extra}</url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'en/', 'ru/', 'sr/'].map(p => u(p, alt.split('\n').join(''))).join('\n')}
<url><loc>${SITE}/privacy.html</loc><lastmod>${latest.date}</lastmod></url>
</urlset>
`;
};
const robots = `User-agent: *
Allow: /
Disallow: /radio/*.mp3$

Sitemap: ${SITE}/sitemap.xml
`;
const out = { 'en/index.html': page('en'), 'ru/index.html': page('ru'), 'sr/index.html': page('sr'), 'sitemap.xml': sitemap(), 'robots.txt': robots };
const check = process.argv.includes('--check');
let stale = 0;
for (const [f, c] of Object.entries(out)) {
  if (check) { if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== c) { stale++; console.log('stale ' + f); } }
  else { fs.mkdirSync(f.split('/').slice(0, -1).join('/') || '.', { recursive: true }); fs.writeFileSync(f, c); console.log('wrote ' + f); }
}
if (check) { console.log(stale ? 'run: node scripts/build-seo.mjs' : 'seo pages are fresh'); process.exit(stale ? 1 : 0); }
