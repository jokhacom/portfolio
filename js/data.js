// Content of the site. One object per project: this maps 1:1 to future Astro
// content-collection Markdown files (src/content/projects/<slug>.md).
// Texts are { ru, en, uz }. Optional fields are simply left out.
window.SITE = {
  person: {
    name: 'Jokha',
    full: { ru: 'Миркомилов Жавохирмирзо', en: 'Javokhirmirzo Mirkomilov', uz: 'Mirkomilov Javohirmirzo' },
    role: { ru: 'Креативный стратег и сторителлер', en: 'Creative Strategist & Storyteller', uz: 'Kreativ strateg va hikoyachi' },
    now: { ru: 'Сейчас: AVO Bank · Группа цифрового обслуживания', en: 'Now: AVO Bank · Digital Service Group', uz: 'Hozir: AVO Bank · Raqamli xizmat ko‘rsatish guruhi' },
    // Fill in real links: { label: 'Telegram', url: 'https://t.me/...' }
    contacts: []
  },

  worlds: [
    { id: 'brand', name: 'Brand', color: '#E8B04B',
      sub: { ru: 'Айдентика и логотипы', en: 'Identity and logos', uz: 'Identika va logotiplar' } },
    { id: 'experience', name: 'Experience', color: '#3D6BFF',
      sub: { ru: 'Сервис, обучение и продукты', en: 'Service, learning and products', uz: 'Servis, ta’lim va mahsulotlar' } },
    { id: 'journeys', name: 'Journeys', color: '#2EC4B6',
      sub: { ru: 'Туризм', en: 'Travel', uz: 'Turizm' } },
    { id: 'stories', name: 'Stories', color: '#F2734B',
      sub: { ru: 'Сценарии, клипы, шоу', en: 'Scripts, films, shows', uz: 'Ssenariylar, kliplar, shou' } },
    { id: 'impact', name: 'Impact', color: '#B58BFF',
      sub: { ru: 'Проекты для общества', en: 'Projects for society', uz: 'Jamiyat uchun loyihalar' } }
  ],

  projects: [
    {
      slug: 'mirodil', title: 'Mirodil', worlds: ['impact', 'experience'], featured: true,
      status: { ru: 'Работает · скоро в Google Play', en: 'Live · coming to Google Play', uz: 'Ishlayapti · tez orada Google Play’da' },
      short: { ru: 'ИИ-помощник в учёбе для 1–4 классов, который учит решать, а не даёт ответ.', en: 'An AI study buddy for grades 1–4 that teaches how to solve, never gives the answer.', uz: '1–4-sinflar uchun sun’iy intellekt yordamchisi: javob bermaydi, yechishni o‘rgatadi.' },
      task: { ru: 'Помочь детям учиться, а не списывать, и дать родителям понятную картину успехов.', en: 'Help children actually learn instead of copying answers, and give parents a clear view of progress.', uz: 'Bolalarga ko‘chirmasdan o‘rganishga yordam berish, ota-onaga esa natijani tushunarli ko‘rsatish.' },
      idea: { ru: 'ИИ никогда не даёт готовый ответ. Сначала похожий пример с картинками, потом наводящий вопрос, потом разбор вместе. Методика — сингапурская: от предметов к картинке и только потом к цифрам.', en: 'The AI never gives the final answer. First a similar example with pictures, then a guiding question, then solving together. The method is Singapore-style: objects, then pictures, then numbers.', uz: 'Sun’iy intellekt hech qachon tayyor javob bermaydi. Avval rasmli o‘xshash misol, keyin yo‘naltiruvchi savol, keyin birga yechish. Metodika — Singapur usuli: predmetdan rasmga, keyin raqamga.' },
      result: { ru: 'Рабочая версия уже на сайте, готовится публикация в Google Play.', en: 'The working version is live on the web; the Google Play release is in preparation.', uz: 'Ishchi versiya saytda ishlayapti, Google Play’ga chiqarish tayyorlanmoqda.' },
      facts: {
        ru: ['Персонаж в тюбетейке и атласном чапане', 'Распознаёт задачу по фото', 'Находит упражнение в PDF учебника: «стр. 21, упр. 5»', 'Игры и «Читаем вместе» с озвучкой', 'Занятия по 10 минут, награды без рейтинга', 'Отчёт родителю простыми словами, вход без пароля'],
        en: ['A mascot in a doppi and atlas chapan', 'Recognises a task from a photo', 'Finds an exercise in a textbook PDF: “p. 21, ex. 5”', 'Games and “Read together” with voice-over', '10-minute sessions, rewards, no leaderboard', 'Plain-language reports for parents, passwordless sign-in'],
        uz: ['Do‘ppi va atlas to‘n kiygan qahramon', 'Masalani rasmdan taniydi', 'Darslik PDF’idan mashqni topadi: «21-bet, 5-mashq»', 'O‘yinlar va ovozli «Birga o‘qiymiz»', '10 daqiqalik darslar, mukofotlar, reytingsiz', 'Ota-onaga oddiy tilda hisobot, parolsiz kirish']
      },
      tools: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Azure Speech', 'Claude', 'Vercel']
    },
    {
      slug: 'unoom', title: 'UNOOM', worlds: ['experience', 'brand'], featured: true,
      status: { ru: 'Рабочий прототип (MVP)', en: 'Working prototype (MVP)', uz: 'Ishchi prototip (MVP)' },
      short: { ru: 'Система расчёта KPI и премий вместо ручных таблиц в Excel.', en: 'A KPI and bonus engine that replaces manual Excel sheets.', uz: 'Excel’dagi qo‘lda hisob o‘rniga KPI va mukofot hisoblash tizimi.' },
      task: { ru: 'Убрать ручные расчёты KPI и премий в Excel для отделов продаж, сервиса и производства.', en: 'Remove manual KPI and bonus maths in Excel for sales, service and production teams.', uz: 'Savdo, servis va ishlab chiqarish bo‘limlarida KPI va mukofotni Excel’da qo‘lda hisoblashni yo‘q qilish.' },
      idea: { ru: 'Компания один раз настраивает показатели, веса и правила, а система сама считает KPI, оценку и премию по одной прозрачной формуле для всех.', en: 'A company sets up metrics, weights and rules once; the system calculates KPI, grade and bonus with one transparent formula for everyone.', uz: 'Kompaniya ko‘rsatkichlar, vaznlar va qoidalarni bir marta sozlaydi, tizim esa KPI, baho va mukofotni hamma uchun yagona shaffof formula bilan hisoblaydi.' },
      result: { ru: 'Работают сайт и надстройка для Excel; обе используют один модуль расчёта, поэтому цифры всегда совпадают.', en: 'The web app and the Excel add-in both work and share one calculation module, so the numbers always match.', uz: 'Sayt va Excel qo‘shimchasi ishlaydi; ikkalasi bitta hisob modulidan foydalanadi, shuning uchun raqamlar doim mos keladi.' },
      facts: {
        ru: ['KPI до 120% и оценка A–F', 'Премия с учётом базы, нормы часов и налога', 'Импорт и экспорт Excel/CSV', 'История по месяцам и карточка сотрудника', 'Роли: сотрудник, админ, суперадмин', 'Кнопка «Рассчитать» прямо в Excel'],
        en: ['KPI up to 120% and an A–F grade', 'Bonus with base pay, hour norm and tax', 'Excel/CSV import and export', 'Monthly history and employee profile', 'Roles: employee, admin, super admin', 'A “Calculate” button right inside Excel'],
        uz: ['KPI 120% gacha va A–F baho', 'Baza, soat normasi va soliqni hisobga olgan mukofot', 'Excel/CSV import va eksport', 'Oylar bo‘yicha tarix va xodim kartochkasi', 'Rollar: xodim, admin, superadmin', 'Excel ichida «Hisoblash» tugmasi']
      },
      tools: ['React', 'Supabase', 'SheetJS', 'Office.js']
    },
    {
      slug: 'friendship-code', title: { ru: 'Код дружбы', en: 'The Friendship Code', uz: 'Do‘stlik kodi' }, worlds: ['journeys'], featured: true,
      status: { ru: 'Тур по 5 странам', en: 'A tour of 5 countries', uz: '5 davlat bo‘ylab tur' },
      short: { ru: 'Маршрут по Узбекистану, Казахстану, Армении, Кыргызстану и Таджикистану.', en: 'A route through Uzbekistan, Kazakhstan, Armenia, Kyrgyzstan and Tajikistan.', uz: 'O‘zbekiston, Qozog‘iston, Armaniston, Qirg‘iziston va Tojikiston bo‘ylab yo‘nalish.' },
      result: { ru: 'Презентация, медиаконцепция, интро-анимация, сайт со сценарием демонстрации и фирменная футболка с орнаментами пяти стран.', en: 'A presentation, media concept, intro animation, a website with a demo script and a branded T-shirt with ornaments of all five countries.', uz: 'Taqdimot, media-konsepsiya, intro-animatsiya, namoyish ssenariysi bilan sayt va besh davlat naqshlari tushirilgan futbolka.' },
      tools: ['Presentation', 'Motion', 'Web', 'Merch']
    },
    {
      slug: 'bolam-dema', title: 'Bolam dema Vatanim meni', worlds: ['stories'], featured: true,
      status: { ru: 'В производстве', en: 'In production', uz: 'Ishlab chiqarilmoqda' },
      short: { ru: 'ИИ-клип о тех, кто уехал: чёрная повязка значит, что человек перестал видеть Родину.', en: 'An AI music film about those who left: the black blindfold means you stopped seeing your homeland.', uz: 'Ketganlar haqida sun’iy intellekt klipi: qora bog‘ich — Vatanni ko‘rmay qolganlik belgisi.' },
      task: { ru: 'Клип на песню Ozodbek Nazarbekov для YouTube, особенно для узбеков, которые уехали работать за границу.', en: 'A YouTube music video for Ozodbek Nazarbekov’s song, made above all for Uzbeks working abroad.', uz: 'Ozodbek Nazarbekov qo‘shig‘iga YouTube uchun klip, ayniqsa xorijda ishlayotgan o‘zbeklar uchun.' },
      idea: { ru: 'В детстве, в кишлаке Андижанской области, повязок нет. Она появляется у героя после отказа в работе, и он уезжает в неназванную страну.', en: 'In childhood, in a village of Andijan region, nobody wears a blindfold. It appears after the hero is turned down for a job, and he leaves for an unnamed country.', uz: 'Bolalikda, Andijon viloyatidagi qishloqda hech kimning ko‘zida bog‘ich yo‘q. U qahramonga ishdan rad javobi olgach paydo bo‘ladi va u nomsiz davlatga ketadi.' },
      result: { ru: 'Готовы сценарий, раскадровка, паспорта персонажей P-01…P-09 и локаций M-01…M-05, кадры сцен 1–3.', en: 'Script, storyboard, character sheets P-01…P-09, location sheets M-01…M-05 and frames for scenes 1–3 are done.', uz: 'Ssenariy, raskadrovka, P-01…P-09 qahramon va M-01…M-05 joy pasportlari hamda 1–3-sahna kadrlari tayyor.' },
      facts: {
        ru: ['Пролог в аэропорту без музыки, около 40 секунд', 'Детство, учёба в ТГТУ, отказ, отъезд, финал', 'Формат 16:9, диалоги и субтитры на узбекском', 'Для отца — реальное фото'],
        en: ['A silent airport prologue, about 40 seconds', 'Childhood, university, rejection, departure, finale', '16:9, dialogue and subtitles in Uzbek', 'The father is a real photograph'],
        uz: ['Musiqasiz aeroport prologi, taxminan 40 soniya', 'Bolalik, TDTU, rad javobi, ketish, final', '16:9, dialog va subtitrlar o‘zbek tilida', 'Ota uchun haqiqiy surat']
      },
      tools: ['Claude', 'ChatGPT', 'Kling'], related: 'yantoq'
    },
    {
      slug: 'artistbek', title: { ru: 'Artistbek — «Ҳаммаси яхшиликка»', en: 'Artistbek — “Hammasi yaxshilikka”', uz: 'Artistbek — «Hammasi yaxshilikka»' }, worlds: ['stories'], featured: true,
      status: { ru: 'Готовится пилот', en: 'Pilot in progress', uz: 'Pilot tayyorlanmoqda' },
      short: { ru: 'YouTube-канал «What if?» на узбекском, полностью снятый ИИ, без камеры.', en: 'A “What if?” YouTube channel in Uzbek, made entirely with AI, no camera.', uz: 'O‘zbek tilidagi «What if?» YouTube kanali, to‘liq sun’iy intellekt bilan, kamerasiz.' },
      task: { ru: 'Необычные вопросы о мире для узбекоязычной аудитории, с английскими субтитрами и короткими версиями для Reels и Shorts.', en: 'Unusual questions about the world for an Uzbek-speaking audience, with English subtitles and short cuts for Reels and Shorts.', uz: 'O‘zbek tilidagi auditoriya uchun dunyo haqida g‘ayrioddiy savollar, inglizcha subtitrlar, Reels va Shorts uchun qisqa versiyalar.' },
      idea: { ru: '«Агар … бўлмаганида, нима бўларди?» В конце каждого видео звучит «Ҳаммаси яхшиликка», и зритель понимает, почему всё устроено к лучшему.', en: '“What would happen if … didn’t exist?” Every episode ends with “Hammasi yaxshilikka” — everything is for the better — and the viewer sees why.', uz: '«Agar … bo‘lmaganida, nima bo‘lardi?» Har bir video «Hammasi yaxshilikka» bilan tugaydi va tomoshabin nega hammasi yaxshilikka ekanini tushunadi.' },
      result: { ru: 'Пилот «Что если бы не было белых медведей?»: сценарий и все 38 кадров готовы, тест видео прошёл успешно.', en: 'Pilot “What if there were no polar bears?”: script and all 38 frames done, video test passed.', uz: '«Oq ayiqlar bo‘lmaganida nima bo‘lardi?» pilot: ssenariy va 38 ta kadr tayyor, video sinovi muvaffaqiyatli.' },
      facts: {
        ru: ['Путь эмоций: крючок, восторг, факты, сомнение, озарение, вопрос', 'Реализм с сюрреалистичным юмором: белый медведь в допи за дастарханом', 'Атлас, архитектура, чай, узбекский юмор', 'Научная и историческая точность'],
        en: ['Emotional arc: hook, wonder, facts, doubt, insight, question', 'Cinematic realism with surreal humour: a polar bear in a doppi at a dastarkhan', 'Atlas silk, architecture, tea, Uzbek humour', 'Scientific and historical accuracy'],
        uz: ['Hissiyot yo‘li: ilmoq, hayrat, faktlar, shubha, anglash, savol', 'Syurreal hazilli realizm: do‘ppili oq ayiq dasturxon atrofida', 'Atlas, me’morchilik, choy, o‘zbekona hazil', 'Ilmiy va tarixiy aniqlik']
      },
      tools: ['Claude', 'ChatGPT', 'Hailuo']
    },
    {
      slug: 'yantoq', title: { ru: 'Шоу-концерт «Yantoq»', en: '“Yantoq” show concert', uz: '«Yantoq» shou-konserti' }, worlds: ['stories'],
      status: { ru: 'Сценарий · автор и ведущий', en: 'Script · author and host', uz: 'Ssenariy · muallif va boshlovchi' },
      short: { ru: '51 минута: стендап, скетч, игры с залом и финал с клипом «Bolam dema Vatanim meni».', en: '51 minutes: stand-up, a sketch, audience games and a finale with the “Bolam dema Vatanim meni” film.', uz: '51 daqiqa: stand-up, sketch, zal bilan o‘yinlar va «Bolam dema Vatanim meni» klipi bilan final.' },
      task: { ru: 'Поднять патриотический дух молодёжи и показать, что искренний труд ведёт к цели.', en: 'Lift young people’s patriotic spirit and show that sincere effort leads to the goal.', uz: 'Yoshlarda vatanparvarlik ruhini oshirish va chin dildan harakat maqsadga yetkazishini ko‘rsatish.' },
      idea: { ru: 'Сначала смех, потом смысл: шоу начинается со «случайно включённого» микрофона за сценой, а заканчивается клипом.', en: 'Laughter first, meaning second: the show opens with a “live by accident” backstage mic and ends with the film.', uz: 'Avval kulgi, keyin ma’no: shou sahna ortidagi «tasodifan yoqilgan» mikrofondan boshlanib, klip bilan tugaydi.' },
      result: { ru: 'Сценарий на узбекском из 9 номеров с таймингом и две игры: «Рубаи и газели Навои и Бабура» и «Кубик Рубика».', en: 'A 9-act script in Uzbek with timing, plus two games: “Navoi and Babur rubaiyat” and “Rubik’s Cube”.', uz: 'Vaqti belgilangan 9 chiqishli o‘zbekcha ssenariy va ikki o‘yin: «Navoiy va Bobur ruboiy va g‘azallaridan» hamda «Kubik Rubik».' },
      tools: ['Script', 'Stage'], related: 'bolam-dema'
    },
    {
      slug: 'halol-kadrlar', title: 'HALOL KADRLAR', worlds: ['impact'], featured: true,
      status: { ru: 'Демо-прототип', en: 'Demo prototype', uz: 'Demo-prototip' },
      short: { ru: 'Сервис для честного отбора кадров и раннего выявления коррупционных рисков.', en: 'A service for fair hiring and early detection of corruption risks.', uz: 'Halol kadr tanlash va korrupsiya xavfini erta aniqlash xizmati.' },
      task: { ru: 'Сделать отбор кадров честным, а оценку — прозрачной.', en: 'Make hiring fair and evaluation transparent.', uz: 'Kadr tanlashni halol, baholashni shaffof qilish.' },
      result: { ru: 'Демо-прототип сервиса, сделан в рамках учёбы по управлению проектами.', en: 'A demo prototype, built as part of project-management studies.', uz: 'Loyihalarni boshqarish o‘qishi doirasida qilingan demo-prototip.' },
      tools: ['Prototype', 'Research'], related: 'anti-corruption'
    },
    {
      slug: 'tstu-travel', title: 'TSTU Travel', worlds: ['journeys', 'brand'], featured: true,
      status: { ru: 'Бренд, сайт, реклама', en: 'Brand, website, ads', uz: 'Brend, sayt, reklama' },
      short: { ru: 'Туристический бренд, связанный с ТГТУ: от логотипа до рекламных роликов.', en: 'A travel brand tied to the Tashkent transport university, from logo to ad films.', uz: 'TDTU bilan bog‘liq turistik brend: logotipdan reklama roliklarigacha.' },
      result: { ru: 'Сайт с 360°-панорамами, отелями, транспортом и гидами; UX-аудит и редизайн главной; логотип «Купол в движении»; сценарии роликов «Kelajakka chipta», «Uchar gilam», «Ekranni suring» и юмористического фильма об услугах.', en: 'A website with 360° panoramas, hotels, transport and guides; a UX audit and homepage redesign; the “Dome in motion” logo; scripts for the ads “Kelajakka chipta”, “Uchar gilam”, “Ekranni suring” and a comedy short about the services.', uz: '360° panoramalar, mehmonxonalar, transport va gidlar bilan sayt; UX-audit va bosh sahifa redizayni; «Harakatdagi gumbaz» logotipi; «Kelajakka chipta», «Uchar gilam», «Ekranni suring» roliklari va xizmatlar haqida hajviy film ssenariylari.' },
      tools: ['Web', 'UX', 'Logo', 'Video scripts']
    },
    {
      slug: 'gco-trainer', title: { ru: 'Тренажёр знаний ГЦО', en: 'Knowledge Trainer', uz: 'Bilim trenajyori' }, worlds: ['experience'], featured: true,
      status: { ru: 'AVO Bank', en: 'AVO Bank', uz: 'AVO Bank' },
      short: { ru: 'Проект обучения сотрудников цифрового обслуживания банка.', en: 'A training project for the bank’s digital service team.', uz: 'Bankning raqamli xizmat xodimlari uchun o‘qitish loyihasi.' },
      result: { ru: 'Презентация-кейс, премиум-функции, промо-видео и слайды для LinkedIn.', en: 'A case presentation, premium features, a promo video and LinkedIn slides.', uz: 'Keys-taqdimot, premium funksiyalar, promo-video va LinkedIn uchun slaydlar.' },
      tools: ['Learning', 'Video', 'LinkedIn']
    },
    {
      slug: 'studturizm-2026', title: 'СТУДТУРИЗМ 2026', worlds: ['journeys'], featured: true,
      status: { ru: 'Наружная реклама', en: 'Outdoor campaign', uz: 'Tashqi reklama' },
      short: { ru: 'Серия билбордов с национальными орнаментами и режиссёрский план.', en: 'A billboard series with national ornaments and a director’s plan.', uz: 'Milliy naqshli bilbordlar turkumi va rejissyorlik rejasi.' },
      result: { ru: 'Серия билбордов и режиссёрский план кампании.', en: 'The billboard series and the campaign’s director’s plan.', uz: 'Bilbordlar turkumi va kampaniyaning rejissyorlik rejasi.' },
      tools: ['Billboards', 'Ornament']
    },
    { slug: 'gco-onboarding', title: { ru: 'Добро пожаловать в ГЦО', en: 'Welcome to the team', uz: 'Jamoaga xush kelibsiz' }, worlds: ['experience'],
      short: { ru: 'Онбординг-презентация для новых сотрудников AVO Bank.', en: 'An onboarding deck for new AVO Bank employees.', uz: 'AVO Bank yangi xodimlari uchun onbording taqdimoti.' } },
    { slug: 'reviews', title: { ru: 'Отзывы и обращения', en: 'Reviews and requests', uz: 'Sharhlar va murojaatlar' }, worlds: ['experience'],
      short: { ru: 'Инструкции для ответов в App Store, Play Console и Instagram; разбор «Bankda Nima Gap?».', en: 'Reply guides for App Store, Play Console and Instagram; a “Bankda Nima Gap?” review.', uz: 'App Store, Play Console va Instagram’da javob berish yo‘riqnomalari; «Bankda Nima Gap?» tahlili.' } },
    { slug: 'chatbot', title: { ru: 'Чат-бот банка', en: 'Bank chatbot', uz: 'Bank chat-boti' }, worlds: ['experience'],
      short: { ru: 'Тексты чат-бота на русском и узбекском.', en: 'Chatbot copy in Russian and Uzbek.', uz: 'Chat-bot matnlari rus va o‘zbek tillarida.' } },
    { slug: 'tstu-identity', title: { ru: 'Айдентика ТГТУ', en: 'University identity', uz: 'TDTU identikasi' }, worlds: ['brand'],
      short: { ru: 'Эмблема университета и двуязычная визитка с QR-кодом.', en: 'A university emblem and a bilingual business card with a QR code.', uz: 'Universitet emblemasi va QR-kodli ikki tilli vizitka.' } },
    { slug: 'anti-corruption', title: { ru: 'Мировой опыт борьбы с коррупцией', en: 'Fighting corruption worldwide', uz: 'Korrupsiyaga qarshi kurash: jahon tajribasi' }, worlds: ['impact'],
      short: { ru: 'Презентация на русском и узбекском.', en: 'A presentation in Russian and Uzbek.', uz: 'Rus va o‘zbek tillaridagi taqdimot.' } },
    { slug: 'pm-planning', title: { ru: 'Планирование в управлении проектами', en: 'Planning in project management', uz: 'Loyihalarni boshqarishda rejalashtirish' }, worlds: ['experience'],
      short: { ru: 'Учебная презентация, группа MRA.', en: 'A study presentation, MRA group.', uz: 'O‘quv taqdimoti, MRA guruhi.' } },
    { slug: 'variance', title: { ru: 'Вариация и дисперсионный анализ', en: 'Variation and ANOVA', uz: 'Variatsiya va dispersion tahlil' }, worlds: ['experience'],
      short: { ru: 'Учебная презентация, группа MRA.', en: 'A study presentation, MRA group.', uz: 'O‘quv taqdimoti, MRA guruhi.' } },
    { slug: 'segmentation', title: { ru: 'Ошибки сегментации рынка', en: 'Market segmentation mistakes', uz: 'Bozor segmentatsiyasi xatolari' }, worlds: ['experience'],
      short: { ru: 'Аналитический разбор.', en: 'An analytical review.', uz: 'Tahliliy sharh.' } }
  ]
};

