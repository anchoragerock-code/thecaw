/* The Caw in three languages: English (the master), Russian and Serbian (Latin script).
   Interface strings live here; translated issues come from issues/<week>/i18n/<lang>.json via build.py.
   Language is chosen on the home screen and remembered on this device (localStorage "caw-lang"). */
(function(){
const LANGS=[['en','English'],['ru','Русский'],['sr','Srpski']];
const KEY='caw-lang';
function pick(){
  try{const q=new URLSearchParams(location.search).get('lang');if(q&&LANGS.some(l=>l[0]===q)){try{localStorage.setItem(KEY,q)}catch(e){}return q}}catch(e){}
  try{const v=localStorage.getItem(KEY);if(v&&LANGS.some(l=>l[0]===v))return v}catch(e){}
  const n=(navigator.languages||[navigator.language||'en']).map(x=>String(x).toLowerCase());
  for(const x of n){if(x.startsWith('ru')||x.startsWith('uk')||x.startsWith('be'))return 'ru';if(/^(sr|hr|bs|sh|cnr|me)/.test(x))return 'sr';if(x.startsWith('en'))return 'en'}
  return 'en';
}
const LANG=pick();
/* plural: en one/other; ru and sr one/few/many (1, 2-4, 5+ with the 11-14 exception) */
const pl=(n,a,b,c)=>{n=Math.abs(+n||0);if(LANG==='en')return n===1?a:b;const d=n%10,h=n%100;return d===1&&h!==11?a:d>=2&&d<=4&&(h<12||h>14)?b:(c===undefined?b:c)};
const F={en:n=>pl(n,'feather','feathers'),ru:n=>pl(n,'перо','пера','перьев'),sr:n=>pl(n,'pero','pera','pera')};
const fe=n=>n+' '+F[LANG](n);

const S={
en:{
 hello:'Caw caw, the new issue just landed!',draft:"Psst, this is a draft and a grown-up editor hasn't checked it yet",
 comingH:'Coming up',comingSub:'Cool stuff coming soon around the world, so mark your calendar',quizH:'Saturday quiz',moreIssues:'More issues',pastSub:n=>n+' issues on the shelf. Swipe to see older ones',pastNow:'Reading now',pfAll:'All',pfGo:'Keep reading',pfNew:'New',pfNewTag:'NEW',pastDone:'Read!',
 note:'The Caw retells every story for kids and links to where the news came from. Photos are free to use, and you\'ll find who took them under each one. <a href="privacy.html">Privacy</a>',
 read:'read',done:'Done',safe:'Safe 0+',bigger:'Bigger text',lang:'Language',
 myCrow:'My crow',feathersH:'Feathers',how:'<li><b>+5</b>for each story you read and get right</li><li><b>+ more</b>for every badge</li><li class="big"><b>+50</b>for every Saturday quiz you pass</li>',
 never:'The crow never takes feathers or badges away, even if you miss a week.',toShop:'Off to the crow shop!',badgesH:'Badges',mapH:'Globetrotter map',
 instH:'Put The Caw on your home screen',instBtn:'Install The Caw',grown:'For grown-ups',toTop:'Back to the top',toFeed:'Back to the feed',
 lH:'Write to The Caw',lSub:'Got a story idea, a quiz answer or just a hello? Write it here, and a grown-up will send it for you.',lKind:'What are you writing?',lIdea:'A story idea',lAnswer:'My answer to the quiz',lHi:'Just saying hi',lCrow:'My crow drawing',lCrowHint:'Draw your own crow on paper! A grown-up will take a photo of the drawing and attach it to the email. Just the drawing please, no faces. Each week we pick one, and it becomes the Crow of the week all over The Caw.',cowH:'Crow of the week',cowBy:(n,a)=>'by '+n+(a?', '+a:''),cowSend:'Send us your crow',cowHow:'How it works',cowNone:'No drawing picked this week yet. Yours could be next!',cH:'Crow of the week contest',cSub:'Every week one reader\'s drawing becomes the crow of The Caw.',cS1:'Draw your own crow on paper. Any colors, any hat, any mood!',cS2:'Ask a grown-up to take a photo of the drawing and send it to us with a letter.',cS3:'Each week we pick one drawing. For the whole issue it sits in the header of The Caw instead of our crow, signed with your nickname and age.',cRulesH:'The rules',cR1:'Only a drawing you made yourself.',cR2:'Just the drawing: no faces, real names, school or address in the photo.',cR3:'A grown-up sends it, and a grown-up can ask us to take it down at any time.',lName:'Your Caw nickname',lNick:'Another one',lNickHint:'Your nickname is made from safe words, so nobody learns your real name. We print it with your age if your letter or drawing makes it into an issue.',lAge:'Age',lText:'Your letter',lPh:'Dear Caw…',lSafe:'Please don\'t write your last name, school, address or phone number.',lAsk:'Ask a grown-up to send it',lEmpty:'Write a few words first',
 gH:'For grown-ups',gQ:'To send this letter, answer: {0} × {1} = ?',gNote:'Your mail app will open with the letter to hello@thecaw.app, sent from your address. If we print it, we only show a first name and age.',gOk:'Open it in my mail app',gNo:'Not now',gWrong:'Not quite, try again',lThanks:'Thanks! The crow can\'t wait to read your letter',lEnd:'Write to the crow',
 grownP:'The Caw keeps progress on this device only. There are no accounts, ads or chats, and nothing costs real money. Here\'s the whole story in our <a href="privacy.html">privacy policy</a>.',
 testBtns:'Test buttons for this early version',give50:'Give 50 feathers',markRead:'Mark this week as read',startOver:'Start over',
 shopH:'Crow shop',shopNote:'Feathers come from reading and badges, never from real money',navToday:'This week',navCrow:'My crow',navShop:'Shop',navAbout:'About',navRadio:'Radio',
 yourCrow:'Your crow',tapAny:'Tap anything below and your crow will try it on',pickFun:'Pick something fun',
 wearingNow:'Your crow is wearing this right now',already:"It's already yours",wearingIt:'Wearing it',takeOff:'Take it off',wearIt:'Wear it',
 costsHave:(p,b)=>'It costs '+fe(p)+' and you have '+b,buyFor:p=>'Buy for '+fe(p),costsEarn:p=>'It costs '+fe(p)+', so read a few more stories to earn them',needMore:n=>'Need '+n+' more '+F.en(n),
 wearing:'Wearing',yours:'Yours',noIssue:'No issue yet because the crow is still out collecting news',
 storiesN:n=>n+' '+pl(n,'story','stories'),newsh:n=>"This week's "+n+' '+pl(n,'story','stories'),
 hsub:(n,x)=>n+' news '+pl(n,'story','stories')+(x?' plus '+x+' fun '+pl(x,'page','pages'):'')+', fresh from the crow and ready whenever you are',
 min:'min',readTag:'Read',doneTag:'✓ Done',funKick:'Fun page!',inYear:y=>'In '+y,serves:s=>'serves '+s,jokesN:n=>n+' '+pl(n,'joke','jokes'),age:a=>'Age '+a,
 moreOn:n=>'More on '+n+' ↗',quizPassed:"You crushed this week's quiz! Want another go?",quizOpenTxt:n=>n+" questions about this week's stories, and there's no timer",
 quizLocked:"It opens on Saturday, so read the stories first and you'll ace it!",endFull:'Wow, you read the whole issue!',endNot:"That's all for this week, folks!",
 endPFull:n=>'You read all '+n+' stories, high five! ',endPNot:n=>"There's nothing after these "+n+', the crow is having a nap. ',endNext:'The crow brings a new issue next Saturday.',
 pastThis:'This week · ',pastDraft:'Coming next (draft) · ',bsub:(a,b)=>a+' of '+b+' stories read this week',wallet:n=>pl(n,'feather','feathers')+' to spend',
 nextb:(n,r,v,m,f)=>'Next badge: '+n+'. '+r+(m>1?' ('+v+' of '+m+')':'')+' for +'+fe(f),bcount:n=>n+" of 8 collected, and they're yours forever",
 plusF:f=>'+'+fe(f),gotIt:'Got it!',vOfM:(v,m)=>v+' of '+m,notYet:'Not yet',gsub:n=>n+' of 10 countries so far, and each new country pops a flag on your map',mapAria:n=>'World map with '+n+' flags',
 quizClosedH:'The quiz opens on Saturday',quizClosedP:(d,n)=>"Read this week's stories first. On "+d+' the crow will ask '+n+' questions about them.',peek:'Sneak a peek now (test version)',
 quizIntro:(n,k)=>n+" questions about this week's stories! Get "+k+" right to pass, and there's no timer",right:'Right!',notQuite:k=>'Not quite! The answer is hiding in story '+k+'.',
 readStory:k=>'Read story '+k,storyReadAgain:k=>'✓ Story '+k+' read again',score:(a,n)=>a+' out of '+n+'!',passed:'You passed, and Quiz Crow is super proud of you!',quizPrize:n=>'Pass it and get '+n+' feathers',quizPrizeGot:n=>'+'+n+' feathers are in your wallet!',
 soClose:'So close! Read the stories the crow points to, then you can try those questions again',niceReading:'Nice reading! Now have another go at the tricky ones',playAgain:'Play again',
 readMoreFirst:n=>'Read '+n+' more '+pl(n,'story','stories')+' first',tryTricky:'Try the tricky ones again',newBadge:(x,f)=>'Ta-da, a new badge: '+x+'! +'+fe(f),
 image:'Image: ',officialPage:'Official page',photo:'Photo: ',storyOf:(i,n)=>'Story '+i+' of '+n,review:'Review',retold:n=>'Retold for kids by The Caw from <b>'+n+'</b>',
 stuck:'Stuck on a word? Tap the <span class="wh" style="pointer-events:none">dotted ones</span>',wordHelper:'WORD HELPER',whereFound:'WHERE WE FOUND THIS',seeOriginal:'See the original',vidH:'WATCH AND LISTEN',vidPlay:'Play the video',vidAgain:'Watch again',vidFrom:c=>'From '+c+' on YouTube.',opensOn:d=>'Opens on '+d+'.',
 grabGrownup:'Grab a grown-up for this part',askGrownup:'Ask a grown-up to help you',contains:'Contains: ',youNeed:'You need',letsCook:"Let's cook",servesF:s=>'Serves '+s,tellMe:'Tell me!',
 goldenRule:'The golden prank rule',howTo:'How to do it',whereFrom:'Where it comes from:',writtenBy:'Written for kids by <b>The Caw</b>',fromSrc:n=>'From '+n+' · ',seeOrig2:'see the original ↗',
 readingYellow:'Reading the yellow part…',scrollBack:'Scroll back to the yellow part',backQuiz:'Back to the quiz',gotItAsk:'Got it, ask me again!',iRead:'I read it!',next:'Next',allDone:'All done',scrollEnd:'Scroll to the end first',
 yellowQuiz:'The answer is hiding in the yellow part. Have a read!',yellowCheck:'Not quite! The answer is hiding in the yellow part',crowCheck:'CROW CHECK',
 ckhint:'Get it right the first time for 5 feathers. A wrong answer sends you back to the yellow part',foundIt:'Yes, you found it!',yes5:'Yes! +5 feathers',plus5:'+5 feathers',
 bonusT:'+50 feathers (test)',markedT:'This week marked as read (test)',lookingGood:n=>'Looking good! Your crow got: '+n,
 instIos:'In Safari, tap Share and then "Add to Home Screen", and The Caw will open like a real app',instAndroid:'In Chrome, tap the three dots and then "Install app" or "Add to Home screen"',
 enOnly:'',trial:'Trial issue',no:n=>'No. '+n
},
ru:{
 hello:'Кар-кар! Свежий выпуск уже здесь!',draft:'Тсс, это черновик: взрослый редактор его ещё не проверил',
 comingH:'Скоро в мире',comingSub:'Что интересного скоро будет в мире. Обведи в календаре!',quizH:'Субботняя викторина',moreIssues:'Другие выпуски',pastSub:n=>n+' '+pl(n,'выпуск','выпуска','выпусков')+' на полке. Листай, там старые',pastNow:'Читаешь',pfAll:'Все',pfGo:'Дочитать',pfNew:'Новые',pfNewTag:'НОВЫЙ',pastDone:'Прочитан!',
 note:'Каждую новость The Caw пересказывает специально для детей, а в конце даёт ссылку на оригинал. Все фото свободные, автор подписан под каждым снимком. <a href="privacy.html">Конфиденциальность</a>',
 read:'прочитано',done:'Готово',safe:'0+ для всех',bigger:'Крупнее текст',lang:'Язык',
 myCrow:'Моя ворона',feathersH:'Перья',how:'<li><b>+5</b>за каждую новость, если ответишь правильно</li><li><b>ещё больше</b>за каждый значок</li><li class="big"><b>+50</b>за каждую пройденную субботнюю викторину</li>',
 never:'Ворона ничего не отбирает: перья и значки остаются с тобой, даже если пропустишь неделю.',toShop:'Бегом в вороний магазин!',badgesH:'Значки',mapH:'Карта путешествий',
 instH:'Добавь The Caw на экран телефона',instBtn:'Установить The Caw',grown:'Для взрослых',toTop:'Наверх',toFeed:'Назад в ленту',
 lH:'Напиши в The Caw',lSub:'Есть идея для новости, ответ на викторину или просто привет? Напиши здесь, а взрослый отправит письмо за тебя.',lKind:'О чём письмо?',lIdea:'Идея для новости',lAnswer:'Мой ответ на викторину',lHi:'Просто привет',lCrow:'Мой рисунок вороны',lCrowHint:'Нарисуй свою ворону на бумаге! Взрослый сфотографирует рисунок и приложит его к письму. Только рисунок, без лиц. Каждую неделю мы выбираем один, и он становится Вороной недели во всём The Caw.',cowH:'Ворона недели',cowBy:(n,a)=>'Рисунок: '+n+(a?', '+a:''),cowSend:'Пришли свою ворону',cowHow:'Как это работает',cowNone:'На этой неделе рисунок ещё не выбран. Следующим может стать твой!',cH:'Конкурс «Ворона недели»',cSub:'Каждую неделю рисунок одного из читателей становится вороной The Caw.',cS1:'Нарисуй свою ворону на бумаге. Любые цвета, любая шапка, любое настроение!',cS2:'Попроси взрослого сфотографировать рисунок и прислать нам вместе с письмом.',cS3:'Каждую неделю мы выбираем один рисунок. Весь выпуск он стоит в шапке The Caw вместо нашей вороны, с подписью: твой ник и возраст.',cRulesH:'Правила',cR1:'Только рисунок, который ты нарисовал сам.',cR2:'Только сам рисунок: на фото не должно быть лиц, настоящих имён, школы и адреса.',cR3:'Рисунок присылает взрослый, и он в любой момент может попросить нас его убрать.',lName:'Твой ник в The Caw',lNick:'Другой',lNickHint:'Ник собран из безопасных слов, так что никто не узнает твоё настоящее имя. Если мы напечатаем твоё письмо или рисунок, то подпишем ником и возрастом.',lAge:'Возраст',lText:'Твоё письмо',lPh:'Дорогая ворона…',lSafe:'Не пиши фамилию, школу, адрес и номер телефона.',lAsk:'Попросить взрослого отправить',lEmpty:'Сначала напиши пару слов',
 gH:'Для взрослых',gQ:'Чтобы отправить письмо, ответьте: {0} × {1} = ?',gNote:'Откроется ваша почта с письмом на hello@thecaw.app, оно уйдёт с вашего адреса. Если мы его напечатаем, то покажем только имя и возраст.',gOk:'Открыть в почте',gNo:'Не сейчас',gWrong:'Не совсем, попробуйте ещё раз',lThanks:'Спасибо! Ворона ждёт не дождётся твоего письма',lEnd:'Написать вороне',
 grownP:'Прогресс в The Caw хранится только на этом устройстве. Ни аккаунтов, ни рекламы, ни чатов, и ничего не нужно покупать за деньги. Подробности в нашей <a href="privacy.html">политике конфиденциальности</a>.',
 testBtns:'Кнопки для тестирования',give50:'Дать 50 перьев',markRead:'Отметить неделю прочитанной',startOver:'Начать заново',
 shopH:'Вороний магазин',shopNote:'Перья зарабатываются чтением и значками. За деньги их не купишь',navToday:'Эта неделя',navCrow:'Моя ворона',navShop:'Магазин',navAbout:'О нас',navRadio:'Радио',
 yourCrow:'Твоя ворона',tapAny:'Нажми на любую вещь, и ворона её примерит',pickFun:'Выбери обновку',
 wearingNow:'Это сейчас на вороне',already:'Это уже твоё',wearingIt:'Уже надето',takeOff:'Снять',wearIt:'Надеть',
 costsHave:(p,b)=>'Цена: '+fe(p)+'. У тебя '+b,buyFor:p=>'Купить за '+fe(p),costsEarn:p=>'Цена: '+fe(p)+'. Почитай ещё пару новостей, и накопишь',needMore:n=>'Не хватает '+n+' '+pl(n,'пера','перьев','перьев'),
 wearing:'Надето',yours:'Твоё',noIssue:'Выпуска пока нет: ворона ещё летает за новостями',
 storiesN:n=>n+' '+pl(n,'новость','новости','новостей'),newsh:n=>n+' '+pl(n,'новость','новости','новостей')+' этой недели',
 hsub:(n,x)=>n+' '+pl(n,'новость','новости','новостей')+(x?' и ещё '+x+' '+pl(x,'весёлая страница','весёлые страницы','весёлых страниц'):'')+'. Ворона всё принесла, читай когда хочешь',
 min:'мин',readTag:'Прочитано',doneTag:'✓ Готово',funKick:'Весёлая страница!',inYear:y=>'В '+y+' году',serves:s=>/^\d+$/.test(s)?'на '+s+' '+pl(s,'порцию','порции','порций'):s,jokesN:n=>n+' '+pl(n,'загадка','загадки','загадок'),age:a=>'Возраст '+a,
 moreOn:n=>'Подробнее на '+n+' (англ.) ↗',quizPassed:'Викторина этой недели пройдена! Ещё разок?',quizOpenTxt:n=>n+' '+pl(n,'вопрос','вопроса','вопросов')+' по новостям недели. Таймера нет, не торопись',
 quizLocked:'Откроется в субботу. А пока читай новости, и всё получится!',endFull:'Ух ты, весь выпуск прочитан!',endNot:'На этой неделе всё!',
 endPFull:n=>'Все '+n+' '+pl(n,'новость','новости','новостей')+' прочитаны, дай пять! ',endPNot:n=>'Больше новостей нет, ворона пошла вздремнуть. ',endNext:'Новый выпуск прилетит в следующую субботу.',
 pastThis:'Эта неделя · ',pastDraft:'Скоро (черновик) · ',bsub:(a,b)=>'На этой неделе прочитано '+a+' из '+b,wallet:n=>pl(n,'перо','пера','перьев')+' в кошельке',
 nextb:(n,r,v,m,f)=>'Следующий значок: '+n+'. '+r+(m>1?' ('+v+' из '+m+')':'')+'. Награда: +'+fe(f),bcount:n=>'Собрано '+n+' из 8. Они твои навсегда',
 plusF:f=>'+'+fe(f),gotIt:'Есть!',vOfM:(v,m)=>v+' из '+m,notYet:'Ещё нет',gsub:n=>n+' из 10 стран. За каждую новую страну на карте появится флажок',mapAria:n=>'Карта мира, флажков: '+n,
 quizClosedH:'Викторина откроется в субботу',quizClosedP:(d,n)=>'Сначала прочитай новости недели. '+d+' ворона задаст по ним '+n+' '+pl(n,'вопрос','вопроса','вопросов')+'.',peek:'Заглянуть сейчас (тестовая версия)',
 quizIntro:(n,k)=>n+' '+pl(n,'вопрос','вопроса','вопросов')+' по новостям недели! Чтобы пройти, нужно ответить правильно на '+k+'. Таймера нет',right:'Верно!',notQuite:k=>'Мимо! Ответ спрятан в новости '+k+'.',
 readStory:k=>'Прочитать новость '+k,storyReadAgain:k=>'✓ Новость '+k+' перечитана',score:(a,n)=>a+' из '+n+'!',passed:'Викторина пройдена! Ворона тобой гордится!',quizPrize:n=>'Пройди и получи '+n+' перьев',quizPrizeGot:n=>'+'+n+' перьев уже в кошельке!',
 soClose:'Чуть-чуть не хватило! Перечитай новости, которые показывает ворона, и попробуй ещё раз',niceReading:'Здорово! Теперь ещё раз попробуй сложные вопросы',playAgain:'Сыграть ещё',
 readMoreFirst:n=>'Сначала перечитай ещё '+n+' '+pl(n,'новость','новости','новостей'),tryTricky:'Ещё раз сложные вопросы',newBadge:(x,f)=>'Ура, новый значок: '+x+'! +'+fe(f),
 image:'Изображение: ',officialPage:'Официальная страница',photo:'Фото: ',storyOf:(i,n)=>'Новость '+i+' из '+n,review:'Обзор',retold:n=>'Пересказ The Caw для детей. Источник: <b>'+n+'</b>',
 stuck:'Слово непонятно? Нажми на <span class="wh" style="pointer-events:none">слово с точками</span>',wordHelper:'СЛОВАРИК',whereFound:'ОТКУДА НОВОСТЬ',seeOriginal:'Открыть оригинал',vidH:'СМОТРИ И СЛУШАЙ',vidPlay:'Включить видео',vidAgain:'Посмотреть ещё раз',vidFrom:c=>'Видео с канала '+c+' на YouTube.',opensOn:d=>'Откроется сайт '+d+' (статья на английском).',
 grabGrownup:'Тут нужен взрослый',askGrownup:'Попроси взрослого помочь',contains:'Аллергены: ',youNeed:'Понадобится',letsCook:'Готовим!',servesF:s=>/^\d+$/.test(s)?s+' '+pl(s,'порция','порции','порций'):s,tellMe:'Скажи ответ!',
 goldenRule:'Золотое правило розыгрыша',howTo:'Как разыграть',whereFrom:'Откуда это:',writtenBy:'Написала команда <b>The Caw</b>',fromSrc:n=>'Источник: '+n+' · ',seeOrig2:'оригинал ↗',
 readingYellow:'Читаем жёлтый кусочек…',scrollBack:'Вернись к жёлтому кусочку',backQuiz:'Назад к викторине',gotItAsk:'Ясно, спроси ещё раз!',iRead:'Прочитано!',next:'Дальше',allDone:'Всё готово',scrollEnd:'Сначала долистай до конца',
 yellowQuiz:'Ответ спрятан в жёлтом кусочке. Почитай!',yellowCheck:'Мимо! Ответ спрятан в жёлтом кусочке',crowCheck:'ВОПРОС ОТ ВОРОНЫ',
 ckhint:'Ответишь правильно с первого раза, получишь 5 перьев. Ошибёшься, и ворона вернёт тебя к жёлтому кусочку',foundIt:'Да, нашлось!',yes5:'Верно! +5 перьев',plus5:'+5 перьев',
 bonusT:'+50 перьев (тест)',markedT:'Неделя отмечена прочитанной (тест)',lookingGood:n=>'Красота! Обновка для вороны: '+n,
 instIos:'В Safari нажми «Поделиться», а потом «На экран „Домой“», и The Caw будет открываться как настоящее приложение',instAndroid:'В Chrome нажми на три точки, а потом «Установить приложение» или «Добавить на главный экран»',
 enOnly:'Этот выпуск пока есть только на английском',trial:'Пробный выпуск',no:n=>'№ '+n
},
sr:{
 hello:'Gak-gak, novi broj je upravo sleteo!',draft:'Psst, ovo je nacrt i odrasli urednik ga još nije pregledao',
 comingH:'Uskoro u svetu',comingSub:'Zanimljive stvari koje se uskoro dešavaju širom sveta, pa ih zapiši u kalendar',quizH:'Subotnji kviz',moreIssues:'Još brojeva',pastSub:n=>n+' '+pl(n,'broj','broja','brojeva')+' na polici. Prevuci za starije',pastNow:'Čitaš',pfAll:'Svi',pfGo:'Dočitaj',pfNew:'Novi',pfNewTag:'NOVO',pastDone:'Pročitan!',
 note:'The Caw prepričava svaku vest za decu i vodi te do mesta gde je vest objavljena. Fotografije su slobodne za korišćenje, a ko ih je snimio piše ispod svake. <a href="privacy.html">Privatnost</a>',
 read:'pročitano',done:'Gotovo',safe:'Bezbedno 0+',bigger:'Veća slova',lang:'Jezik',
 myCrow:'Moja vrana',feathersH:'Perje',how:'<li><b>+5</b>za svaku pročitanu priču i tačan odgovor</li><li><b>i još</b>za svaku značku</li><li class="big"><b>+50</b>za svaki položen subotnji kviz</li>',
 never:'Vrana nikad ne oduzima pera ni značke, čak ni ako preskočiš nedelju.',toShop:'Pravo u prodavnicu za vranu!',badgesH:'Značke',mapH:'Mapa svetskog putnika',
 instH:'Stavi The Caw na početni ekran',instBtn:'Instaliraj The Caw',grown:'Za odrasle',toTop:'Na vrh',toFeed:'Nazad na vesti',
 lH:'Piši The Caw-u',lSub:'Imaš ideju za vest, odgovor na kviz ili samo želiš da se javiš? Napiši ovde, a odrasla osoba će poslati pismo umesto tebe.',lKind:'O čemu pišeš?',lIdea:'Ideja za vest',lAnswer:'Moj odgovor na kviz',lHi:'Samo se javljam',lCrow:'Moj crtež vrane',lCrowHint:'Nacrtaj svoju vranu na papiru! Odrasla osoba će fotografisati crtež i priložiti ga uz pismo. Samo crtež, bez lica. Svake nedelje biramo jedan i on postaje Vrana nedelje u celom The Caw-u.',cowH:'Vrana nedelje',cowBy:(n,a)=>'Crtež: '+n+(a?', '+a:''),cowSend:'Pošalji nam svoju vranu',cowHow:'Kako to funkcioniše',cowNone:'Ove nedelje crtež još nije izabran. Sledeći može biti tvoj!',cH:'Takmičenje „Vrana nedelje“',cSub:'Svake nedelje crtež jednog čitaoca postaje vrana The Caw-a.',cS1:'Nacrtaj svoju vranu na papiru. Bilo koje boje, bilo koji šešir, bilo koje raspoloženje!',cS2:'Zamoli odraslu osobu da fotografiše crtež i pošalje nam ga uz pismo.',cS3:'Svake nedelje biramo jedan crtež. Tokom celog broja stoji u zaglavlju The Caw-a umesto naše vrane, potpisan tvojim nadimkom i godinama.',cRulesH:'Pravila',cR1:'Samo crtež koji si sam nacrtao.',cR2:'Samo crtež: na fotografiji ne sme biti lica, pravih imena, škole ni adrese.',cR3:'Crtež šalje odrasla osoba, i ona u svakom trenutku može da nas zamoli da ga uklonimo.',lName:'Tvoj nadimak u The Caw-u',lNick:'Drugi',lNickHint:'Nadimak je sastavljen od bezbednih reči, pa niko neće saznati tvoje pravo ime. Ako objavimo tvoje pismo ili crtež, potpisaćemo ga nadimkom i godinama.',lAge:'Godine',lText:'Tvoje pismo',lPh:'Draga vrano…',lSafe:'Nemoj da pišeš prezime, školu, adresu ni broj telefona.',lAsk:'Zamoli odraslu osobu da pošalje',lEmpty:'Prvo napiši par reči',
 gH:'Za odrasle',gQ:'Da biste poslali pismo, odgovorite: {0} × {1} = ?',gNote:'Otvoriće se vaša pošta sa pismom za hello@thecaw.app, poslatim sa vaše adrese. Ako ga objavimo, prikazaćemo samo ime i godine.',gOk:'Otvori u mojoj pošti',gNo:'Ne sada',gWrong:'Nije tačno, pokušajte ponovo',lThanks:'Hvala! Vrana jedva čeka da pročita tvoje pismo',lEnd:'Piši vrani',
 grownP:'The Caw čuva napredak samo na ovom uređaju. Nema naloga, reklama ni ćaskanja, i ništa se ne plaća pravim novcem. Sve detalje pročitajte u našoj <a href="privacy.html">politici privatnosti</a>.',
 testBtns:'Test dugmad za ovu ranu verziju',give50:'Daj 50 pera',markRead:'Označi ovu nedelju kao pročitanu',startOver:'Počni iz početka',
 shopH:'Prodavnica za vranu',shopNote:'Pera se dobijaju čitanjem i značkama, nikad za pravi novac',navToday:'Ove nedelje',navCrow:'Moja vrana',navShop:'Prodavnica',navAbout:'O nama',navRadio:'Radio',
 yourCrow:'Tvoja vrana',tapAny:'Dodirni bilo šta ispod i vrana će to probati',pickFun:'Izaberi nešto zabavno',
 wearingNow:'Tvoja vrana ovo baš sada nosi',already:'Ovo je već tvoje',wearingIt:'Već nosi',takeOff:'Skini',wearIt:'Obuci',
 costsHave:(p,b)=>'Košta '+fe(p)+', a ti imaš '+b,buyFor:p=>'Kupi za '+fe(p),costsEarn:p=>'Košta '+fe(p)+', pa pročitaj još koju priču da ih zaradiš',needMore:n=>'Treba još '+fe(n),
 wearing:'Nosi',yours:'Tvoje',noIssue:'Još nema broja jer vrana i dalje skuplja vesti',
 storiesN:n=>n+' '+pl(n,'vest','vesti','vesti'),newsh:n=>n+' '+pl(n,'vest','vesti','vesti')+' ove nedelje',
 hsub:(n,x)=>n+' '+pl(n,'vest','vesti','vesti')+(x?' i još '+x+' '+pl(x,'zabavna strana','zabavne strane','zabavnih strana'):'')+', sveže od vrane i spremne kad god poželiš',
 min:'min',readTag:'Pročitano',doneTag:'✓ Gotovo',funKick:'Zabavna strana!',inYear:y=>y+'. godine',serves:s=>/^\d+$/.test(s)?'za '+s+' '+pl(s,'osobu','osobe','osoba'):s,jokesN:n=>n+' '+pl(n,'zagonetka','zagonetke','zagonetki'),age:a=>'Uzrast '+a,
 moreOn:n=>'Više na '+n+' (na engleskom) ↗',quizPassed:'Kviz ove nedelje je savladan! Još jednom?',quizOpenTxt:n=>n+' '+pl(n,'pitanje','pitanja','pitanja')+' o vestima ove nedelje, bez štoperice',
 quizLocked:'Otvara se u subotu, pa prvo pročitaj vesti i sve će ići kao podmazano!',endFull:'Ura, ceo broj je pročitan!',endNot:'To je sve za ovu nedelju, drugari!',
 endPFull:n=>'Pročitano je svih '+n+', daj pet! ',endPNot:n=>'Posle ovih '+n+' nema više ništa, vrana je legla da odspava. ',endNext:'Novi broj vrana donosi sledeće subote.',
 pastThis:'Ove nedelje · ',pastDraft:'Sledeći (nacrt) · ',bsub:(a,b)=>'Ove nedelje pročitano '+a+' od '+b,wallet:n=>pl(n,'pero','pera','pera')+' za trošenje',
 nextb:(n,r,v,m,f)=>'Sledeća značka: '+n+'. '+r+(m>1?' ('+v+' od '+m+')':'')+', donosi +'+fe(f),bcount:n=>'Skupljeno '+n+' od 8, i zauvek su tvoje',
 plusF:f=>'+'+fe(f),gotIt:'Osvojeno!',vOfM:(v,m)=>v+' od '+m,notYet:'Još ne',gsub:n=>n+' od 10 zemalja za sada, a svaka nova zemlja dobija zastavicu na mapi',mapAria:n=>'Mapa sveta, zastavica: '+n,
 quizClosedH:'Kviz se otvara u subotu',quizClosedP:(d,n)=>'Prvo pročitaj vesti ove nedelje. '+d+' vrana će ti postaviti '+n+' '+pl(n,'pitanje','pitanja','pitanja')+' o njima.',peek:'Zaviri sada (test verzija)',
 quizIntro:(n,k)=>n+' '+pl(n,'pitanje','pitanja','pitanja')+' o vestima ove nedelje! Tačno odgovori na '+k+' da prođeš, bez štoperice',right:'Tačno!',notQuite:k=>'Ne baš! Odgovor se krije u vesti '+k+'.',
 readStory:k=>'Pročitaj vest '+k,storyReadAgain:k=>'✓ Vest '+k+' ponovo pročitana',score:(a,n)=>a+' od '+n+'!',passed:'Kviz je položen i Kviz vrana je super ponosna na tebe!',quizPrize:n=>'Položi ga i dobij '+n+' pera',quizPrizeGot:n=>'+'+n+' pera je u tvom novčaniku!',
 soClose:'Skoro! Pročitaj vesti koje vrana pokazuje, pa onda ponovo probaj ta pitanja',niceReading:'Lepo čitaš! Sad još jednom probaj ona škakljiva',playAgain:'Igraj ponovo',
 readMoreFirst:n=>'Prvo pročitaj još '+n+' '+pl(n,'vest','vesti','vesti'),tryTricky:'Ponovo škakljiva pitanja',newBadge:(x,f)=>'Ta-da, nova značka: '+x+'! +'+fe(f),
 image:'Slika: ',officialPage:'Zvanična stranica',photo:'Foto: ',storyOf:(i,n)=>'Vest '+i+' od '+n,review:'Prikaz',retold:n=>'Za decu prepričao The Caw, prema: <b>'+n+'</b>',
 stuck:'Nepoznata reč? Dodirni one <span class="wh" style="pointer-events:none">podvučene tačkicama</span>',wordHelper:'POMOĆ ZA REČI',whereFound:'GDE SMO OVO NAŠLI',seeOriginal:'Pogledaj original',vidH:'GLEDAJ I SLUŠAJ',vidPlay:'Pusti video',vidAgain:'Pogledaj ponovo',vidFrom:c=>'Sa kanala '+c+' na YouTube-u.',opensOn:d=>'Otvara se '+d+', članak je na engleskom.',
 grabGrownup:'Za ovaj deo pozovi odraslog',askGrownup:'Zamoli odraslog da ti pomogne',contains:'Sadrži: ',youNeed:'Treba ti',letsCook:'Kuvamo!',servesF:s=>/^\d+$/.test(s)?'Za '+s+' '+pl(s,'osobu','osobe','osoba'):s,tellMe:'Reci mi!',
 goldenRule:'Zlatno pravilo šale',howTo:'Kako se izvodi',whereFrom:'Odakle je ovo:',writtenBy:'Za decu napisao <b>The Caw</b>',fromSrc:n=>'Izvor: '+n+' · ',seeOrig2:'original ↗',
 readingYellow:'Čitamo žuti deo…',scrollBack:'Vrati se na žuti deo',backQuiz:'Nazad na kviz',gotItAsk:'Jasno, pitaj me ponovo!',iRead:'Pročitano!',next:'Dalje',allDone:'Gotovo',scrollEnd:'Prvo skroluj do kraja',
 yellowQuiz:'Odgovor se krije u žutom delu. Pročitaj ga!',yellowCheck:'Ne baš! Odgovor se krije u žutom delu',crowCheck:'VRANINA PROVERA',
 ckhint:'Tačan odgovor iz prve donosi 5 pera. Pogrešan te vraća na žuti deo',foundIt:'Da, pronađeno!',yes5:'Da! +5 pera',plus5:'+5 pera',
 bonusT:'+50 pera (test)',markedT:'Nedelja označena kao pročitana (test)',lookingGood:n=>'Super izgleda! Vrana je dobila: '+n,
 instIos:'U Safariju dodirni „Deli“, pa „Dodaj na početni ekran“, i The Caw će se otvarati kao prava aplikacija',instAndroid:'U Chromu dodirni tri tačkice, pa „Instaliraj aplikaciju“ ili „Dodaj na početni ekran“',
 enOnly:'Ovaj broj je za sada samo na engleskom',trial:'Probni broj',no:n=>'Br. '+n
}};

/* topic chips, kicker lines, Coming up kinds */
const LBL={
ru:{animals:'ЖИВОТНЫЕ',nature:'ПРИРОДА',technology:'ТЕХНИКА',space:'КОСМОС',dinosaurs:'ДИНОЗАВРЫ И ДРЕВНОСТИ',sports:'СПОРТ',kid_heroes:'ДЕТИ-ГЕРОИ',arts:'ИСКУССТВО И МУЗЫКА',food:'ЕДА',ocean:'ОКЕАН',records:'РЕКОРДЫ И КУРЬЁЗЫ',invention:'ИЗОБРЕТЕНИЯ',good_news:'ДОБРЫЕ НОВОСТИ',birthday:'ДЕНЬ РОЖДЕНИЯ',game:'ИГРА',movie:'КИНО',album:'МУЗЫКА',book:'КНИГА',app:'ПРИЛОЖЕНИЕ',recipe:'РЕЦЕПТ',joke:'ЗАГАДКИ',story:'СКАЗКА',prank:'РОЗЫГРЫШИ',on_this_day:'В ЭТОТ ДЕНЬ',other:'НОВОСТИ'},
sr:{animals:'ŽIVOTINJE',nature:'PRIRODA',technology:'TEHNIKA',space:'SVEMIR',dinosaurs:'DINOSAURUSI I DREVNI SVET',sports:'SPORT',kid_heroes:'DECA HEROJI',arts:'UMETNOST I MUZIKA',food:'HRANA',ocean:'OKEAN',records:'REKORDI I KURIOZITETI',invention:'IZUMI',good_news:'LEPE VESTI',birthday:'ROĐENDAN',game:'IGRA',movie:'FILM',album:'MUZIKA',book:'KNJIGA',app:'APLIKACIJA',recipe:'RECEPT',joke:'ZAGONETKE',story:'BAJKA',prank:'ŠALE',on_this_day:'NA DANAŠNJI DAN',other:'VESTI'}};
const KICK={
en:{game:'Game pick!',movie:'Movie pick!',album:'Music pick!',book:'Book pick!',app:'App pick!'},
ru:{game:'Игра недели!',movie:'Фильм недели!',album:'Музыка недели!',book:'Книга недели!',app:'Приложение недели!',recipe:'Готовим с The Caw!',joke:'Минутка смеха!',story:'Время сказки!',prank:'Лучшие розыгрыши мира',on_this_day:'В этот день!'},
sr:{game:'Igra nedelje!',movie:'Film nedelje!',album:'Muzika nedelje!',book:'Knjiga nedelje!',app:'Aplikacija nedelje!',recipe:'Kuvaj sa The Caw!',joke:'Pauza za smeh!',story:'Vreme za priču!',prank:'Najbolje šale sveta',on_this_day:'Na današnji dan!'}};
const CKL={ru:{space:'КОСМОС',nature:'ПРИРОДА',sports:'СПОРТ',culture:'КУЛЬТУРА',holiday:'ПРАЗДНИК',science:'НАУКА',other:'СОБЫТИЕ'},
sr:{space:'SVEMIR',nature:'PRIRODA',sports:'SPORT',culture:'KULTURA',holiday:'PRAZNIK',science:'NAUKA',other:'DOGAĐAJ'}};

const ITEMS={
ru:{photographer:'Фоторепортёр',bg_paris:'Париж',bg_egypt:'Пирамиды Египта',bg_china:'Великая Китайская стена',bg_nyc:'Нью-Йорк',bg_london:'Лондон',bg_japan:'Гора Фудзи',bg_rome:'Рим',bg_sydney:'Сидней',bg_ararat:'Гора Арарат',f_happy:'Счастливая',f_wink:'Подмигивает',f_wow:'Ого!',f_love:'Влюблённые глаза',f_star:'Глаза-звёзды',f_sly:'Хитрый взгляд',f_angry:'Сердитая',f_think:'Задумчивая',f_doubt:'Скептическая',detective:'Сыщик',professor:'Лохматый профессор',painter:'Художник-сюрреалист',rocker:'Легенда рока',pirate:'Капитан пиратов',poet:'Мрачный поэт',ruby:'Рубиновый',ocean:'Морская волна',sky:'Небесно-голубой',mint:'Мятный',rose:'Розовый',slate:'Грозовой серый',golden:'Золотая ворона',bg_sky:'Солнечное небо',bg_snow:'Снежный вечер',bg_sunset:'Закат',bg_sea:'Морское дно',bg_library:'Уютная библиотека',bg_night:'Звёздная ночь',bg_aurora:'Северное сияние',bg_space:'Открытый космос',quill:'Гусиное перо',classic:'Классический чёрный',beanie:'Тёплая шапочка',cap:'Бейсболка',party:'Праздничный колпак',santa:'Красный колпак Санты',nightcap:'Ночной колпак со звёздами',tophat:'Цилиндр',grad:'Шапочка выпускника',wizard:'Шляпа волшебника',crown:'Золотая корона',g_round:'Круглые очки',g_square:'Очки отличника',g_heart:'Очки-сердечки',g_star:'Очки-звёздочки',g_aviator:'Очки лётчика',g_3d:'Очки для 3D-кино',oak:'Большой дуб',pine:'Высокая сосна',birch:'Берёза',maple:'Осенний клён',apple:'Яблоня',cherry:'Цветущая вишня',palm:'Пальма',snowfir:'Заснеженная ёлка',bowtie:'Галстук-бабочка',scarf:'Полосатый шарф',medal:'Золотая медаль',balloon:'Красный шарик',magnifier:'Лупа',brush:'Кисточка',telescope:'Телескоп',midnight:'Полночный синий',forest:'Лесной зелёный',cocoa:'Шоколадный',plum:'Сливовый',snow:'Белая ворона'},
sr:{photographer:'Foto-reporter',bg_paris:'Pariz',bg_egypt:'Egipatske piramide',bg_china:'Kineski zid',bg_nyc:'Njujork',bg_london:'London',bg_japan:'Planina Fuđi',bg_rome:'Rim',bg_sydney:'Sidnej',bg_ararat:'Planina Ararat',f_happy:'Srećna',f_wink:'Namiguje',f_wow:'Opa!',f_love:'Zaljubljene oči',f_star:'Oči-zvezde',f_sly:'Lukav pogled',f_angry:'Ljutita',f_think:'Zamišljena',f_doubt:'Skeptična',detective:'Detektiv',professor:'Čupavi profesor',painter:'Slikar nadrealista',rocker:'Rok legenda',pirate:'Gusarski kapetan',poet:'Tmurni pesnik',ruby:'Rubin crvena',ocean:'Tirkizna',sky:'Nebesko plava',mint:'Nana zelena',rose:'Roze',slate:'Olujno siva',golden:'Zlatna vrana',bg_sky:'Sunčano nebo',bg_snow:'Snežno veče',bg_sunset:'Zalazak sunca',bg_sea:'Pod morem',bg_library:'Ugodna biblioteka',bg_night:'Zvezdana noć',bg_aurora:'Polarna svetlost',bg_space:'Svemir',quill:'Guščije pero',classic:'Klasična crna',beanie:'Topla kapica',cap:'Kačket',party:'Kapa za žurku',santa:'Crvena Deda Mrazova kapa',nightcap:'Noćna kapa sa zvezdicama',tophat:'Cilindar',grad:'Maturantska kapa',wizard:'Čarobnjački šešir',crown:'Zlatna kruna',g_round:'Okrugle naočare',g_square:'Velike pametne naočare',g_heart:'Naočare srca',g_star:'Naočare zvezdice',g_aviator:'Kul pilotske naočare',g_3d:'Naočare za 3D bioskop',oak:'Veliki hrast',pine:'Visoki bor',birch:'Breza',maple:'Jesenji javor',apple:'Jabuka',cherry:'Rascvetala trešnja',palm:'Palma',snowfir:'Snežna jela',bowtie:'Leptir-mašna',scarf:'Prugasti šal',medal:'Zlatna medalja',balloon:'Crveni balon',magnifier:'Lupa',brush:'Četkica',telescope:'Teleskop',midnight:'Ponoćno plava',forest:'Šumsko zelena',cocoa:'Kakao braon',plum:'Ljubičasta šljiva',snow:'Bela vrana'}};
const SLOTS={ru:{bg:'Фоны',hat:'Шляпы',face:'Лица',eyes:'Очки',tree:'Деревья',neck:'На шею',costume:'Костюмы',color:'Цвета'},sr:{bg:'Pozadine',hat:'Kape',face:'Lica',eyes:'Naočare',tree:'Drveće',neck:'Oko vrata',costume:'Kostimi',color:'Boje'}};
const BADGES={
ru:{first:['Первое «Кар!»','Прочитай свою первую новость'],nest:['Полное гнездо','Прочитай все новости одного выпуска'],bookworm:['Книжная ворона','Прочитай 10 выпусков от корки до корки'],raven:['Мудрый старый ворон','Прочитай 25 выпусков целиком. Вот это мудрость!'],explorer:['Исследователь','Почитай новости на 8 разных тем'],globe:['Путешественник','Почитай новости из 10 разных стран'],hunter:['Охотник за историями','Прочитай 25 новостей, обзоров или весёлых страниц'],quiz:['Ворона-знаток','Пройди субботнюю викторину']},
sr:{first:['Prvi „Gak!“','Pročitaj svoju prvu priču'],nest:['Puno gnezdo','Pročitaj sve vesti iz jednog broja'],bookworm:['Vrana knjigoljubac','Pročitaj 10 celih brojeva, od korica do korica!'],raven:['Mudri stari gavran','Pročitaj 25 celih brojeva i postani pravi mudrac'],explorer:['Istraživač','Pročitaj priče o 8 različitih tema'],globe:['Svetski putnik','Pročitaj priče iz 10 zemalja sveta'],hunter:['Lovac na priče','Ulovi 25 priča, prikaza ili zabavnih strana'],quiz:['Kviz vrana','Položi subotnji kviz']}};
const COUNTRY={
ru:{USA:'США','United States':'США','United Kingdom':'Великобритания',Canada:'Канада',Mexico:'Мексика',Brazil:'Бразилия',Bolivia:'Боливия',Peru:'Перу',Argentina:'Аргентина',Chile:'Чили',Colombia:'Колумбия',Ecuador:'Эквадор','Costa Rica':'Коста-Рика',Cuba:'Куба',Greenland:'Гренландия',Iceland:'Исландия',Ireland:'Ирландия',Scotland:'Шотландия',Wales:'Уэльс',England:'Англия',France:'Франция',Germany:'Германия',Italy:'Италия',Spain:'Испания',Portugal:'Португалия',Netherlands:'Нидерланды',Belgium:'Бельгия',Switzerland:'Швейцария',Austria:'Австрия',Denmark:'Дания',Norway:'Норвегия',Sweden:'Швеция',Finland:'Финляндия',Poland:'Польша',Greece:'Греция',Croatia:'Хорватия',Serbia:'Сербия',Ukraine:'Украина',Turkey:'Турция',Egypt:'Египет',Morocco:'Марокко',Ethiopia:'Эфиопия',Kenya:'Кения',Tanzania:'Танзания',Uganda:'Уганда',Rwanda:'Руанда',Nigeria:'Нигерия',Ghana:'Гана','South Africa':'ЮАР',Madagascar:'Мадагаскар',Israel:'Израиль',Jordan:'Иордания','Saudi Arabia':'Саудовская Аравия','United Arab Emirates':'ОАЭ',India:'Индия',Pakistan:'Пакистан',Nepal:'Непал',Bangladesh:'Бангладеш',China:'Китай',Mongolia:'Монголия',Japan:'Япония','South Korea':'Южная Корея',Vietnam:'Вьетнам',Thailand:'Таиланд',Philippines:'Филиппины',Indonesia:'Индонезия',Singapore:'Сингапур',Australia:'Австралия','New Zealand':'Новая Зеландия',Antarctica:'Антарктида',Space:'Космос',Europe:'Европа','Europe (ESA)':'Европа (ЕКА)','French Guiana':'Французская Гвиана',Worldwide:'Весь мир','Serbia, Egypt and more':'Сербия, Египет и другие','Sweden and Norway':'Швеция и Норвегия'},
sr:{USA:'SAD','United States':'SAD','United Kingdom':'Velika Britanija',Canada:'Kanada',Mexico:'Meksiko',Brazil:'Brazil',Bolivia:'Bolivija',Peru:'Peru',Argentina:'Argentina',Chile:'Čile',Colombia:'Kolumbija',Ecuador:'Ekvador','Costa Rica':'Kostarika',Cuba:'Kuba',Greenland:'Grenland',Iceland:'Island',Ireland:'Irska',Scotland:'Škotska',Wales:'Vels',England:'Engleska',France:'Francuska',Germany:'Nemačka',Italy:'Italija',Spain:'Španija',Portugal:'Portugal',Netherlands:'Holandija',Belgium:'Belgija',Switzerland:'Švajcarska',Austria:'Austrija',Denmark:'Danska',Norway:'Norveška',Sweden:'Švedska',Finland:'Finska',Poland:'Poljska',Greece:'Grčka',Croatia:'Hrvatska',Serbia:'Srbija',Ukraine:'Ukrajina',Turkey:'Turska',Egypt:'Egipat',Morocco:'Maroko',Ethiopia:'Etiopija',Kenya:'Kenija',Tanzania:'Tanzanija',Uganda:'Uganda',Rwanda:'Ruanda',Nigeria:'Nigerija',Ghana:'Gana','South Africa':'Južna Afrika',Madagascar:'Madagaskar',Israel:'Izrael',Jordan:'Jordan','Saudi Arabia':'Saudijska Arabija','United Arab Emirates':'UAE',India:'Indija',Pakistan:'Pakistan',Nepal:'Nepal',Bangladesh:'Bangladeš',China:'Kina',Mongolia:'Mongolija',Japan:'Japan','South Korea':'Južna Koreja',Vietnam:'Vijetnam',Thailand:'Tajland',Philippines:'Filipini',Indonesia:'Indonezija',Singapore:'Singapur',Australia:'Australija','New Zealand':'Novi Zeland',Antarctica:'Antarktik',Space:'Svemir',Europe:'Evropa','Europe (ESA)':'Evropa (ESA)','French Guiana':'Francuska Gvajana',Worldwide:'Ceo svet','Serbia, Egypt and more':'Srbija, Egipat i drugi','Sweden and Norway':'Švedska i Norveška'}};

const MON={en:['January','February','March','April','May','June','July','August','September','October','November','December'],
 ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
 sr:['januara','februara','marta','aprila','maja','juna','jula','avgusta','septembra','oktobra','novembra','decembra']};
const MON3={en:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],ru:['ЯНВ','ФЕВ','МАР','АПР','МАЙ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'],sr:['JAN','FEB','MAR','APR','MAJ','JUN','JUL','AVG','SEP','OKT','NOV','DEC']};
const ordn=n=>n+((n%100>=11&&n%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
function fmtDate(d){const x=new Date(d+'T12:00:00');if(isNaN(x))return d;const m=x.getMonth(),day=x.getDate(),y=x.getFullYear();
  return LANG==='ru'?day+' '+MON.ru[m]+' '+y:LANG==='sr'?day+'. '+MON.sr[m]+' '+y+'.':MON.en[m]+' '+ordn(day)+', '+y}

function t(k,...a){let s=(S[LANG]&&S[LANG][k]!==undefined)?S[LANG][k]:S.en[k];if(typeof s==='function')s=s(...a);return s==null?k:s}

/* apply a translation map {"stories.0.body.2": "...", "fun.2": {...}} to a raw issue (same logic as pipeline/i18n.py) */
function applyIssue(raw){
  const tr=raw.i18n&&raw.i18n[LANG];
  const out=Object.assign({},raw);delete out.i18n;
  out.lang=LANG==='en'||tr?LANG:'en';
  if(!tr)return out;
  const d=JSON.parse(JSON.stringify(out));
  Object.keys(tr).filter(p=>p[0]!=='_').sort((a,b)=>a.split('.').length-b.split('.').length).forEach(p=>{
    const ks=p.split('.');let n=d;
    for(let i=0;i<ks.length-1;i++){const k=Array.isArray(n)?+ks[i]:ks[i];if(n[k]==null)n[k]={};n=n[k]}
    const last=ks[ks.length-1];n[Array.isArray(n)?+last:last]=tr[p]});
  return d;
}
/* word helper matching: English keeps its suffixes; Russian and Serbian change word endings a lot,
   so a long word matches by its stem (all but the last 2 letters) plus any ending */
function wordRe(word,escRe){
  if(LANG==='en')return new RegExp('(^|[^A-Za-z])('+escRe(word)+'(?:s|es|ed|d|ing)?)(?![A-Za-z])','i');
  const w=String(word),st=w.length>5?w.slice(0,-2):w;
  return new RegExp('(^|[^\\p{L}])('+escRe(st)+'\\p{L}{0,'+(w.length>5?5:2)+'})(?!\\p{L})','iu');
}

/* About The Caw (2026-12-03): [title, text] blocks; {mail} and {privacy} become links */
const ABOUT={
en:{h:'About The Caw',sub:'A weekly newspaper for curious kids',blocks:[
 ['What is The Caw?','The Caw is a weekly newspaper for kids aged 7 to 12 who read on their own. Every issue has 15 cards: 8 real news stories from around the world and 7 fun ones, like a review, a recipe, a joke or a famous prank. There is an end to every issue, so there is no endless scrolling.'],
 ['Why we made it','We make The Caw on our own, with no ads and no big company behind it. We want kids to know where to find news they can trust and to always have something good to share at dinner, at school or with a friend. We also want reading to feel like a treat. Here you can laugh, find answers to big questions and discover what people before us found, built and dreamed up.'],
 ['Where the news comes from','We only take stories from trusted news sites that are safe for all ages. We retell each story in simple words and always link to where it came from. Photos are free to use, and every photo says who took it. Tricky words get a little hint right in the text.'],
 ['Feathers and badges','Read a story and pass the Crow check to earn feathers. Pass the Saturday quiz and you get 50 more. Badges come for reading. Spend feathers in the Shop on hats, faces, costumes and backgrounds for your crow. Feathers can never be bought with real money.'],
 ['Letters and Crow of the week','Kids can write to The Caw and sign with a fun nickname instead of their name. A grown-up sends the letter from their own email. Draw a crow on paper, and a grown-up can send us a photo of it. Each week we pick one drawing to be the Crow of the week.'],
 ['Safe and private','No accounts, no ads, no chats. Progress is saved only on this device. The Caw speaks English, Russian and Serbian.'],
 ['For grown-ups','Questions or ideas? Write to us at {mail}. Read how we handle data in our {privacy}.']],privacy:'privacy policy',whoH:'Who makes The Caw',whoP:'The Caw was created by Narek Arutyunyants, a musician. His parents made newspapers for kids that traveled by mail to young readers all over the former Soviet Union in the 1990s and 2000s. Narek decided to carry on the family business, except now the paper lands right on your screen instead of in a mailbox.',supH:'Support The Caw',supP:'The Caw has no ads and nothing in it costs money. If you love it, call a grown-up: they can help the newsroom keep going.',supBtn:'Call a grown-up',colH:'Work with us',colP:'Writers, artists, schools, museums and kids’ brands: if you would like to make something together, write to us at hello@thecaw.app.',colBtn:'Write to us',aQ:'Grown-ups only: {0} × {1} = ?',aOk:'Continue',aNo:'Not now',donSoon:'Our donation page is almost ready. For now, write to hello@thecaw.app and we will tell you how to help.'},
ru:{h:'О газете The Caw',sub:'Еженедельная газета для любопытных детей',blocks:[
 ['Что такое The Caw?','The Caw — еженедельная газета для детей 7–12 лет, которые читают сами. В каждом выпуске 15 карточек: 8 настоящих новостей со всего мира и 7 весёлых — обзор, рецепт, анекдот или знаменитый розыгрыш. У выпуска есть конец, бесконечной ленты нет.'],
 ['Зачем мы это делаем','The Caw мы делаем сами, без рекламы и без большой компании за спиной. Нам хочется, чтобы дети знали, где искать честные новости, и всегда могли рассказать что-нибудь интересное за ужином, в школе или другу. А ещё чтобы читать было в радость. Здесь можно посмеяться, найти ответ на важный вопрос и узнать, что люди открыли, построили и придумали до нас.'],
 ['Откуда новости','Мы берём истории только с проверенных новостных сайтов, подходящих для любого возраста. Каждую историю пересказываем простыми словами и всегда даём ссылку на источник. Фотографии свободные, у каждой подписан автор. Трудные слова объясняются прямо в тексте.'],
 ['Перья и значки','Прочитай новость и ответь на «Вопрос от вороны» — получишь перья. За субботнюю викторину ещё 50 перьев. За чтение дают значки. Перья тратятся в магазине на шапки, лица, костюмы и фоны для вороны. За настоящие деньги перья не купишь.'],
 ['Письма и «Ворона недели»','Дети могут написать в редакцию и подписаться весёлым ником вместо имени. Письмо отправляет взрослый со своей почты. Нарисуй ворону на бумаге, а взрослый пришлёт нам фото. Каждую неделю мы выбираем один рисунок — это «Ворона недели».'],
 ['Безопасно и без слежки','Никаких аккаунтов, рекламы и чатов. Прогресс хранится только на этом устройстве. The Caw выходит на английском, русском и сербском.'],
 ['Для взрослых','Вопросы и идеи присылайте на {mail}. Как мы обращаемся с данными, написано в {privacy}.']],privacy:'политике конфиденциальности',whoH:'Кто делает The Caw',whoP:'The Caw придумал Нарек Арутюнянц, музыкант. Его родители делали детские газеты, которые в 90-е и 2000-е приходили по почте юным читателям по всему постсоветскому пространству. Нарек решил продолжить семейное дело, только теперь газета приходит не в почтовый ящик, а прямо на экран.',supH:'Поддержать The Caw',supP:'В The Caw нет рекламы, и всё в нём бесплатно. Если газета тебе нравится, позови взрослого: он может поддержать редакцию.',supBtn:'Позвать взрослого',colH:'Сотрудничество',colP:'Авторы, художники, школы, музеи и детские бренды: если хотите сделать что-то вместе, пишите нам на hello@thecaw.app.',colBtn:'Написать нам',aQ:'Только для взрослых: {0} × {1} = ?',aOk:'Дальше',aNo:'Не сейчас',donSoon:'Страница пожертвований почти готова. Пока напишите на hello@thecaw.app, и мы расскажем, как помочь.'},
sr:{h:'O novinama The Caw',sub:'Nedeljne novine za radoznalu decu',blocks:[
 ['Šta je The Caw?','The Caw su nedeljne novine za decu od 7 do 12 godina koja čitaju sama. Svaki broj ima 15 kartica: 8 pravih vesti iz celog sveta i 7 zabavnih, kao što su prikaz, recept, vic ili čuvena šala. Svaki broj ima kraj, nema beskrajnog listanja.'],
 ['Zašto ovo radimo','The Caw pravimo sami, bez reklama i bez velike kompanije iza nas. Želimo da deca znaju gde da nađu vesti kojima mogu da veruju i da uvek imaju nešto zanimljivo da ispričaju za večerom, u školi ili drugu. Želimo i da čitanje bude pravo zadovoljstvo. Ovde možeš da se nasmeješ, nađeš odgovor na važno pitanje i saznaš šta su ljudi pre nas otkrili, izgradili i smislili.'],
 ['Odakle stižu vesti','Priče uzimamo samo sa proverenih sajtova sa vestima koji su bezbedni za sve uzraste. Svaku priču prepričavamo jednostavnim rečima i uvek dajemo link do izvora. Fotografije su slobodne za upotrebu i uz svaku piše ko ju je snimio. Teške reči imaju malu pomoć odmah u tekstu.'],
 ['Perca i značke','Pročitaj priču i prođi Vraninu proveru, pa dobijaš perca. Za subotnji kviz dobijaš još 50. Za čitanje se dobijaju značke. Perca troši u prodavnici na kape, lica, kostime i pozadine za svoju vranu. Perca se nikad ne kupuju pravim novcem.'],
 ['Pisma i Vrana nedelje','Deca mogu da pišu redakciji i da se potpišu zabavnim nadimkom umesto imenom. Pismo šalje odrasla osoba sa svog mejla. Nacrtaj vranu na papiru, a odrasla osoba može da nam pošalje fotografiju. Svake nedelje biramo jedan crtež za Vranu nedelje.'],
 ['Bezbedno i privatno','Nema naloga, reklama ni četova. Napredak se čuva samo na ovom uređaju. The Caw izlazi na engleskom, ruskom i srpskom.'],
 ['Za odrasle','Pitanja i ideje šaljite na {mail}. Kako postupamo sa podacima, pročitajte u {privacy}.']],privacy:'politici privatnosti',whoH:'Ko pravi The Caw',whoP:'The Caw je osmislio Narek Arutjunjanc, muzičar. Njegovi roditelji su pravili novine za decu koje su devedesetih i dvehiljaditih stizale poštom mladim čitaocima širom bivšeg Sovjetskog Saveza. Narek je odlučio da nastavi porodični posao, samo što sada novine ne stižu u poštansko sanduče, nego pravo na ekran.',supH:'Podrži The Caw',supP:'U The Caw nema reklama i sve je besplatno. Ako ti se novine sviđaju, pozovi odraslu osobu: ona može da podrži redakciju.',supBtn:'Pozovi odraslu osobu',colH:'Saradnja',colP:'Pisci, umetnici, škole, muzeji i dečji brendovi: ako želite da napravimo nešto zajedno, pišite nam na hello@thecaw.app.',colBtn:'Pišite nam',aQ:'Samo za odrasle: {0} × {1} = ?',aOk:'Dalje',aNo:'Ne sada',donSoon:'Stranica za donacije je skoro gotova. Do tada pišite na hello@thecaw.app i reći ćemo vam kako da pomognete.'}
};

window.CAW_I18N={LANG,LANGS,t,pl,fmtDate,applyIssue,wordRe,
  about:()=>ABOUT[LANG]||ABOUT.en,
  label:(k,en)=>(LBL[LANG]&&LBL[LANG][k])||en,
  kick:(k,en)=>(KICK[LANG]&&KICK[LANG][k])||en,
  ck:(k,en)=>(CKL[LANG]&&CKL[LANG][k])||en,
  item:(id,en)=>(ITEMS[LANG]&&ITEMS[LANG][id])||en,
  slot:(k,en)=>(SLOTS[LANG]&&SLOTS[LANG][k])||en,
  badge:(id,en,r)=>(BADGES[LANG]&&BADGES[LANG][id])||[en,r],
  country:c=>(COUNTRY[LANG]&&COUNTRY[LANG][c])||c,
  mon3:m=>MON3[LANG][m],
  set(l){try{localStorage.setItem(KEY,l)}catch(e){}
    try{const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');location.replace(u.href);return}}catch(e){}
    location.reload()}
};
document.documentElement.lang=LANG==='sr'?'sr-Latn':LANG;
})();