window.UI = {
  ru: {
    menu: 'Меню', close: 'Закрыть', work: 'Работы', about: 'Обо мне', contact: 'Контакт', home: 'Главная',
    hover: 'наведите', manifestoTr: 'Ты не как все.', finaleTr: 'Всё к лучшему.', finaleNote: 'Фирменная фраза моего канала Artistbek',
    scroll: 'Вниз', aboutLabel: 'Кто я',
    aboutText: 'Я соединяю стратегию, историю и форму: от цифрового сервиса банка и ИИ-продуктов до бренда путешествия по пяти странам.',
    skills: ['Стратегия', 'Сторителлинг', 'Айдентика', 'Продукты с ИИ', 'Обучение и сервис', 'Сценарии и видео', 'Управление проектами'],
    worldsTitle: 'Пять миров', all: 'Все', featuredTitle: 'Главные истории', indexTitle: 'Все проекты',
    task: 'Задача', idea: 'Идея', result: 'Результат', scene: 'Сцена', facts: 'Что внутри', tools: 'Инструменты',
    open: 'Смотреть кейс', next: 'Следующий кейс', back: 'Все работы', related: 'Связанный проект',
    cta: 'Начать проект вместе', contactsSoon: 'Контакты скоро появятся здесь.', langs: 'Языки: узбекский, русский'
  },
  en: {
    menu: 'Menu', close: 'Close', work: 'Work', about: 'About', contact: 'Contact', home: 'Home',
    hover: 'hover', manifestoTr: 'You are not like everyone.', finaleTr: 'Everything is for the better.', finaleNote: 'The signature line of my channel Artistbek',
    scroll: 'Scroll', aboutLabel: 'Who I am',
    aboutText: 'I connect strategy, story and form: from a bank’s digital service and AI products to the brand of a journey across five countries.',
    skills: ['Strategy', 'Storytelling', 'Identity', 'AI products', 'Learning and service', 'Scripts and film', 'Project management'],
    worldsTitle: 'Five worlds', all: 'All', featuredTitle: 'Main stories', indexTitle: 'All projects',
    task: 'The task', idea: 'The idea', result: 'The result', scene: 'Scene', facts: 'Inside', tools: 'Tools',
    open: 'View case', next: 'Next case', back: 'All work', related: 'Related project',
    cta: 'Start a project together', contactsSoon: 'Contacts are coming soon.', langs: 'Languages: Uzbek, Russian'
  },
  uz: {
    menu: 'Menyu', close: 'Yopish', work: 'Ishlar', about: 'Men haqimda', contact: 'Aloqa', home: 'Bosh sahifa',
    hover: 'kursorni olib keling', manifestoTr: 'You are not like everyone.', finaleTr: 'Всё к лучшему · Everything is for the better.', finaleNote: 'Artistbek kanalimning shiori',
    scroll: 'Pastga', aboutLabel: 'Men kimman',
    aboutText: 'Men strategiya, hikoya va shaklni birlashtiraman: bankning raqamli xizmati va sun’iy intellekt mahsulotlaridan besh davlat sayohati brendigacha.',
    skills: ['Strategiya', 'Hikoyachilik', 'Identika', 'SI mahsulotlari', 'Ta’lim va servis', 'Ssenariy va video', 'Loyihalarni boshqarish'],
    worldsTitle: 'Besh olam', all: 'Hammasi', featuredTitle: 'Asosiy hikoyalar', indexTitle: 'Barcha loyihalar',
    task: 'Vazifa', idea: 'G‘oya', result: 'Natija', scene: 'Sahna', facts: 'Ichida nima bor', tools: 'Vositalar',
    open: 'Keysni ko‘rish', next: 'Keyingi keys', back: 'Barcha ishlar', related: 'Bog‘liq loyiha',
    cta: 'Birga loyiha boshlaymiz', contactsSoon: 'Kontaktlar tez orada shu yerda bo‘ladi.', langs: 'Tillar: o‘zbek, rus'
  }
};
