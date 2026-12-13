// Content of the site. One object per project: this maps 1:1 to future Astro
// content-collection Markdown files (src/content/projects/<slug>.md).
// Texts are { ru, en, uz }. Optional fields are simply left out.
window.SITE = {
  person: {
    name: 'Jokha',
    full: { ru: 'Миркомилов Жавохирмирзо', en: 'Javokhirmirzo Mirkomilov', uz: 'Mirkomilov Javohirmirzo' },
    // His own words for the first screen
    statement: { ru: 'Жавохирмирзо. Не дизайнер. Не программист. Не копирайтер. Просто творческий Человек, который совмещает свои работы с ИИ.', en: 'Javokhirmirzo. Not a designer. Not a programmer. Not a copywriter. Just a creative Person who combines his work with AI.', uz: 'Javohirmirzo. Dizayner emas. Dasturchi emas. Kopirayter emas. Shunchaki o‘z ishlarini sun’iy intellekt bilan uyg‘unlashtiradigan ijodkor Inson.' },
    now: { ru: 'Руководитель группы цифрового обслуживания AVO Bank · Студент ТГТУ', en: 'Head of the Digital Service Group at AVO Bank · Student at Tashkent State Transport University', uz: 'AVO Bank raqamli xizmat ko‘rsatish guruhi rahbari · TDTU talabasi' },
    // Fill in real links: { label: 'Telegram', url: 'https://t.me/...' }
    contacts: []
  },

  // Three tabs of work. Each project has one tab.
  tabs: [
    { id: 'study', color: '#2EC4B6',
      name: { ru: 'Учёба', en: 'Study', uz: 'O‘qish' },
      sub: { ru: 'ТГТУ, маркетинг (автомобильный транспорт)', en: 'Tashkent State Transport University, marketing', uz: 'TDTU, marketing (avtomobil transporti)' } },
    { id: 'work', color: '#3D6BFF',
      name: { ru: 'Работа', en: 'Work', uz: 'Ish' },
      sub: { ru: 'AVO Bank: делаю работу группы лучше', en: 'AVO Bank: making my team’s work better', uz: 'AVO Bank: guruh ishini yaxshilash' } },
    { id: 'creative', color: '#E8B04B',
      name: { ru: 'Творчество', en: 'Creative', uz: 'Ijod' },
      sub: { ru: 'То, что я сделал для себя', en: 'Things I made for myself', uz: 'O‘zim uchun qilganlarim' } }
  ],

  projects: [
    {
      slug: 'mirodil', title: 'Mirodil', tab: 'creative', featured: true,
      status: { ru: 'Веб-версия · готовится к Google Play', en: 'Web app · Google Play release in preparation', uz: 'Veb-versiya · Google Play’ga tayyorlanmoqda' },
      short: { ru: 'ИИ-помощник в учёбе для 1–4 классов, который учит решать, а не даёт ответ.', en: 'An AI study buddy for grades 1–4 that teaches how to solve, never gives the answer.', uz: '1–4-sinflar uchun sun’iy intellekt yordamchisi: javob bermaydi, yechishni o‘rgatadi.' },
      task: { ru: 'Помочь детям учиться, а не списывать, и дать родителям понятную картину успехов.', en: 'Help children actually learn instead of copying answers, and give parents a clear view of progress.', uz: 'Bolalarga ko‘chirmasdan o‘rganishga yordam berish, ota-onaga esa natijani tushunarli ko‘rsatish.' },
      idea: { ru: 'ИИ никогда не даёт готовый ответ. Сначала похожий пример с картинками, потом наводящий вопрос, потом разбор вместе. Методика — сингапурская: от предметов к картинке и только потом к цифрам.', en: 'The AI never gives the final answer. First a similar example with pictures, then a guiding question, then solving together. The method is Singapore-style: objects, then pictures, then numbers.', uz: 'Sun’iy intellekt hech qachon tayyor javob bermaydi. Avval rasmli o‘xshash misol, keyin yo‘naltiruvchi savol, keyin birga yechish. Metodika — Singapur usuli: predmetdan rasmga, keyin raqamga.' },
      result: { ru: 'Рабочая версия выпущена как сайт. Для Google Play подготовлены Android-приложение, политика конфиденциальности, удаление аккаунта, кнопка «Сообщить» под уроками ИИ и материалы магазина на трёх языках. В магазине приложение пока не опубликовано.', en: 'The working version shipped as a website. For Google Play, an Android app, a privacy policy, account deletion, a “Report” button under AI lessons and store materials in three languages are ready. The app is not in the store yet.', uz: 'Ishchi versiya sayt sifatida chiqarildi. Google Play uchun Android ilova, maxfiylik siyosati, akkauntni o‘chirish, SI darslari ostidagi «Xabar berish» tugmasi va uch tildagi do‘kon materiallari tayyorlandi. Ilova hali do‘konda chop etilmagan.' },
      facts: {
        ru: ['Персонаж в тюбетейке и атласном чапане', 'Распознаёт задачу по фото', 'Находит упражнение в PDF учебника: «стр. 21, упр. 5»', 'Игры и «Читаем вместе» с озвучкой', 'Занятия по 10 минут, награды без рейтинга', 'Отчёт родителю простыми словами, вход без пароля'],
        en: ['A mascot in a doppi and atlas chapan', 'Recognises a task from a photo', 'Finds an exercise in a textbook PDF: “p. 21, ex. 5”', 'Games and “Read together” with voice-over', '10-minute sessions, rewards, no leaderboard', 'Plain-language reports for parents, passwordless sign-in'],
        uz: ['Do‘ppi va atlas to‘n kiygan qahramon', 'Masalani rasmdan taniydi', 'Darslik PDF’idan mashqni topadi: «21-bet, 5-mashq»', 'O‘yinlar va ovozli «Birga o‘qiymiz»', '10 daqiqalik darslar, mukofotlar, reytingsiz', 'Ota-onaga oddiy tilda hisobot, parolsiz kirish']
      },
      tools: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Azure Speech', 'Claude', 'Vercel'],
      gallery: [
        { src: { ru: 'img/mirodil/case-ru-0.jpg', en: 'img/mirodil/case-en-0.jpg', uz: 'img/mirodil/case-uz-0.jpg' }, cap: { ru: 'Баннер для Google Play', en: 'Google Play feature graphic', uz: 'Google Play uchun banner' } },
        { src: { ru: 'img/mirodil/case-ru-1.jpg', en: 'img/mirodil/case-en-1.jpg', uz: 'img/mirodil/case-uz-1.jpg' }, cap: { ru: 'Главный экран, «Собери схему задачи», «Числовые домики»', en: 'Home screen, “Build the problem model”, “Number houses”', uz: 'Bosh ekran, «Masala chizmasini yig‘», «Son uychalari»' } },
        { src: { ru: 'img/mirodil/case-ru-2.jpg', en: 'img/mirodil/case-en-2.jpg', uz: 'img/mirodil/case-uz-2.jpg' }, cap: { ru: 'Таблица умножения, урок с подсказкой, «Читаем вместе»', en: 'Times tables, a guided lesson, “Read together”', uz: 'Karra jadvali, yo‘naltiruvchi dars, «Birga o‘qiymiz»' } }
      ],
      links: [
        { label: 'mirodil.site', url: 'https://www.mirodil.site', note: { ru: 'Веб-версия', en: 'Web app', uz: 'Veb-versiya' } },
        { label: 'GitHub', url: 'https://github.com/jokhacom/trenaszer-test', note: { ru: 'Исходный код', en: 'Source code', uz: 'Manba kodi' } }
      ],
      files: [
        { src: 'files/mirodil/mirodil-media-kit.pdf', name: 'mirodil-media-kit.pdf', label: { ru: 'Медиакит (PDF)', en: 'Media kit (PDF)', uz: 'Media-kit (PDF)' }, note: { ru: 'Иконка, баннеры и 18 скриншотов на RU, EN, UZ', en: 'Icon, banners and 18 screenshots in RU, EN, UZ', uz: 'Ikonka, bannerlar va RU, EN, UZ tillarida 18 ta skrinshot' } },
        { src: 'img/mirodil/icon-512.png', name: 'mirodil-icon-512.png', label: { ru: 'Иконка 512×512 (PNG)', en: 'Icon 512×512 (PNG)', uz: 'Ikonka 512×512 (PNG)' } }
      ]
    },
    {
      slug: 'unoom', title: 'UNOOM', tab: 'work', featured: true,
      status: { ru: 'Рабочий прототип (MVP)', en: 'Working prototype (MVP)', uz: 'Ishchi prototip (MVP)' },
      short: { ru: 'Система расчёта KPI и премий вместо ручных таблиц в Excel.', en: 'A KPI and bonus engine that replaces manual Excel sheets.', uz: 'Excel’dagi qo‘lda hisob o‘rniga KPI va mukofot hisoblash tizimi.' },
      task: { ru: 'Убрать ручные расчёты KPI и премий в Excel для отделов продаж, сервиса и производства.', en: 'Remove manual KPI and bonus maths in Excel for sales, service and production teams.', uz: 'Savdo, servis va ishlab chiqarish bo‘limlarida KPI va mukofotni Excel’da qo‘lda hisoblashni yo‘q qilish.' },
      idea: { ru: 'Компания один раз настраивает показатели, веса и правила, а система сама считает KPI, оценку и премию по одной прозрачной формуле для всех.', en: 'A company sets up metrics, weights and rules once; the system calculates KPI, grade and bonus with one transparent formula for everyone.', uz: 'Kompaniya ko‘rsatkichlar, vaznlar va qoidalarni bir marta sozlaydi, tizim esa KPI, baho va mukofotni hamma uchun yagona shaffof formula bilan hisoblaydi.' },
      result: { ru: 'Работают сайт и надстройка для Excel; обе используют один модуль расчёта, поэтому цифры всегда совпадают. Для запуска подготовлены презентация с тарифами, промо-видео на узбекском и русском и примеры Excel-файлов.', en: 'The web app and the Excel add-in both work and share one calculation module, so the numbers always match. For the launch: a pitch deck with pricing, promo videos in Uzbek and Russian, and sample Excel files.', uz: 'Sayt va Excel qo‘shimchasi ishlaydi; ikkalasi bitta hisob modulidan foydalanadi, shuning uchun raqamlar doim mos keladi. Ishga tushirish uchun tariflar bilan taqdimot, o‘zbek va rus tillarida promo-videolar hamda Excel namuna fayllari tayyorlandi.' },
      facts: {
        ru: ['KPI до 120% и оценка A–F', 'Премия с учётом базы, нормы часов и налога', 'Импорт и экспорт Excel/CSV', 'История по месяцам и карточка сотрудника', 'Роли: сотрудник, админ, суперадмин', 'Кнопка «Рассчитать» прямо в Excel', 'Гостевой режим без регистрации', 'Интерфейс на узбекском, русском и английском'],
        en: ['KPI up to 120% and an A–F grade', 'Bonus with base pay, hour norm and tax', 'Excel/CSV import and export', 'Monthly history and employee profile', 'Roles: employee, admin, super admin', 'A “Calculate” button right inside Excel', 'Guest mode, no sign-up needed', 'Interface in Uzbek, Russian and English'],
        uz: ['KPI 120% gacha va A–F baho', 'Baza, soat normasi va soliqni hisobga olgan mukofot', 'Excel/CSV import va eksport', 'Oylar bo‘yicha tarix va xodim kartochkasi', 'Rollar: xodim, admin, superadmin', 'Excel ichida «Hisoblash» tugmasi', 'Ro‘yxatdan o‘tmasdan mehmon rejimi', 'Interfeys o‘zbek, rus va ingliz tillarida']
      },
      tools: ['React', 'Supabase', 'SheetJS', 'Office.js', 'Vercel'],
      cover: 'img/unoom/cover.jpg',
      galleryTitle: { ru: 'Презентация · 6 слайдов на узбекском', en: 'Pitch deck · 6 slides in Uzbek', uz: 'Taqdimot · 6 ta slayd' },
      gallery: [
        { n: '01', src: 'img/unoom/slide-1.jpg', cap: { ru: 'Unoom: система, которая считает KPI и премию одной кнопкой', en: 'Unoom: a system that calculates KPI and bonus with one button', uz: 'Unoom: KPI va mukofotni bir tugma bilan hisoblaydigan tizim' } },
        { n: '02', src: 'img/unoom/slide-2.jpg', cap: { ru: 'Поколение Z: всё стало короче. А расчёт KPI?', en: 'Gen Z: everything got shorter. What about KPI maths?', uz: 'Z avlod: hamma narsa qisqardi. KPI hisobi-chi?' } },
        { n: '03', src: 'img/unoom/slide-3.jpg', cap: { ru: 'Проблема: Excel вышел в 1985 году, а формулы всё ещё «съезжают»', en: 'The problem: Excel came out in 1985, and formulas still break', uz: 'Muammo: Excel 1985-yilda chiqqan, formulalar esa hamon siljiydi' } },
        { n: '04', src: 'img/unoom/slide-4.jpg', cap: { ru: 'Решение: три шага и одна кнопка; клиенты B2B и B2C', en: 'The solution: three steps and one button; B2B and B2C clients', uz: 'Yechim: uch qadam va bitta tugma; B2B va B2C mijozlar' } },
        { n: '05', src: 'img/unoom/slide-5.jpg', cap: { ru: 'Бизнес-модель: тарифы и точка безубыточности', en: 'Business model: pricing and break-even point', uz: 'Biznes model: tariflar va zararsizlik nuqtasi' } },
        { n: '06', src: 'img/unoom/slide-6.jpg', cap: { ru: 'Прозрачность: вес × выполнение = вклад, сумма вкладов = KPI', en: 'Transparency: weight × completion = contribution, sum of contributions = KPI', uz: 'Shaffoflik: vazn × bajarilish = hissa, hissalar yig‘indisi = KPI' } }
      ],
      videos: [
        { src: 'media/unoom/unoom-video-uz.mp4', poster: 'img/unoom/cover.jpg', title: { ru: 'Промо-видео на узбекском', en: 'Promo video in Uzbek', uz: 'O‘zbekcha promo-video' }, cap: { ru: '55 секунд, моушн-графика с музыкой', en: '55 seconds, motion graphics with music', uz: '55 soniya, musiqali motion-grafika' } },
        { src: 'media/unoom/unoom-video-ru.mp4', poster: 'img/unoom/poster-ru.jpg', title: { ru: 'Промо-видео на русском', en: 'Promo video in Russian', uz: 'Ruscha promo-video' }, cap: { ru: '72 секунды, для русскоязычной аудитории, со сценой надстройки Excel', en: '72 seconds, for Russian-speaking viewers, with an Excel add-in scene', uz: '72 soniya, rusiyzabon auditoriya uchun, Excel qo‘shimchasi sahnasi bilan' } }
      ],
      links: [
        { label: 'doppi.site', url: 'https://www.doppi.site', note: { ru: 'Сайт Unoom', en: 'Unoom website', uz: 'Unoom sayti' } },
        { label: 'GitHub', url: 'https://github.com/jokhacom/kpi-avo', note: { ru: 'Исходный код', en: 'Source code', uz: 'Manba kodi' } }
      ],
      files: [
        { src: 'files/unoom/Unoom_taqdimot.pdf', name: 'Unoom_taqdimot.pdf', label: { ru: 'Презентация (PDF)', en: 'Pitch deck (PDF)', uz: 'Taqdimot (PDF)' }, note: { ru: '6 слайдов на узбекском', en: '6 slides in Uzbek', uz: '6 ta slayd' } },
        { src: '/_blob/c9eb05ae147499325a23d4257fb7b769', name: 'Unoom_taqdimot.pptx', label: { ru: 'Презентация (PowerPoint)', en: 'Pitch deck (PowerPoint)', uz: 'Taqdimot (PowerPoint)' }, note: { ru: 'С заметками для выступающего', en: 'With speaker notes', uz: 'Ma’ruzachi uchun izohlar bilan' } },
        { src: 'files/unoom/nutq-matni.md', name: 'unoom-nutq-matni.md', label: { ru: 'Текст выступления (MD)', en: 'Pitch speech (MD)', uz: 'Nutq matni (MD)' }, note: { ru: 'На узбекском, около 2 минут', en: 'In Uzbek, about 2 minutes', uz: 'Taxminan 2 daqiqa' } },
        { src: 'media/unoom/unoom-video-uz.mp4', name: 'unoom-video-uz.mp4', label: { ru: 'Промо-видео на узбекском (MP4)', en: 'Promo video in Uzbek (MP4)', uz: 'O‘zbekcha promo-video (MP4)' } },
        { src: 'media/unoom/unoom-video-ru.mp4', name: 'unoom-video-ru.mp4', label: { ru: 'Промо-видео на русском (MP4)', en: 'Promo video in Russian (MP4)', uz: 'Ruscha promo-video (MP4)' } },
        { src: '/_blob/be33d9fbfe20893c8ae46fbaa87216b4', name: 'kpi-sozlamalari.xlsx', label: { ru: 'Пример настроек KPI (Excel)', en: 'Sample KPI settings (Excel)', uz: 'KPI sozlamalari namunasi (Excel)' }, note: { ru: 'Показатели, минимум, норма и вес', en: 'Metrics, minimum, target and weight', uz: 'Ko‘rsatkichlar, minimum, norma va vazn' } },
        { src: '/_blob/707d055995672949bb19635b6e2ba5f7', name: 'primer-import-kpi.xlsx', label: { ru: 'Пример импорта фактов (Excel)', en: 'Sample import of actuals (Excel)', uz: 'Fakt import namunasi (Excel)' }, note: { ru: 'Сотрудники и факты по показателям', en: 'Employees and actuals per metric', uz: 'Xodimlar va ko‘rsatkichlar bo‘yicha faktlar' } },
        { src: '/_blob/d429dccfbcf5b77920424aed1c3cc554', name: 'primer-kpi.xlsx', label: { ru: 'Пример листа для надстройки (Excel)', en: 'Sample sheet for the add-in (Excel)', uz: 'Qo‘shimcha uchun varaq namunasi (Excel)' } },
        { src: '/_blob/df8b49d595c1d8e5d82fc94751d635ec', name: 'kpi-formulalar.xlsx', label: { ru: 'Расчёт KPI формулами Excel', en: 'KPI calculation in Excel formulas', uz: 'KPI hisobi Excel formulalarida' }, note: { ru: 'Та же логика на обычных формулах', en: 'The same logic in plain formulas', uz: 'Xuddi shu mantiq oddiy formulalarda' } },
        { src: '/_blob/d395d6ad07d5fb022b2a1ad135b7f386', name: 'unoom-excel-addin-manifest.zip', label: { ru: 'Манифест надстройки Excel (ZIP)', en: 'Excel add-in manifest (ZIP)', uz: 'Excel qo‘shimchasi manifesti (ZIP)' }, note: { ru: 'manifest.xml для установки надстройки', en: 'manifest.xml to install the add-in', uz: 'Qo‘shimchani o‘rnatish uchun manifest.xml' } }
      ]
    },
    {
      slug: 'friendship-code', title: { ru: 'Код дружбы', en: 'The Friendship Code', uz: 'Do‘stlik kodi' }, tab: 'study', featured: true,
      cover: 'img/friendship-code/shots/hero-arches.jpg', galleryTitle: { ru: 'Скриншоты сайта', en: 'Website screenshots', uz: 'Sayt skrinshotlari' },
      status: { ru: 'Студтуризм · Калининград · сайт маршрута', en: 'Studturizm · Kaliningrad · route website', uz: 'Studturizm · Kaliningrad · yo‘nalish sayti' },
      short: { ru: 'Студенческий маршрут по пяти странам, от Еревана до Самарканда, и сайт, где его можно посмотреть и забронировать.', en: 'A student route through five countries, from Yerevan to Samarkand, and a website where you can explore and book it.', uz: 'Yerevandan Samarqandgacha besh davlat bo‘ylab talabalar yo‘nalishi va uni ko‘rish hamda bron qilish mumkin bo‘lgan sayt.' },
      task: { ru: 'На проекте «Студтуризм» в Калининграде студенты Узбекистана, Казахстана, Кыргызстана, Таджикистана и Армении вместе собирали один туристический маршрут. Я поехал от Ташкентского государственного транспортного университета и отвечал за IT: одностраничный сайт, где турист видит точки, карту, описание и интересные места, плюс интерактив вроде дополненной реальности.', en: 'At the Studturizm project in Kaliningrad, students from Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan and Armenia built one travel route together. I went from Tashkent State Transport University and was responsible for IT: a one-page website where travellers see the stops, the map, descriptions and places of interest, plus interactive features such as augmented reality.', uz: 'Kaliningraddagi «Studturizm» loyihasida O‘zbekiston, Qozog‘iston, Qirg‘iziston, Tojikiston va Armaniston talabalari birgalikda bitta turistik yo‘nalish yaratdi. Men Toshkent davlat transport universitetidan bordim va IT qismiga javob berdim: sayyoh nuqtalar, xarita, tavsif va qiziqarli joylarni ko‘radigan bir sahifali sayt hamda to‘ldirilgan reallik kabi interaktiv elementlar.' },
      idea: { ru: 'Один студенческий маршрут через пять стран, где молодёжь знакомится с культурой друг друга вживую: Ереван → Алматы → Бишкек → Душанбе → финиш в Самарканде. Пять арок — пять городов в порядке поездки, у каждой точки своё название вроде «В сердце Кыргызстана», а «Паспорт дружбы» делает поездку дешевле с каждой новой страной.', en: 'One student route across five countries where young people get to know each other’s cultures in person: Yerevan → Almaty → Bishkek → Dushanbe → finish in Samarkand. Five arches are five cities in travel order, every stop has its own name like “In the heart of Kyrgyzstan”, and the “Friendship Passport” makes the trip cheaper with each new country.', uz: 'Yoshlar bir-birining madaniyati bilan jonli tanishadigan besh davlat bo‘ylab bitta talabalar yo‘nalishi: Yerevan → Olmaota → Bishkek → Dushanbe → marra Samarqandda. Beshta ark — safar tartibidagi beshta shahar, har bir nuqtaning «Qirg‘iziston qalbida» kabi o‘z nomi bor, «Do‘stlik pasporti» esa har bir yangi davlat bilan safarni arzonlashtiradi.' },
      result: { ru: 'Сайт kod-drujba.vercel.app работает на телефоне и компьютере: карта с фото каждой точки, три студенческих пакета с программой по часам и сметой, онлайн-бронирование, 7 валют по живому курсу и AR-модели. Маршрут представили жюри; к защите подготовили две презентации и промо-ролик сайта.', en: 'The website kod-drujba.vercel.app works on phones and computers: a map with a photo of every stop, three student packages with hour-by-hour programmes and budgets, online booking, 7 currencies at live rates and AR models. The route was presented to the jury; two presentations and a promo film of the site were prepared for the defence.', uz: 'kod-drujba.vercel.app sayti telefon va kompyuterda ishlaydi: har bir nuqta surati bilan xarita, soatma-soat dastur va smetali uchta talabalar paketi, onlayn bron, jonli kurs bo‘yicha 7 ta valyuta va AR-modellar. Yo‘nalish hakamlarga taqdim etildi; himoya uchun ikkita taqdimot va sayt promo-roligi tayyorlandi.' },
      facts: {
        ru: ['Интро: орнаменты пяти стран и звук «тинг-тинг-пух»', 'Интерактивная карта маршрута с фото каждой точки', 'Пакеты на 6, 7 и 7 дней: программа по часам, смета, переезды', 'Онлайн-бронирование с письмом на почту, анимация «Спасибо» и FAQ', 'Цены в 7 валютах по живому курсу', 'Калькулятор «Паспорта дружбы»: чем больше стран, тем больше скидка', 'AR-модели Регистана, Каскада и Медеу', 'Русский и английский языки', 'Фирменная футболка с орнаментами пяти стран'],
        en: ['Intro: ornaments of five countries and a “ting-ting-poof” sound', 'Interactive route map with a photo of every stop', '6-, 7- and 7-day packages: hourly programme, budget, transfers', 'Online booking with an email to the inbox, a “Thank you” animation and FAQ', 'Prices in 7 currencies at live rates', '“Friendship Passport” calculator: more countries, bigger discount', 'AR models of the Registan, the Cascade and Medeu', 'Russian and English', 'A branded T-shirt with ornaments of all five countries'],
        uz: ['Intro: besh davlat naqshlari va «ting-ting-puf» ovozi', 'Har bir nuqta surati bilan interaktiv yo‘nalish xaritasi', '6, 7 va 7 kunlik paketlar: soatma-soat dastur, smeta, ko‘chishlar', 'Pochtaga xat keladigan onlayn bron, «Rahmat» animatsiyasi va FAQ', 'Jonli kurs bo‘yicha 7 valyutada narxlar', '«Do‘stlik pasporti» kalkulyatori: davlat ko‘p — chegirma katta', 'Registon, Kaskad va Medeu AR-modellari', 'Rus va ingliz tillari', 'Besh davlat naqshlari tushirilgan futbolka']
      },
      tools: ['HTML', 'CSS', 'JavaScript', 'Leaflet', 'model-viewer (AR)', 'Web3Forms', 'Vercel', 'Presentation', 'Motion'],
      videos: [
        { src: 'files/friendship-code/Kod-druzhby_rolik_v2_telefon.mp4', poster: 'img/friendship-code/poster-v2.jpg', cap: { ru: 'Промо-ролик сайта со звуком, 1:41', en: 'Website promo film with sound, 1:41', uz: 'Saytning ovozli promo-roligi, 1:41' } },
        { src: 'files/friendship-code/Kod-druzhby_rolik.mp4', poster: 'img/friendship-code/poster-v1.jpg', cap: { ru: 'Первая версия ролика, 1:26', en: 'First version of the film, 1:26', uz: 'Rolikning birinchi versiyasi, 1:26' } }
      ],
      decks: [
        { title: { ru: 'Презентация · вариант 1', en: 'Presentation · version 1', uz: 'Taqdimot · 1-variant' }, slides: Array.from({ length: 13 }, (_, i) => `img/friendship-code/deck1/s-${String(i + 1).padStart(2, '0')}.jpg`), note: { ru: '13 слайдов: идея, аудитория, маршрут, пакеты, Паспорт дружбы, медиа, креатив, дизайн, мерч, стикерпак, IT и QR на сайт.', en: '13 slides: idea, audience, route, packages, Friendship Passport, media, creative, design, merch, sticker pack, IT and a QR code to the site.', uz: '13 slayd: g‘oya, auditoriya, yo‘nalish, paketlar, Do‘stlik pasporti, media, kreativ, dizayn, merch, stikerpak, IT va saytga QR.' } },
        { title: { ru: 'Медиаконцепция · вариант 2', en: 'Media concept · version 2', uz: 'Media-konsepsiya · 2-variant' }, slides: Array.from({ length: 13 }, (_, i) => `img/friendship-code/deck2/s-${String(i + 1).padStart(2, '0')}.jpg`), note: { ru: '13 слайдов: продвигать не путешествие, а эмоции; медиастратегия, креативные кампании, цифровая платформа, амбассадоры и план выхода на международный уровень.', en: '13 slides: promote emotions, not a trip; media strategy, creative campaigns, a digital platform, ambassadors and a plan to go international.', uz: '13 slayd: sayohatni emas, hissiyotni targ‘ib qilish; media-strategiya, kreativ kampaniyalar, raqamli platforma, ambassadorlar va xalqaro darajaga chiqish rejasi.' } }
      ],
      gallery: [
        { src: 'img/friendship-code/shots/hero-arches.jpg', cap: { ru: 'Главный экран: пять арок — пять городов маршрута', en: 'Hero: five arches for the five cities of the route', uz: 'Bosh ekran: beshta ark — yo‘nalishning beshta shahri' } },
        { src: 'img/friendship-code/shots/intro-flags.jpg', cap: { ru: 'Интро: карта пяти стран с флагами', en: 'Intro: a map of the five countries with flags', uz: 'Intro: bayroqlar bilan besh davlat xaritasi' } },
        { src: 'img/friendship-code/shots/kazakhstan-block.jpg', cap: { ru: 'Блок страны: Казахстан, Алматы, 2 дня', en: 'Country block: Kazakhstan, Almaty, 2 days', uz: 'Davlat bloki: Qozog‘iston, Olmaota, 2 kun' } },
        { src: 'img/friendship-code/shots/kyrgyzstan-photo.jpg', cap: { ru: 'Мобильная версия: Кыргызстан', en: 'Mobile: Kyrgyzstan', uz: 'Mobil versiya: Qirg‘iziston' } },
        { src: 'img/friendship-code/shots/map-popup-photo.jpg', cap: { ru: 'Карта: точка с фото, временем и описанием', en: 'Map: a stop with photo, time and description', uz: 'Xarita: surat, vaqt va tavsifli nuqta' } },
        { src: 'img/friendship-code/shots/package-names.jpg', cap: { ru: 'Три студенческих пакета', en: 'Three student packages', uz: 'Uchta talabalar paketi' } },
        { src: 'img/friendship-code/shots/package-budget.jpg', cap: { ru: 'Окно пакета: смета на человека и переезды', en: 'Package window: budget per person and transfers', uz: 'Paket oynasi: bir kishilik smeta va ko‘chishlar' } },
        { src: 'img/friendship-code/shots/package1-day-mobile.jpg', cap: { ru: 'Программа по часам, пакет 1', en: 'Hourly programme, package 1', uz: 'Soatma-soat dastur, 1-paket' } },
        { src: 'img/friendship-code/shots/peaks-day-mobile.jpg', cap: { ru: 'Программа по часам, пакет 2', en: 'Hourly programme, package 2', uz: 'Soatma-soat dastur, 2-paket' } },
        { src: 'img/friendship-code/shots/road-day-mobile.jpg', cap: { ru: 'Программа по часам, пакет 3', en: 'Hourly programme, package 3', uz: 'Soatma-soat dastur, 3-paket' } },
        { src: 'img/friendship-code/shots/currency-footer-mobile.jpg', cap: { ru: 'Переключатель валют и бронирование', en: 'Currency switcher and booking', uz: 'Valyuta almashtirgich va bron' } },
        { src: 'img/friendship-code/shots/booking-done.jpg', cap: { ru: 'Заявка отправлена: «Спасибо» на языках пяти стран', en: 'Request sent: “Thank you” in the languages of five countries', uz: 'Ariza yuborildi: besh davlat tillarida «Rahmat»' } }
      ],
      links: [
        { label: 'kod-drujba.vercel.app', url: 'https://kod-drujba.vercel.app/', note: { ru: 'Сайт маршрута', en: 'Route website', uz: 'Yo‘nalish sayti' } },
        { label: 'GitHub', url: 'https://github.com/jokhacom/kod-drujba', note: { ru: 'Исходный код', en: 'Source code', uz: 'Manba kodi' } },
        { label: 'jokhacom.github.io/kod-drujba', url: 'https://jokhacom.github.io/kod-drujba/', note: { ru: 'Запасная копия на GitHub Pages', en: 'Mirror on GitHub Pages', uz: 'GitHub Pages’dagi zaxira nusxa' } },
        { label: { ru: 'Интро-анимация', en: 'Intro animation', uz: 'Intro-animatsiya' }, url: 'files/friendship-code/kod-druzhby-intro.html', note: { ru: 'Открыть в браузере', en: 'Open in the browser', uz: 'Brauzerda ochish' } },
        { label: { ru: 'Анимация «Заявка отправлена»', en: '“Request sent” animation', uz: '«Ariza yuborildi» animatsiyasi' }, url: 'files/friendship-code/booking-success-animation.html', note: { ru: 'Открыть в браузере', en: 'Open in the browser', uz: 'Brauzerda ochish' } }
      ],
      files: [
        { src: 'files/friendship-code/Kod-druzhby_variant1.pdf', name: 'Kod-druzhby_variant1.pdf', label: { ru: 'Презентация, вариант 1 (PDF)', en: 'Presentation, version 1 (PDF)', uz: 'Taqdimot, 1-variant (PDF)' }, note: '8,5 MB' },
        { src: '/_blob/581c822ad29d925d7718b4ba00fe1b2d', name: 'Kod-druzhby_variant1.pptx', label: { ru: 'Презентация, вариант 1 (PPTX)', en: 'Presentation, version 1 (PPTX)', uz: 'Taqdimot, 1-variant (PPTX)' }, note: '6,7 MB' },
        { src: 'files/friendship-code/Kod-druzhby_variant1_iphone.pdf', name: 'Kod-druzhby_variant1_iphone.pdf', label: { ru: 'Вариант 1 для телефона (PDF)', en: 'Version 1 for phones (PDF)', uz: '1-variant telefon uchun (PDF)' }, note: '2,6 MB' },
        { src: 'files/friendship-code/Kod-druzhby_variant2_mediakoncepciya.pdf', name: 'Kod-druzhby_variant2_mediakoncepciya.pdf', label: { ru: 'Медиаконцепция, вариант 2 (PDF)', en: 'Media concept, version 2 (PDF)', uz: 'Media-konsepsiya, 2-variant (PDF)' }, note: '7,6 MB' },
        { src: '/_blob/092c5ec5c498df3a5edf4396ec4712db', name: 'Kod-druzhby_variant2_mediakoncepciya.pptx', label: { ru: 'Медиаконцепция, вариант 2 (PPTX)', en: 'Media concept, version 2 (PPTX)', uz: 'Media-konsepsiya, 2-variant (PPTX)' }, note: '5,6 MB' },
        { src: 'files/friendship-code/Kod-druzhby_variant2_iphone.pdf', name: 'Kod-druzhby_variant2_iphone.pdf', label: { ru: 'Вариант 2 для телефона (PDF)', en: 'Version 2 for phones (PDF)', uz: '2-variant telefon uchun (PDF)' }, note: '2,4 MB' },
        { src: 'files/friendship-code/Kod-druzhby_rolik_v2_telefon.mp4', name: 'Kod-druzhby_rolik_v2.mp4', label: { ru: 'Промо-ролик, 1:41 (MP4)', en: 'Promo film, 1:41 (MP4)', uz: 'Promo-rolik, 1:41 (MP4)' }, note: '14,7 MB' },
        { src: 'files/friendship-code/Kod-druzhby_rolik.mp4', name: 'Kod-druzhby_rolik.mp4', label: { ru: 'Первая версия ролика, 1:26 (MP4)', en: 'First version of the film, 1:26 (MP4)', uz: 'Rolikning birinchi versiyasi, 1:26 (MP4)' }, note: '28 MB' },
        { src: 'files/friendship-code/kod-druzhby-intro.html', name: 'kod-druzhby-intro.html', label: { ru: 'Интро-анимация (HTML)', en: 'Intro animation (HTML)', uz: 'Intro-animatsiya (HTML)' }, note: '72 KB' },
        { src: 'files/friendship-code/booking-success-animation.html', name: 'booking-success-animation.html', label: { ru: 'Анимация «Заявка отправлена» (HTML)', en: '“Request sent” animation (HTML)', uz: '«Ariza yuborildi» animatsiyasi (HTML)' }, note: '3 KB' }
      ]
    },
    {
      slug: 'bolam-dema', title: 'Bolam dema Vatanim meni', tab: 'creative', featured: true, cover: 'img/bolam-dema/1.1.jpg',
      status: { ru: 'В производстве', en: 'In production', uz: 'Ishlab chiqarilmoqda' },
      short: { ru: 'ИИ-клип о тех, кто уехал: чёрная повязка значит, что человек перестал видеть Родину.', en: 'An AI music film about those who left: the black blindfold means you stopped seeing your homeland.', uz: 'Ketganlar haqida sun’iy intellekt klipi: qora bog‘ich — Vatanni ko‘rmay qolganlik belgisi.' },
      task: { ru: 'Клип на песню Ozodbek Nazarbekov для YouTube, особенно для узбеков, которые уехали работать за границу. Без съёмочной группы: всё делается нейросетями.', en: 'A YouTube music video for Ozodbek Nazarbekov’s song, made above all for Uzbeks working abroad. No film crew: everything is made with AI.', uz: 'Ozodbek Nazarbekov qo‘shig‘iga YouTube uchun klip, ayniqsa xorijda ishlayotgan o‘zbeklar uchun. Suratga olish guruhisiz: hammasi sun’iy intellekt bilan.' },
      idea: { ru: 'Родина как мать. В детстве, в селе Андижанской области, повязок нет. У героя она появляется после первого отказа в работе, и он решает уехать. В аэропорту ребёнок с флагом Узбекистана, единственный без повязки, протягивает ему флаг. Герой снимает повязку и возвращается домой.', en: 'The homeland as a mother. In childhood, in a village of Andijan region, nobody wears a blindfold. It appears after the hero’s first job rejection, and he decides to leave. At the airport a child with the Uzbek flag, the only one without a blindfold, hands him the flag. He takes the blindfold off and goes back home.', uz: 'Vatan — ona. Bolalikda, Andijon viloyatidagi qishloqda hech kimning ko‘zida bog‘ich yo‘q. U qahramonga birinchi marta ishdan rad javobi olganda paydo bo‘ladi va u ketishga qaror qiladi. Aeroportda O‘zbekiston bayrog‘ini ushlagan, bog‘ichsiz yagona bola unga bayroqni uzatadi. Qahramon bog‘ichni yechib, uyiga qaytadi.' },
      result: { ru: 'Готовы сценарий, раскадровка финала, 15 паспортов (герои P-01…P-09, локации M-01…M-05, реквизит R-01) и кадры сцен 1–3 в стиле документального фото. Следующий шаг — оживить кадры в Kling, озвучить и смонтировать. Готового видео пока нет.', en: 'The script, the finale storyboard, 15 reference sheets (characters P-01…P-09, locations M-01…M-05, props R-01) and frames for scenes 1–3 in a documentary-photo style are done. Next: animate the frames in Kling, record voices and edit. There is no finished video yet.', uz: 'Ssenariy, final raskadrovkasi, 15 ta pasport (qahramonlar P-01…P-09, joylar M-01…M-05, rekvizit R-01) va hujjatli foto uslubidagi 1–3-sahna kadrlari tayyor. Keyingi qadam — kadrlarni Kling’da jonlantirish, ovoz yozish va montaj. Tayyor video hali yo‘q.' },
      facts: {
        ru: ['Пролог в аэропорту без музыки, около 40 секунд, затем вся песня', 'Детство, учёба в ТГТУ, отказ, отъезд, возвращение домой', 'Формат 16:9, диалоги и субтитры на узбекском', 'Исполнитель в кадре не появляется', 'Каждый кадр делается с паспортом героя и локации, чтобы лица и места совпадали', 'Для отца — реальное фото'],
        en: ['A silent airport prologue, about 40 seconds, then the full song', 'Childhood, university, rejection, departure, return home', '16:9, dialogue and subtitles in Uzbek', 'The singer does not appear on screen', 'Every frame is made with character and location sheets so faces and places match', 'The father is a real photograph'],
        uz: ['Musiqasiz aeroport prologi, taxminan 40 soniya, keyin butun qo‘shiq', 'Bolalik, TDTU, rad javobi, ketish, uyga qaytish', '16:9, dialog va subtitrlar o‘zbek tilida', 'Ijrochi kadrda ko‘rinmaydi', 'Har bir kadr qahramon va joy pasporti bilan qilinadi, yuzlar va joylar mos bo‘lishi uchun', 'Ota uchun haqiqiy surat']
      },
      gallery: [
        { n: '1.1', src: 'img/bolam-dema/1.1.jpg', cap: { ru: 'Пролог: очередь на регистрацию, у взрослых чёрные повязки', en: 'Prologue: the check-in queue, adults in black blindfolds', uz: 'Prolog: ro‘yxatdan o‘tish navbati, kattalar ko‘zida qora bog‘ich' } },
        { n: '1.4', src: 'img/bolam-dema/1.4.jpg', cap: { ru: 'Ребёнок с флагом — единственный без повязки', en: 'The child with the flag is the only one without a blindfold', uz: 'Bayroqli bola — bog‘ichsiz yagona odam' } },
        { n: '1.5', src: 'img/bolam-dema/1.5-end.jpg', cap: { ru: 'Сквозь повязку пробивается свет, начинается песня', en: 'Light breaks through the blindfold and the song begins', uz: 'Bog‘ich orqali nur o‘tadi va qo‘shiq boshlanadi' } },
        { n: '2.2', src: 'img/bolam-dema/2.2.jpg', cap: { ru: 'Детство: футбол в андижанском селе', en: 'Childhood: football in an Andijan village', uz: 'Bolalik: Andijon qishlog‘ida futbol' } },
        { n: '2.3', src: 'img/bolam-dema/2.3.jpg', cap: { ru: 'Семейный ужин во дворе', en: 'Family dinner in the courtyard', uz: 'Hovlida oilaviy kechki ovqat' } },
        { n: '2.7', src: 'img/bolam-dema/2.7.jpg', cap: { ru: 'У ворот Ташкентского государственного транспортного университета', en: 'At the gates of Tashkent State Transport University', uz: 'Toshkent davlat transport universiteti darvozasi oldida' } },
        { n: '2.8', src: 'img/bolam-dema/2.8.jpg', cap: { ru: 'Выпускной', en: 'Graduation', uz: 'Bitiruv' } },
        { n: '2.9', src: 'img/bolam-dema/2.9.jpg', cap: { ru: 'Собеседование и отказ', en: 'The interview and the rejection', uz: 'Suhbat va rad javobi' } },
        { n: '3.1', src: 'img/bolam-dema/3.1.jpg', cap: { ru: 'После отказов он выходит на улицу…', en: 'After the rejections he walks out into the street…', uz: 'Rad javoblaridan keyin u ko‘chaga chiqadi…' } },
        { n: '3.1', src: 'img/bolam-dema/3.1-end.jpg', cap: { ru: '…и на его глазах появляется чёрная повязка', en: '…and a black blindfold appears over his eyes', uz: '…va uning ko‘zida qora bog‘ich paydo bo‘ladi' } },
        { n: '3.4', src: 'img/bolam-dema/3.4.jpg', cap: { ru: 'Друг уезжает', en: 'His friend leaves', uz: 'Do‘sti ketadi' } },
        { n: '3.5', src: 'img/bolam-dema/3.5.jpg', cap: { ru: 'Он говорит родителям, что тоже уезжает', en: 'He tells his parents he is leaving too', uz: 'U ota-onasiga o‘zi ham ketishini aytadi' } }
      ],
      links: [
        { url: 'https://claude.ai/artifact/8WfhmNUpqR6W6QhskfBBpA', label: { ru: 'Сценарий клипа', en: 'Music video script', uz: 'Klip ssenariysi' } },
        { url: 'https://claude.ai/artifact/PNFx6ySiskP93SUT2obopo', label: { ru: 'Раскадровка финала', en: 'Finale storyboard', uz: 'Final raskadrovkasi' } },
        { url: 'https://claude.ai/artifact/Rr4u1C2UyuL6Ve4sZXEFM6', label: { ru: 'Версия для руководства', en: 'Version for management', uz: 'Rahbariyat uchun versiya' } },
        { url: 'https://claude.ai/artifact/BDYqdurtd8XGtgTpsfCQVo', label: { ru: 'Кадры: паспорта и промпты', en: 'Shot list: reference sheets and prompts', uz: 'Kadrlar: pasportlar va promptlar' } }
      ],
      files: [
        { src: 'files/bolam-dema/Bolam_dema_Vatanim_meni_scenariy.pdf', name: 'Bolam_dema_Vatanim_meni_scenariy.pdf', label: { ru: 'Сценарий (PDF)', en: 'Script (PDF)', uz: 'Ssenariy (PDF)' }, note: { ru: 'Первая версия, на русском', en: 'First version, in Russian', uz: 'Birinchi versiya, rus tilida' } }
      ],
      tools: ['Claude', 'ChatGPT', 'Kling', 'syntx.ai'], related: 'yantoq'
    },
    {
      slug: 'artistbek', title: { ru: 'Artistbek — «Ҳаммаси яхшиликка»', en: 'Artistbek — “Hammasi yaxshilikka”', uz: 'Artistbek — «Hammasi yaxshilikka»' }, tab: 'creative', featured: true,
      status: { ru: 'Пилот: кадры готовы, видео в работе', en: 'Pilot: frames done, video in progress', uz: 'Pilot: kadrlar tayyor, video ustida ish ketmoqda' },
      short: { ru: 'YouTube-канал «What if?» на узбекском, полностью снятый ИИ, без камеры.', en: 'A “What if?” YouTube channel in Uzbek, made entirely with AI, no camera.', uz: 'O‘zbek tilidagi «What if?» YouTube kanali, to‘liq sun’iy intellekt bilan, kamerasiz.' },
      task: { ru: 'Необычные вопросы о мире для узбекоязычной аудитории, с английскими субтитрами и короткими версиями для Reels и Shorts.', en: 'Unusual questions about the world for an Uzbek-speaking audience, with English subtitles and short cuts for Reels and Shorts.', uz: 'O‘zbek tilidagi auditoriya uchun dunyo haqida g‘ayrioddiy savollar, inglizcha subtitrlar, Reels va Shorts uchun qisqa versiyalar.' },
      idea: { ru: '«Агар … бўлмаганида, нима бўларди?» Ведущий — молодой ташкентский художник Artistbek: каждый «What if?» начинается с мазка кисти, и картина оживает. Кинореализм прерывается смешными сюрреалистичными сценами с узбекским колоритом. В конце каждого видео звучит «Ҳаммаси яхшиликка», и зритель понимает, почему всё устроено к лучшему.', en: '“What would happen if … didn’t exist?” The host is Artistbek, a young painter from Tashkent: every “What if?” starts with a brushstroke, and the painting comes alive. Cinematic realism is broken by funny surreal scenes with Uzbek colour. Every episode ends with “Hammasi yaxshilikka” — it’s all for the best — and the viewer sees why.', uz: '«Agar … bo‘lmaganida, nima bo‘lardi?» Boshlovchi — toshkentlik yosh rassom Artistbek: har bir «What if?» mo‘yqalam zarbasidan boshlanadi va rasm jonlanadi. Kino-realizmni o‘zbekona ruhdagi kulgili syurreal sahnalar bo‘lib turadi. Har bir video «Hammasi yaxshilikka» bilan tugaydi va tomoshabin nega hammasi yaxshilikka ekanini tushunadi.' },
      result: { ru: 'Пилот «Что если бы не было белых медведей?»: сценарий на 6–7 минут из 10 сцен и план трёх Shorts готовы, все 38 кадров и 4 паспорта персонажей сгенерированы. Первый кадр оживлён в Hailuo как тест. Дальше — генерация остальных видео и озвучка.', en: 'Pilot “What if there were no polar bears?”: a 6–7 minute script in 10 scenes and a plan for three Shorts are ready; all 38 frames and 4 character sheets are generated. The first shot was animated in Hailuo as a test. Next: the remaining video clips and the voice-over.', uz: '«Oq ayiqlar bo‘lmaganida nima bo‘lardi?» pilot: 10 sahnali 6–7 daqiqalik ssenariy va uchta Shorts rejasi tayyor, 38 ta kadr va 4 ta qahramon pasporti yaratildi. Birinchi kadr sinov sifatida Hailuo’da jonlantirildi. Keyingi qadam — qolgan videolar va ovoz berish.' },
      facts: {
        ru: ['Путь эмоций: STOP → WOW → HMM → REALLY? → AHA! → THINK', 'Реализм с сюрреалистичным юмором: белый медведь в допи варит плов в Арктике', 'Атлас, архитектура, чай, узбекский юмор', 'Узбекский текст латиницей, английские субтитры', 'Длинное видео 6–7 минут + 3 Shorts/Reels по 30–50 секунд', 'Фирменный финал «Hammasi yaxshilikka» / “It’s all for the best.” без призыва подписаться'],
        en: ['Emotional arc: STOP → WOW → HMM → REALLY? → AHA! → THINK', 'Cinematic realism with surreal humour: a polar bear in a doppi cooking plov in the Arctic', 'Atlas silk, architecture, tea, Uzbek humour', 'Uzbek narration in Latin script, English subtitles', 'A 6–7 minute episode + 3 Shorts/Reels of 30–50 seconds', 'Signature ending “Hammasi yaxshilikka” / “It’s all for the best.”, no subscribe call'],
        uz: ['Hissiyot yo‘li: STOP → WOW → HMM → REALLY? → AHA! → THINK', 'Syurreal hazilli realizm: do‘ppili oq ayiq Arktikada osh damlaydi', 'Atlas, me’morchilik, choy, o‘zbekona hazil', 'O‘zbekcha matn lotin yozuvida, inglizcha subtitrlar', '6–7 daqiqalik video + 30–50 soniyalik 3 ta Shorts/Reels', 'Doimiy final «Hammasi yaxshilikka» / “It’s all for the best.”, obunaga chaqiriqsiz']
      },
      tools: ['Claude', 'ChatGPT', 'Hailuo'],
      video: {
        src: 'video/artistbek/1-1-hailuo-test.mp4', poster: 'img/artistbek/video-poster.jpg',
        title: { ru: 'Видео', en: 'Video', uz: 'Video' },
        cap: { ru: 'Кадр 1.1, тест оживления в Hailuo: рука стирает медведя с холста. Это первые секунды пилота; водяной знак есть, потому что тест сделан до покупки тарифа.', en: 'Shot 1.1, an animation test in Hailuo: a hand wipes the bear off the canvas. These are the pilot’s first seconds; the watermark is there because the test was made before buying a plan.', uz: '1.1-kadr, Hailuo’dagi jonlantirish sinovi: qo‘l ayiqni kartinadan o‘chiradi. Bu pilotning ilk soniyalari; suv belgisi bor, chunki sinov tarif sotib olinmasdan qilingan.' }
      },
      gallery: [
        { src: 'img/artistbek/1-1.jpg', n: '1.1 · STOP', cap: { ru: 'Крючок: Artistbek стирает белого медведя с холста', en: 'The hook: Artistbek wipes the polar bear off the canvas', uz: 'Ilmoq: Artistbek oq ayiqni kartinadan o‘chiradi' } },
        { src: 'img/artistbek/1-3.jpg', n: '1.3 · STOP', cap: { ru: 'Ведущий Artistbek в мастерской во дворе старого Ташкента', en: 'Host Artistbek in his courtyard studio in old Tashkent', uz: 'Boshlovchi Artistbek eski Toshkent hovlisidagi ustaxonasida' } },
        { src: 'img/artistbek/2-2.jpg', n: '2.2 · WOW', cap: { ru: 'Хозяин Арктики идёт прямо на камеру', en: 'The master of the Arctic walks straight at the camera', uz: 'Arktika xo‘jayini to‘g‘ri kameraga qarab keladi' } },
        { src: 'img/artistbek/4-3.jpg', n: '4.3 · ★', cap: { ru: 'Медведь в допи варит плов: остатки его добычи кормят песцов и чаек', en: 'The bear in a doppi cooks plov: its leftovers feed arctic foxes and gulls', uz: 'Do‘ppili ayiq osh damlaydi: uning o‘ljasi qoldig‘i tulkilar va chayqalarni boqadi' } },
        { src: 'img/artistbek/6-2.jpg', n: '6.2 · ★', cap: { ru: 'Без медведя льдина забита нерпами, как пляж Чарвака в июле', en: 'Without the bear, the ice floe is packed with seals like Charvak beach in July', uz: 'Ayiqsiz muz parchasi iyuldagi Chorvoq plyaji kabi tyulenlarga to‘la' } },
        { src: 'img/artistbek/7-2.jpg', n: '7.2 · REALLY?', cap: { ru: 'Сказка под виноградником: тень медведя на стене', en: 'A fairy tale under the grapevine: the bear’s shadow on the wall', uz: 'Tok ostidagi ertak: devorda ayiq soyasi' } },
        { src: 'img/artistbek/8-2.jpg', n: '8.2 · ★ AHA!', cap: { ru: 'Нарисованный лёд тает и стекает узором атласа', en: 'The painted ice melts and runs down as an atlas pattern', uz: 'Chizilgan muz erib, atlas naqshi bo‘lib oqadi' } },
        { src: 'img/artistbek/9-3.jpg', n: '9.3 · AHA!', cap: { ru: 'Корабли на сухом дне Арала: связь с Узбекистаном', en: 'Ships on the dry bed of the Aral Sea: the link to Uzbekistan', uz: 'Orolning qurigan tubidagi kemalar: O‘zbekistonga bog‘liqlik' } },
        { src: 'img/artistbek/10-2.jpg', n: '10.2 · ★ THINK', cap: { ru: 'Медведь возвращается на холст и танцует лазги', en: 'The bear is back on the canvas, dancing lazgi', uz: 'Ayiq kartinaga qaytib, lazgi raqsiga tushadi' } },
        { src: 'img/artistbek/10-4.jpg', n: '10.4 · THINK', cap: { ru: 'Тряпка и кисть на столе, тишина и «Hammasi yaxshilikka»', en: 'The cloth and the brush on the table, silence, then “Hammasi yaxshilikka”', uz: 'Stol ustida latta va mo‘yqalam, sukunat va «Hammasi yaxshilikka»' } }
      ],
      links: [
        { label: { ru: 'Сценарий пилота', en: 'Pilot script', uz: 'Pilot ssenariysi' }, url: 'https://claude.ai/artifact/PtJAbAhGvmUDivvZznGh6D', note: { ru: 'Claude Doc: таймлайн, раскадровка, звук, субтитры, монтаж', en: 'Claude Doc: timeline, storyboard, sound, subtitles, editing', uz: 'Claude Doc: taymlayn, raskadrovka, ovoz, subtitrlar, montaj' } },
        { label: { ru: 'Промпты для кадров', en: 'Frame prompts', uz: 'Kadrlar uchun promptlar' }, url: 'https://claude.ai/artifact/4tjEHZJSKL9u5SqegxdyWy', note: { ru: 'Claude Doc: промпт и движение для каждого кадра', en: 'Claude Doc: an image prompt and motion line for every shot', uz: 'Claude Doc: har bir kadr uchun prompt va harakat' } }
      ],
      files: [
        { src: 'files/artistbek/artistbek-pilot-script.pdf', name: 'artistbek-pilot-script.pdf', label: { ru: 'Сценарий пилота (PDF)', en: 'Pilot script (PDF)', uz: 'Pilot ssenariysi (PDF)' }, note: { ru: '19 страниц', en: '19 pages', uz: '19 bet' } },
        { src: 'files/artistbek/artistbek-pilot-prompts.pdf', name: 'artistbek-pilot-prompts.pdf', label: { ru: 'Промпты для кадров (PDF)', en: 'Frame prompts (PDF)', uz: 'Kadrlar uchun promptlar (PDF)' }, note: { ru: '13 страниц', en: '13 pages', uz: '13 bet' } },
        { src: 'files/artistbek/artistbek-pilot-frames.pdf', name: 'artistbek-pilot-frames.pdf', label: { ru: 'Все кадры пилота (PDF)', en: 'All pilot frames (PDF)', uz: 'Pilotning barcha kadrlari (PDF)' }, note: { ru: '4 паспорта + 38 кадров, 10 МБ', en: '4 character sheets + 38 frames, 10 MB', uz: '4 ta pasport + 38 ta kadr, 10 MB' } },
        { src: 'video/artistbek/1-1-hailuo-test.mp4', name: 'artistbek-1.1-hailuo-test.mp4', label: { ru: 'Тест видео 1.1 (MP4)', en: 'Video test 1.1 (MP4)', uz: '1.1 video sinovi (MP4)' }, note: { ru: '5 секунд, 2560×1440, 7 МБ', en: '5 seconds, 2560×1440, 7 MB', uz: '5 soniya, 2560×1440, 7 MB' } }
      ]
    },
    {
      slug: 'yantoq', title: { ru: 'Шоу-концерт «Yantoq»', en: '“Yantoq” show concert', uz: '«Yantoq» shou-konserti' }, tab: 'creative', featured: true,
      status: { ru: 'Сценарий · автор и ведущий', en: 'Script · author and host', uz: 'Ssenariy · muallif va boshlovchi' },
      short: { ru: '51 минута: стендап, скетч, игры с залом и финал с клипом «Bolam dema Vatanim meni».', en: '51 minutes: stand-up, a sketch, audience games and a finale with the “Bolam dema Vatanim meni” film.', uz: '51 daqiqa: stand-up, sketch, zal bilan o‘yinlar va «Bolam dema Vatanim meni» klipi bilan final.' },
      task: { ru: 'Поднять патриотический дух молодёжи и показать, что искренний труд ведёт к цели.', en: 'Lift young people’s patriotic spirit and show that sincere effort leads to the goal.', uz: 'Yoshlarda vatanparvarlik ruhini oshirish va chin dildan harakat maqsadga yetkazishini ko‘rsatish.' },
      idea: { ru: 'Сначала смех, потом смысл: шоу начинается со «случайно включённого» микрофона за сценой, а заканчивается клипом.', en: 'Laughter first, meaning second: the show opens with a “live by accident” backstage mic and ends with the film.', uz: 'Avval kulgi, keyin ma’no: shou sahna ortidagi «tasodifan yoqilgan» mikrofondan boshlanib, klip bilan tugaydi.' },
      result: { ru: 'Сценарий на узбекском из 9 номеров с таймингом и две игры: «Рубаи и газели Навои и Бабура» и «Кубик Рубика».', en: 'A 9-act script in Uzbek with timing, plus two games: “Navoi and Babur rubaiyat” and “Rubik’s Cube”.', uz: 'Vaqti belgilangan 9 chiqishli o‘zbekcha ssenariy va ikki o‘yin: «Navoiy va Bobur ruboiy va g‘azallaridan» hamda «Kubik Rubik».' },
      tools: ['Script', 'Stage'], related: 'bolam-dema'
    },
    {
      slug: 'halol-kadrlar', title: 'HALOL KADRLAR', tab: 'study', featured: true,
      status: { ru: 'Подан на конкурс ТГТрУ · дальше пилот', en: 'Submitted to the TSTU contest · pilot next', uz: 'TDTrU tanloviga topshirildi · keyingi qadam pilot' },
      short: { ru: '«Лавозимни сотиб бўлмайди» — должность нельзя купить. Сайт для честных конкурсов на должность, где балл комиссии нельзя тихо изменить.', en: '“Lavozimni sotib bo‘lmaydi” — a position can’t be bought. A website for fair job competitions where the committee’s score can’t be silently changed.', uz: '«Lavozimni sotib bo‘lmaydi». Lavozimga halol tanlov sayti: komissiya bahosini hech kim jimgina o‘zgartira olmaydi.' },
      task: { ru: 'Конкурс студенческих антикоррупционных проектов Ташкентского государственного транспортного университета (ТГТрУ). Цель — честный отбор на должность, в котором оценку комиссии нельзя незаметно подправить.', en: 'A student anti-corruption projects contest at Tashkent State Transport University (TSTU). The goal: fair selection for a position, where nobody can quietly adjust the committee’s score.', uz: 'Toshkent davlat transport universiteti (TDTrU) talabalarining korrupsiyaga qarshi loyihalari tanlovi. Maqsad — lavozimga halol tanlov, unda komissiya bahosini hech kim sezdirmasdan o‘zgartira olmaydi.' },
      idea: { ru: 'Комиссия видит код, а не имя. Состав комиссии выбирается проверяемой жеребьёвкой (commit-reveal). Каждый балл запечатывается цифровой цепочкой печатей SHA-256, поэтому любое изменение видно. Кандидат получает квитанцию и может подать апелляцию.', en: 'The committee sees a code, not a name. Committee members are picked by a verifiable lottery (commit-reveal). Every score is sealed with a SHA-256 seal chain, so any change shows. The candidate gets a receipt and can appeal.', uz: 'Komissiya ismni emas, kodni ko‘radi. Komissiya a’zolari tekshirsa bo‘ladigan qur’a bilan tanlanadi (commit-reveal). Har bir ball SHA-256 muhrlar zanjiri bilan muhrlanadi, shuning uchun har qanday o‘zgarish ko‘rinadi. Nomzod kvitansiya oladi va apellyatsiya bera oladi.' },
      result: { ru: 'Работающий сайт с ролями администратора, комиссии, кандидата и аудитора, две презентации для защиты, анимированная презентация и два видео. Проект подан на конкурс 2 декабря 2026 года; следующий шаг — пилот в ТГТрУ.', en: 'A working website with admin, committee, candidate and auditor roles, two defence decks, an animated presentation and two videos. Submitted to the contest on 2 December 2026; the next step is a pilot at TSTU.', uz: 'Administrator, komissiya, nomzod va auditor rollari bilan ishlaydigan sayt, himoya uchun ikki taqdimot, animatsion taqdimot va ikki video. Loyiha 2026-yil 2-dekabrda tanlovga topshirildi; keyingi qadam — TDTrU’da pilot.' },
      facts: {
        ru: ['Кандидаты показаны кодами, а не именами', 'Комиссия по проверяемой жеребьёвке (commit-reveal)', 'Каждый балл запечатан цепочкой SHA-256, подмена видна', 'Квитанция кандидату и апелляция', 'Роли: администратор, комиссия, кандидат, аудитор', 'Команда: Миркомилов Жавохирмирзо, Эгамбердиева Фотима', 'Моя роль: автор идеи и руководитель проекта; разработка и материалы сделаны с ИИ (Claude)'],
        en: ['Candidates appear as codes, not names', 'Committee chosen by a verifiable lottery (commit-reveal)', 'Every score sealed in a SHA-256 chain, tampering shows', 'A receipt for the candidate and an appeal', 'Roles: admin, committee, candidate, auditor', 'Team: Javokhirmirzo Mirkomilov, Fotima Egamberdiyeva', 'My role: idea author and project lead; development and materials made with AI (Claude)'],
        uz: ['Nomzodlar ism bilan emas, kod bilan ko‘rsatiladi', 'Komissiya tekshirsa bo‘ladigan qur’a bilan (commit-reveal)', 'Har bir ball SHA-256 zanjiri bilan muhrlanadi, o‘zgartirish ko‘rinadi', 'Nomzodga kvitansiya va apellyatsiya', 'Rollar: administrator, komissiya, nomzod, auditor', 'Jamoa: Mirkomilov Javoxirmirzo, Egamberdiyeva Fotima', 'Mening rolim: g‘oya muallifi va loyiha rahbari; dasturlash va materiallar sun’iy intellekt (Claude) bilan qilingan']
      },
      tools: ['Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL (Supabase)', 'Vercel', 'SHA-256', 'Claude'],
      links: [
        { label: { ru: 'Открыть сайт', en: 'Open the website', uz: 'Saytni ochish' }, url: 'https://halol-kadrlar.vercel.app' },
        { label: { ru: 'Код на GitHub', en: 'Code on GitHub', uz: 'GitHub’dagi kod' }, url: 'https://github.com/jokhacom/halol-kadrlar' },
        { label: { ru: 'Анимированная презентация · 15 слайдов', en: 'Animated presentation · 15 slides', uz: 'Animatsion taqdimot · 15 slayd' }, url: 'files/halol-kadrlar/halol-kadrlar-taqdimot.html', note: { ru: 'На узбекском; листается стрелками, F — во весь экран', en: 'In Uzbek; use arrow keys, F for full screen', uz: 'Strelkalar bilan varaqlanadi, F — to‘liq ekran' } }
      ],
      videos: [
        { title: { ru: 'Бизнес-ролик, 80 секунд (на узбекском)', en: 'Business pitch film, 80 seconds (in Uzbek)', uz: 'Biznes-rolik, 80 soniya' }, src: '/_blob/7cf78e973d0022f06809311d328050eb', poster: '/_blob/dc1cf19e1815b178aeeb48d2ed82ecc5' },
        { title: { ru: 'Видео-разбор сайта от А до Я, ≈8 минут (субтитры на узбекском)', en: 'Website walkthrough from A to Z, ≈8 minutes (Uzbek captions)', uz: 'Saytning A dan Z gacha video-tahlili, ≈8 daqiqa' }, src: '/_blob/9b334753c1d864fe059b858c9792a908', poster: '/_blob/b3d3c526ab34eb8f7e3fc2af96ae0162' }
      ],
      decks: [
        { title: { ru: 'Защита на конкурсе · 6 слайдов (на узбекском)', en: 'Contest defence · 6 slides (in Uzbek)', uz: 'Tanlovda himoya · 6 slayd' }, slides: ['/_blob/2c02301431dd771b38a91cbfc0fc9744', '/_blob/301388b6b095d3e1d2067531d12b2ee0', '/_blob/08bddbdbc237eeaa773b456dee45e504', '/_blob/530a1c5f9cfcad2007166a8ba1153922', '/_blob/74a6b5f47733550c8b9ad2f66d94142d', '/_blob/406f23bbab240b3121399a93d3a35d05'] },
        { title: { ru: 'Полная версия · 14 слайдов (на узбекском)', en: 'Full version · 14 slides (in Uzbek)', uz: 'To‘liq versiya · 14 slayd' }, slides: ['/_blob/37872bf9c1e97ac983a2e258c0a51a7f', '/_blob/f4d193e1aae8a0fd7a62f239cd29b58f', '/_blob/8d2d674541c7f57f0d385cb694b27069', '/_blob/876b7fd4a788b8835a1d42304c200a9a', '/_blob/9b28947dd8621c8c5fc831afd3a29b1d', '/_blob/7ab6b22e4de6563665b092cd7d5deb15', '/_blob/417d7d12fb892e4301846fd0f31e8387', '/_blob/d80f2b0b20eb2f06ed6e47cba48726cd', '/_blob/c11a1de2ea8efbb17967d5a70c536ef8', '/_blob/0f5aad6347674ac2af683aa36811e59f', '/_blob/af05bb936c2cc3f3f52e661cc703dbcd', '/_blob/d865cc227a13d36eab850275d52c4351', '/_blob/95bdfbaa3fbedb11fa473821116759d1', '/_blob/096fd51246b13c51c41fd1b4d7162188'] }
      ],
      galleryTitle: { ru: 'Экраны сайта', en: 'Website screens', uz: 'Sayt ekranlari' },
      gallery: [
        { src: '/_blob/9450928d3a36b097b1870033e0000448', cap: { ru: 'Главная страница', en: 'Home page', uz: 'Bosh sahifa' } },
        { src: '/_blob/cb9815b65d8a635bec397e93f54184d2', cap: { ru: 'Регистрация кандидата', en: 'Candidate sign-up', uz: 'Nomzod ro‘yxatdan o‘tishi' } },
        { src: '/_blob/d82b34431652c420983d9adcece064cc', cap: { ru: 'Кандидат получает код вместо имени', en: 'The candidate gets a code instead of a name', uz: 'Nomzod ism o‘rniga kod oladi' } },
        { src: '/_blob/210f1d475f72a96132694abc5f78a7b8', cap: { ru: 'Жеребьёвка комиссии с проверкой ключа', en: 'Committee lottery with a key check', uz: 'Kalit tekshiruvi bilan komissiya qur’asi' } },
        { src: '/_blob/c165494df4bb7138d86660c5763085f0', cap: { ru: 'Тест на время', en: 'Timed test', uz: 'Vaqtli test' } },
        { src: '/_blob/9480748612f3e735184ff0539c4c10fc', cap: { ru: 'Оценка собеседования запечатана', en: 'The interview score is sealed', uz: 'Suhbat bahosi muhrlangan' } },
        { src: '/_blob/ceaf509c12340c97c5e54ef6eb77477a', cap: { ru: 'Попытка изменить балл: нужна причина, изменение видно всем', en: 'Changing a score requires a reason and is visible to all', uz: 'Ballni o‘zgartirish: sabab majburiy, o‘zgarish hammaga ko‘rinadi' } },
        { src: '/_blob/8a6c3e837e0ea57b25a76c9b93f78a31', cap: { ru: 'Журнал изменений после печати', en: 'Changes after sealing', uz: 'Muhrdan keyingi o‘zgarishlar' } },
        { src: '/_blob/c8b2ae1760e6a72e51dda2c0c1159eac', cap: { ru: 'Квитанция кандидата', en: 'Candidate receipt', uz: 'Nomzod kvitansiyasi' } },
        { src: '/_blob/14bd531cefbe4248eb9d556bdabc326d', cap: { ru: 'Рейтинг считается автоматически', en: 'The ranking is calculated automatically', uz: 'Reyting avtomatik hisoblanadi' } },
        { src: '/_blob/db904030b0212d1d418ea064d0718018', cap: { ru: 'Ежедневный отпечаток цепочки печатей', en: 'Daily fingerprint of the seal chain', uz: 'Muhrlar zanjirining kunlik izi' } }
      ],
      files: [
        { src: '/_blob/f96d03364382208d6efdd910738bf63a', name: 'HALOL-KADRLAR-pitch.pdf', label: { ru: 'Защита · 6 слайдов (PDF)', en: 'Defence · 6 slides (PDF)', uz: 'Himoya · 6 slayd (PDF)' }, note: 'PDF · 1.2 MB' },
        { src: '/_blob/0ca01d3189be3c6f29004875ae957577', name: 'HALOL-KADRLAR-pitch.pptx', label: { ru: 'Защита · 6 слайдов (PowerPoint)', en: 'Defence · 6 slides (PowerPoint)', uz: 'Himoya · 6 slayd (PowerPoint)' }, note: 'PPTX · 2.6 MB' },
        { src: '/_blob/b123992fe36bafc069c7638f635fd4ea', name: 'HALOL-KADRLAR-pitch-14-slides.pdf', label: { ru: 'Полная версия · 14 слайдов (PDF)', en: 'Full version · 14 slides (PDF)', uz: 'To‘liq versiya · 14 slayd (PDF)' }, note: 'PDF · 2.1 MB' },
        { src: '/_blob/39460232b634498f48a62a014b6ed2ed', name: 'HALOL-KADRLAR-pitch-14-slides.pptx', label: { ru: 'Полная версия · 14 слайдов (PowerPoint)', en: 'Full version · 14 slides (PowerPoint)', uz: 'To‘liq versiya · 14 slayd (PowerPoint)' }, note: 'PPTX · 3.4 MB' },
        { src: 'files/halol-kadrlar/halol-kadrlar-taqdimot.html', name: 'halol-kadrlar-taqdimot.html', label: { ru: 'Анимированная презентация (работает офлайн)', en: 'Animated presentation (works offline)', uz: 'Animatsion taqdimot (oflayn ishlaydi)' }, note: 'HTML · 0.9 MB' },
        { src: '/_blob/7cf78e973d0022f06809311d328050eb', name: 'halol-kadrlar-biznes-uz.mp4', label: { ru: 'Бизнес-ролик, 80 секунд', en: 'Business pitch film, 80 seconds', uz: 'Biznes-rolik, 80 soniya' }, note: 'MP4 · 13.7 MB' },
        { src: '/_blob/9b334753c1d864fe059b858c9792a908', name: 'halol-kadrlar-video-uz.mp4', label: { ru: 'Видео-разбор сайта, ≈8 минут', en: 'Website walkthrough, ≈8 minutes', uz: 'Sayt video-tahlili, ≈8 daqiqa' }, note: 'MP4 · 28 MB' },
        { src: '/_blob/0ab93724b3a8be4af74a257f203ad978', name: 'verdikt-halol-kadrlar.md', label: { ru: 'Исследование и вердикт по проекту (на русском)', en: 'Project research and verdict (in Russian)', uz: 'Loyiha bo‘yicha tadqiqot va xulosa (rus tilida)' }, note: 'Markdown · 19 KB' }
      ],
      related: 'anti-corruption'
    },
    {
      slug: 'tstu-travel', title: 'TSTU Travel', tab: 'study', featured: true,
      status: { ru: 'Сайт работает · t2t.asia', en: 'Live · t2t.asia', uz: 'Sayt ishlayapti · t2t.asia' },
      short: { ru: 'Студенческое турагентство ТГТУ: сайт, 90-секундный фильм о Темуре, промо-ролики, презентации и печать, которые ведут зрителя к бронированию тура.', en: 'A student travel agency of the Tashkent transport university: a website, a 90-second film about Temur, promo videos, decks and print that lead the viewer to book a tour.', uz: 'TDTU talabalar turagentligi: sayt, Temur haqida 90 soniyalik film, promo-roliklar, taqdimotlar va bosma materiallar — barchasi tomoshabinni tur bron qilishga olib boradi.' },
      task: { ru: 'Сделать видео о сайте, которое приведёт посетителей и превратит их в клиентов, и дать сайту новый UX-дизайн.', en: 'Make a video about the website that brings visitors and turns them into clients, and give the site a new UX design.', uz: 'Saytga tashrif buyuruvchilarni olib keladigan va ularni mijozga aylantiradigan video yaratish hamda saytga yangi UX-dizayn berish.' },
      idea: { ru: 'Маршрут «По следам Тамерлана»: Темур показан не завоевателем, а полководцем и строителем. Фильм, билборды и сайт говорят одно: «Сомневаешься? Взгляни на наши творения!» Каждое видео заканчивается одним действием — выбрать тур.', en: 'The route “The Legacy of Temur” shows Temur not as a conqueror but as a commander and builder. The film, billboards and site share one line: “Doubt us? Look at what we built!” Every video ends with one action: choose a tour.', uz: '«Temur izidan» yo‘nalishi: Temur bosqinchi emas, sarkarda va bunyodkor sifatida ko‘rsatiladi. Film, bilbordlar va sayt bitta fikrni aytadi: «Qudratimizga shubha qilsang, biz qurgan imoratlarga boq!» Har bir video bitta harakat bilan tugaydi — turni tanlash.' },
      result: { ru: 'Сайт t2t.asia с фильмом, двумя пакетами по 3 дня и онлайн-бронированием; новый дизайн сайта агентства; фильм 90 с на русском и узбекском; промо 62 с, рилс 16 с, облёт сайта 14 с и юмористический фильм об услугах; презентации, 4 билборда, флаер, тур по Самарканду и паспорт маршрута. Ранее: UX-аудит, логотип «Купол в движении», сценарии «Kelajakka chipta», «Uchar gilam», «Ekranni suring».', en: 'The t2t.asia site with the film, two 3-day packages and online booking; a new design for the agency site; a 90 s film in Russian and Uzbek; a 62 s promo, a 16 s reel, a 14 s site fly-over and a comedy film about the services; decks, 4 billboards, a flyer, a Samarkand day tour and the route passport. Earlier: a UX audit, the “Dome in motion” logo, scripts for “Kelajakka chipta”, “Uchar gilam”, “Ekranni suring”.', uz: 'Film, 3 kunlik ikki paket va onlayn bron bilan t2t.asia sayti; agentlik saytining yangi dizayni; rus va o‘zbek tilida 90 soniyalik film; 62 soniyalik promo, 16 soniyalik rils, 14 soniyalik sayt bo‘ylab parvoz va xizmatlar haqida hajviy film; taqdimotlar, 4 ta bilbord, flayer, Samarqand bo‘ylab bir kunlik tur va yo‘nalish pasporti. Avvalroq: UX-audit, «Harakatdagi gumbaz» logotipi, «Kelajakka chipta», «Uchar gilam», «Ekranni suring» ssenariylari.' },
      facts: {
        ru: ['Фильм 90 с из 6 эпизодов, своя музыка, субтитры на русском и узбекском', 'Два пакета по 3 дня / 2 ночи: Самарканд + Шахрисабз и Ташкент + Бухара, можно соединить в 6 дней', 'Сайт на узбекском, русском и английском, светлая и тёмная тема, форма бронирования', 'Новый дизайн агентства: 360°-панорамы, живые сцены городов, переключатель валют', 'Все промо-ролики на узбекском, в 16:9 и 9:16', '«Звезда мастера»: луч за каждый город маршрута и именной сертификат'],
        en: ['A 90 s film in 6 episodes with its own score, subtitles in Russian and Uzbek', 'Two 3-day / 2-night packages: Samarkand + Shahrisabz and Tashkent + Bukhara, can be joined into 6 days', 'Site in Uzbek, Russian and English, light and dark themes, booking form', 'New agency design: 360° panoramas, living city scenes, a currency switcher', 'All promo videos in Uzbek, in 16:9 and 9:16', '“Master’s Star”: one ray for each city of the route and a personal certificate'],
        uz: ['6 epizoddan iborat 90 soniyalik film, o‘z musiqasi, rus va o‘zbek subtitrlari', '3 kun / 2 kechalik ikki paket: Samarqand + Shahrisabz va Toshkent + Buxoro, 6 kunga birlashtirish mumkin', 'Sayt o‘zbek, rus va ingliz tillarida, yorug‘ va qorong‘i mavzu, bron formasi', 'Agentlikning yangi dizayni: 360° panoramalar, shaharlarning jonli sahnalari, valyuta almashtirgich', 'Barcha promo-roliklar o‘zbek tilida, 16:9 va 9:16 formatda', '«Usta yulduzi»: yo‘nalishdagi har bir shahar uchun bitta nur va ismli sertifikat']
      },
      cover: 'img/tstu-travel/t2t/1.jpg',
      videos: [
        { src: { ru: '/_blob/2dfabdf265bc7bf8f48ba56d0c5cb20c', en: '/_blob/2dfabdf265bc7bf8f48ba56d0c5cb20c', uz: '/_blob/0a8eb1ffb4529086b9b858039806a420' }, poster: 'img/tstu-travel/v/temur-film-uz.jpg', title: { ru: 'Фильм «The Legacy of Temur», 90 с', en: '“The Legacy of Temur” film, 90 s', uz: '«The Legacy of Temur» filmi, 90 soniya' }, cap: { ru: 'Открывает сайт t2t.asia. Шесть эпизодов от рождения Темура до приглашения в путешествие. Русская версия с субтитрами; при узбекском языке сайта — узбекская.', en: 'It opens the t2t.asia site. Six episodes from Temur’s birth to the invitation to travel. Russian version with subtitles; the Uzbek page shows the Uzbek version.', uz: 't2t.asia saytini ochadi. Temurning tug‘ilishidan sayohatga taklifgacha olti epizod. O‘zbek tilidagi versiya, subtitrlar bilan.' } },
        { src: '/_blob/552628112b6868091d43ac1775e9f989', poster: 'img/tstu-travel/v/promo-62s.jpg', title: { ru: 'Промо сайта, 62 с', en: 'Site promo, 62 s', uz: 'Sayt promosi, 62 soniya' }, cap: { ru: 'Моушн-дизайн «модерн + история»: города, страницы сайта, курсы валют и финальная кнопка «Turni bron qilish». На узбекском.', en: 'Motion design, “modern meets history”: cities, site pages, currency rates and a final “Book a tour” button. In Uzbek.', uz: '«Zamonaviylik + tarix» moushn-dizayni: shaharlar, sayt sahifalari, valyuta kurslari va «Turni bron qilish» tugmasi.' } },
        { src: '/_blob/78a95e777f94cd036eefd959e765ed6e', poster: 'img/tstu-travel/v/humor-72s.jpg', title: { ru: 'Юмористический фильм об услугах, 72 с (превью)', en: 'Comedy film about the services, 72 s (preview)', uz: 'Xizmatlar haqida hajviy film, 72 soniya (prevyu)' }, cap: { ru: 'Герой сам собирает поездку в Самарканд: 47 вкладок, звонки и мама «Bolam, hal qildingmi?» — а потом всё находит в одном месте.', en: 'The hero plans a Samarkand trip on his own: 47 tabs, calls and his mum asking “Bolam, hal qildingmi?” — then finds everything in one place.', uz: 'Qahramon Samarqandga safarni o‘zi tashkil qiladi: 47 ta vkladka, qo‘ng‘iroqlar va onasining «Bolam, hal qildingmi?» savoli — keyin hammasini bir joyda topadi.' } },
        { src: '/_blob/549ca32dde65890a16e50b2cb87412ac', poster: 'img/tstu-travel/v/reels-16s.jpg', title: { ru: 'Рилс, 16 с, 9:16', en: 'Reel, 16 s, 9:16', uz: 'Rils, 16 soniya, 9:16' }, cap: { ru: 'Короткая версия промо для Instagram и Shorts.', en: 'A short cut of the promo for Instagram and Shorts.', uz: 'Instagram va Shorts uchun promoning qisqa versiyasi.' } },
        { src: '/_blob/0b390520917443081b3591785b4b6d4b', poster: 'img/tstu-travel/v/flyover-14s.jpg', title: { ru: 'Облёт сайта, 14 с', en: 'Site fly-over, 14 s', uz: 'Sayt bo‘ylab parvoz, 14 soniya' }, cap: { ru: '3D-пролёт камеры по страницам сайта.', en: 'A 3D camera flight through the site’s pages.', uz: 'Kameraning sayt sahifalari bo‘ylab 3D-parvozi.' } },
        { src: '/_blob/83992d77563442eacac53b7c072fbf37', poster: 'img/tstu-travel/v/promo-v3-46s.jpg', title: { ru: 'Первый промо-ролик, 46 с', en: 'First promo video, 46 s', uz: 'Birinchi promo-rolik, 46 soniya' }, cap: { ru: 'Первая версия видео о сайте, с которой начался проект.', en: 'The first video about the site, where the project began.', uz: 'Loyiha boshlangan sayt haqidagi birinchi video.' } }
      ],
      decks: [
        { title: { ru: 'Итоговая презентация (UZ)', en: 'Final presentation (UZ)', uz: 'Yakuniy taqdimot' }, slides: ['img/tstu-travel/deck-uz/s-1.jpg', 'img/tstu-travel/deck-uz/s-2.jpg', 'img/tstu-travel/deck-uz/s-3.jpg', 'img/tstu-travel/deck-uz/s-4.jpg', 'img/tstu-travel/deck-uz/s-5.jpg', 'img/tstu-travel/deck-uz/s-6.jpg', 'img/tstu-travel/deck-uz/s-7.jpg', 'img/tstu-travel/deck-uz/s-8.jpg', 'img/tstu-travel/deck-uz/s-9.jpg'] },
        { title: { ru: 'Презентация «По следам Тамерлана» (RU)', en: '“The Legacy of Temur” deck (RU)', uz: '«Temur izidan» taqdimoti (RU)' }, slides: ['img/tstu-travel/deck-ru/s-1.jpg', 'img/tstu-travel/deck-ru/s-2.jpg', 'img/tstu-travel/deck-ru/s-3.jpg', 'img/tstu-travel/deck-ru/s-4.jpg', 'img/tstu-travel/deck-ru/s-5.jpg', 'img/tstu-travel/deck-ru/s-6.jpg'] },
        { title: { ru: 'Сайт t2t.asia', en: 'The t2t.asia site', uz: 't2t.asia sayti' }, ar: '16/10', slides: [
          { src: 'img/tstu-travel/t2t/1.jpg', cap: { ru: 'Главный экран, светлая тема', en: 'Hero, light theme', uz: 'Bosh ekran, yorug‘ mavzu' } },
          { src: 'img/tstu-travel/t2t/2.jpg', cap: { ru: 'Тёмная тема', en: 'Dark theme', uz: 'Qorong‘i mavzu' } },
          { src: 'img/tstu-travel/t2t/3.jpg', cap: { ru: 'Фильм при первом входе', en: 'The film on first visit', uz: 'Birinchi kirishda film' } },
          { src: 'img/tstu-travel/t2t/4.jpg', cap: { ru: 'Оба пакета вместе', en: 'Both packages joined', uz: 'Ikki paket birga' } },
          { src: 'img/tstu-travel/t2t/5.jpg', cap: { ru: 'Программа по часам', en: 'Hour-by-hour programme', uz: 'Soatbay dastur' } },
          { src: 'img/tstu-travel/t2t/6.jpg', cap: { ru: 'Заявка на тур', en: 'Booking form', uz: 'Turga ariza' } },
          { src: 'img/tstu-travel/t2t/7.jpg', cap: { ru: 'Экран «Спасибо!»', en: '“Thank you!” screen', uz: '«Rahmat!» ekrani' } },
          { src: 'img/tstu-travel/t2t/8.jpg', cap: { ru: 'На телефоне', en: 'On a phone', uz: 'Telefonda' } }
        ] },
        { title: { ru: 'Новый дизайн сайта агентства', en: 'New agency site design', uz: 'Agentlik saytining yangi dizayni' }, ar: '16/10', slides: [
          { src: 'img/tstu-travel/nd/1.jpg', cap: { ru: 'Главная: город с фото и 360°', en: 'Home: a city with photo and 360°', uz: 'Bosh sahifa: foto va 360° bilan shahar' } },
          { src: 'img/tstu-travel/nd/2.jpg', cap: { ru: 'Главная, Ташкент', en: 'Home, Tashkent', uz: 'Bosh sahifa, Toshkent' } },
          { src: 'img/tstu-travel/nd/3.jpg', cap: { ru: 'Ночной режим', en: 'Night mode', uz: 'Tungi rejim' } },
          { src: 'img/tstu-travel/nd/4.jpg', cap: { ru: '360°-панорамы', en: '360° panoramas', uz: '360° panoramalar' } },
          { src: 'img/tstu-travel/nd/5.jpg', cap: { ru: 'Города Узбекистана', en: 'Cities of Uzbekistan', uz: 'O‘zbekiston shaharlari' } },
          { src: 'img/tstu-travel/nd/6.jpg', cap: { ru: 'Гиды', en: 'Guides', uz: 'Gidlar' } },
          { src: 'img/tstu-travel/nd/7.jpg', cap: { ru: 'Живые сцены: Бухара и Хива', en: 'Living scenes: Bukhara and Khiva', uz: 'Jonli sahnalar: Buxoro va Xiva' } },
          { src: 'img/tstu-travel/nd/8.jpg', cap: { ru: 'Живая галерея', en: 'Living gallery', uz: 'Jonli galereya' } },
          { src: 'img/tstu-travel/nd/9.jpg', cap: { ru: 'Окно бронирования', en: 'Booking window', uz: 'Bron oynasi' } }
        ] },
        { title: { ru: 'Билборды (UZ)', en: 'Billboards (UZ)', uz: 'Bilbordlar' }, ar: '2/1', slides: ['img/tstu-travel/bb/javoxir.jpg', 'img/tstu-travel/bb/madina.jpg', 'img/tstu-travel/bb/durdona.jpg', 'img/tstu-travel/bb/abdulaziz.jpg'] },
        { title: { ru: 'Флаер-трифолд с турами (UZ)', en: 'Tri-fold tour flyer (UZ)', uz: 'Turlar haqida uch buklamali flayer' }, ar: '303/216', slides: [
          { src: 'img/tstu-travel/flyer/s-1.jpg', cap: { ru: 'Снаружи', en: 'Outside', uz: 'Tashqi tomoni' } },
          { src: 'img/tstu-travel/flyer/s-2.jpg', cap: { ru: 'Внутри', en: 'Inside', uz: 'Ichki tomoni' } }
        ] },
        { title: { ru: 'Тур «Самарканд за один день»', en: '“Samarkand in one day” tour', uz: '«Bir kunda Samarqand» turi' }, ar: '210/297', slides: ['img/tstu-travel/sam/s-1.jpg', 'img/tstu-travel/sam/s-2.jpg'] }
      ],
      links: [
        { url: 'https://t2t.asia/', label: { ru: 'Сайт t2t.asia', en: 't2t.asia website', uz: 't2t.asia sayti' }, note: { ru: '«По следам Тамерлана»: фильм, пакеты, бронирование', en: '“The Legacy of Temur”: film, packages, booking', uz: '«Temur izidan»: film, paketlar, bron' } },
        { url: 'https://new-dizayn-ststu-travel.vercel.app/', label: { ru: 'Новый дизайн сайта агентства', en: 'New agency site design', uz: 'Agentlik saytining yangi dizayni' } }
      ],
      files: [
        { src: '/_blob/9d820f311438b5a406fbaa905c41e628', name: 'Temur_izidan_taqdimot_UZ.pdf', label: { ru: 'Итоговая презентация, UZ (PDF)', en: 'Final presentation, UZ (PDF)', uz: 'Yakuniy taqdimot (PDF)' }, note: { ru: '9 слайдов, 11 МБ', en: '9 slides, 11 MB', uz: '9 slayd, 11 MB' } },
        { src: '/_blob/e1a126d7f8e301c13d8fb56159659537', name: 'Po_sledam_Tamerlana_prezentaciya_RU.pdf', label: { ru: 'Презентация «По следам Тамерлана», RU (PDF)', en: '“The Legacy of Temur” deck, RU (PDF)', uz: '«Temur izidan» taqdimoti, RU (PDF)' }, note: { ru: '6 слайдов, 3 МБ', en: '6 slides, 3 MB', uz: '6 slayd, 3 MB' } },
        { src: '/_blob/43b3a17b24ef1a94da88ade0d16a656a', name: 'Pasport_marshruta_Po_sledam_Tamerlana.pdf', label: { ru: 'Паспорт маршрута (PDF)', en: 'Route passport (PDF)', uz: 'Yo‘nalish pasporti (PDF)' }, note: { ru: '15 страниц, на русском', en: '15 pages, in Russian', uz: '15 bet, rus tilida' } },
        { src: '/_blob/2bfff818c6f80246d7a343b84e8db2b0', name: 'Samarkand_1_den_tur.pdf', label: { ru: 'Тур «Самарканд за один день» (PDF)', en: '“Samarkand in one day” tour (PDF)', uz: '«Bir kunda Samarqand» turi (PDF)' }, note: { ru: 'A4, 2 страницы', en: 'A4, 2 pages', uz: 'A4, 2 bet' } },
        { src: '/_blob/d495485fcc58fbebae624d84cdf1b5c5', name: 'Trifold_tur_paketlari_UZ_A4.pdf', label: { ru: 'Флаер-трифолд для печати (PDF)', en: 'Tri-fold flyer for print (PDF)', uz: 'Chop etish uchun flayer (PDF)' }, note: { ru: 'A4 + 3 мм вылеты', en: 'A4 + 3 mm bleed', uz: 'A4 + 3 mm' } },
        { src: '/_blob/9182187d30eb2e04bd82100d201a2dd1', name: 'Billboardlar_UZ_4ta.pdf', label: { ru: '4 билборда (PDF)', en: '4 billboards (PDF)', uz: '4 ta bilbord (PDF)' }, note: { ru: '6×4 и 6×3 м', en: '6×4 and 6×3 m', uz: '6×4 va 6×3 m' } }
      ],
      _prev: {
      status: { ru: 'Бренд, сайт, реклама', en: 'Brand, website, ads', uz: 'Brend, sayt, reklama' },
      short: { ru: 'Туристический бренд, связанный с ТГТУ: от логотипа до рекламных роликов.', en: 'A travel brand tied to the Tashkent transport university, from logo to ad films.', uz: 'TDTU bilan bog‘liq turistik brend: logotipdan reklama roliklarigacha.' },
      result: { ru: 'Сайт с 360°-панорамами, отелями, транспортом и гидами; UX-аудит и редизайн главной; логотип «Купол в движении»; сценарии роликов «Kelajakka chipta», «Uchar gilam», «Ekranni suring» и юмористического фильма об услугах.', en: 'A website with 360° panoramas, hotels, transport and guides; a UX audit and homepage redesign; the “Dome in motion” logo; scripts for the ads “Kelajakka chipta”, “Uchar gilam”, “Ekranni suring” and a comedy short about the services.', uz: '360° panoramalar, mehmonxonalar, transport va gidlar bilan sayt; UX-audit va bosh sahifa redizayni; «Harakatdagi gumbaz» logotipi; «Kelajakka chipta», «Uchar gilam», «Ekranni suring» roliklari va xizmatlar haqida hajviy film ssenariylari.' },
      tools: ['Web', 'UX', 'Logo', 'Video scripts'] },
      tools: ['Web', 'UX', 'Vercel', 'Motion', 'Video', 'Print', 'Claude']
    },
    {
      slug: 'gco-trainer', title: { ru: 'Тренажёр знаний ГЦО', en: 'Knowledge Trainer', uz: 'Bilim trenajyori' }, tab: 'work', featured: true,
      status: { ru: 'AVO Bank', en: 'AVO Bank', uz: 'AVO Bank' },
      short: { ru: 'Проект обучения сотрудников цифрового обслуживания банка.', en: 'A training project for the bank’s digital service team.', uz: 'Bankning raqamli xizmat xodimlari uchun o‘qitish loyihasi.' },
      result: { ru: 'Презентация-кейс, премиум-функции, промо-видео и слайды для LinkedIn.', en: 'A case presentation, premium features, a promo video and LinkedIn slides.', uz: 'Keys-taqdimot, premium funksiyalar, promo-video va LinkedIn uchun slaydlar.' },
      tools: ['Learning', 'Video', 'LinkedIn']
    },
    {
      slug: 'studturizm-2026', title: 'СТУДТУРИЗМ 2026', tab: 'study', featured: true, cover: 'img/studturizm-2026/cover.jpg',
      status: { ru: 'Мини-фильм · 1:55 · Full HD', en: 'Short film · 1:55 · Full HD', uz: 'Mini-film · 1:55 · Full HD' },
      short: { ru: 'Кинематографический мини-фильм о том, как команда ТГТУ представила Узбекистан на международном форуме «Студтуризм — 2026» в Калининграде.', en: 'A cinematic short film about the Tashkent transport university team representing Uzbekistan at the international Studturizm 2026 forum in Kaliningrad.', uz: 'TDTU jamoasi Kaliningraddagi «Studturizm — 2026» xalqaro forumida O‘zbekiston nomidan qatnashgani haqida kinematografik mini-film.' },
      task: { ru: 'Сделать из фото и видео с форума не отчёт, а эмоциональный фильм на 1,5–2 минуты: путешествие, международная дружба, командная работа и гордость за Узбекистан и университет. Субтитры на узбекском (латиница).', en: 'Turn photos and videos from the forum into an emotional 1.5–2 minute film rather than a report: the journey, international friendship, teamwork and pride in Uzbekistan and the university. Subtitles in Uzbek (Latin).', uz: 'Forumdagi foto va videolardan hisobot emas, 1,5–2 daqiqalik ta’sirli film yaratish: sayohat, xalqaro do‘stlik, jamoaviy ish, O‘zbekiston va universitet bilan faxr. Subtitrlar o‘zbek tilida (lotin).' },
      idea: { ru: 'Одна история в 9 эпизодах по моему сценарию: от первого шага в аэропорту Ташкента до «Rahmat!». Перелёт идёт анимированной картой Ташкент → Санкт-Петербург → Калининград, пять стран сходятся в одну команду, а кульминация — презентация маршрута «Doʻstlik kodi», сайт которого мы разработали.', en: 'One story in 9 episodes from my script, from the first step at Tashkent airport to “Rahmat!”. The flight is an animated map Tashkent → St Petersburg → Kaliningrad, five countries merge into one team, and the climax is the presentation of the “Doʻstlik kodi” route, whose website we built.', uz: 'Mening ssenariyim bo‘yicha 9 epizodli yagona hikoya: Toshkent aeroportidagi birinchi qadamdan «Rahmat!»gacha. Parvoz Toshkent → Sankt-Peterburg → Kaliningrad animatsion xaritasida, besh davlat bir jamoaga birlashadi, kulminatsiya esa saytini biz ishlab chiqqan «Doʻstlik kodi» marshruti taqdimoti.' },
      result: { ru: 'Фильм 1:55 в Full HD прошёл пять версий правок и подготовлен для публикации в канале: версии 1080p и 720p с обложкой команды. Строка «biz ishlab chiqdik» о сайте маршрута выделена золотом. Голос будет добавлен позже.', en: 'The 1:55 Full HD film went through five rounds of edits and is ready for the channel: 1080p and 720p versions with the team cover. The line “biz ishlab chiqdik” about the route website is set in gold. Voice-over will be added later.', uz: '1:55 lik Full HD film besh marta tahrirdan o‘tdi va kanalga tayyorlandi: jamoa muqovasi bilan 1080p va 720p versiyalar. Marshrut sayti haqidagi «biz ishlab chiqdik» qatori oltin rangda ajratilgan. Ovoz keyinroq qo‘shiladi.' },
      facts: {
        ru: ['9 эпизодов: путь, перелёт, прибытие, открытие, университет, командная работа, презентация, оценка, финал', 'Анимированная карта: 4 189 км, Ташкент → Санкт-Петербург → Калининград', 'Пять стран в одной команде: Узбекистан, Казахстан, Кыргызстан, Таджикистан, Армения', 'Оригинальная музыка: дутар, дойра и най на электронном бите, монтаж в такт', 'Переход через рамку Гвардейска, стоп-кадры с юмором, живой звук зала', 'Субтитры на узбекской латинице, 1920×1080, 25 к/с', 'Также в проекте: серия билбордов с национальными орнаментами'],
        en: ['9 episodes: journey, flight, arrival, opening, university, teamwork, presentation, evaluation, finale', 'Animated map: 4,189 km, Tashkent → St Petersburg → Kaliningrad', 'Five countries, one team: Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan, Armenia', 'Original score: dutar, doira and nay over an electronic beat, cut to the rhythm', 'A transition through the Gvardeysk frame, funny freeze frames, live hall sound', 'Uzbek Latin subtitles, 1920×1080, 25 fps', 'Also in the project: a billboard series with national ornaments'],
        uz: ['9 epizod: yo‘l, parvoz, yetib kelish, ochilish, universitet, jamoaviy ish, taqdimot, baho, final', 'Animatsion xarita: 4 189 km, Toshkent → Sankt-Peterburg → Kaliningrad', 'Besh davlat — bir jamoa: O‘zbekiston, Qozog‘iston, Qirg‘iziston, Tojikiston, Armaniston', 'Original musiqa: elektron bit ustida dutor, doira va nay, montaj ritmga mos', 'Gvardeysk ramkasi orqali o‘tish, hazilli stop-kadrlar, zalning jonli ovozi', 'O‘zbek lotin subtitrlari, 1920×1080, 25 kadr/s', 'Loyihada yana: milliy naqshli bilbordlar turkumi']
      },
      tools: ['Script', 'Claude', 'FFmpeg', 'Motion', 'Billboards', 'Ornament'], related: 'friendship-code',
      video: { src: 'video/studturizm-2026/studturizm-2026-film-1080p.mp4', poster: 'img/studturizm-2026/cover.jpg', title: { ru: 'Фильм', en: 'The film', uz: 'Film' }, cap: { ru: '«Студтуризм — 2026», 1:55, без закадрового голоса', en: '“Studturizm 2026”, 1:55, no voice-over yet', uz: '«Studturizm — 2026», 1:55, ovozsiz versiya' } },
      gallery: [
        { src: 'img/studturizm-2026/still-01.jpg', cap: { ru: 'Ташкент, начало пути', en: 'Tashkent, the start', uz: 'Toshkent, yo‘l boshi' } },
        { src: 'img/studturizm-2026/still-02.jpg', cap: { ru: 'Стоп-кадр «Yoʻlga tayyor!»', en: '“Yoʻlga tayyor!” freeze frame', uz: '«Yoʻlga tayyor!» stop-kadri' } },
        { src: 'img/studturizm-2026/still-03.jpg', cap: { ru: 'Карта перелёта, 4 189 км', en: 'Flight map, 4,189 km', uz: 'Parvoz xaritasi, 4 189 km' } },
        { src: 'img/studturizm-2026/still-04.jpg', cap: { ru: 'Рамка Гвардейска', en: 'The Gvardeysk frame', uz: 'Gvardeysk ramkasi' } },
        { src: 'img/studturizm-2026/still-05.jpg', cap: { ru: 'Открытие форума', en: 'Forum opening', uz: 'Forum ochilishi' } },
        { src: 'img/studturizm-2026/still-06.jpg', cap: { ru: 'Делегации с флагами', en: 'Delegations with flags', uz: 'Bayroqli delegatsiyalar' } },
        { src: 'img/studturizm-2026/still-07.jpg', cap: { ru: 'Пять стран — одна команда', en: 'Five countries, one team', uz: 'Besh davlat — bir jamoa' } },
        { src: 'img/studturizm-2026/still-08.jpg', cap: { ru: 'Командная работа', en: 'Teamwork', uz: 'Jamoaviy ish' } },
        { src: 'img/studturizm-2026/still-09.jpg', cap: { ru: '«Сайт маршрута разработали мы»', en: '“We built the route website”', uz: '«Marshrut saytini biz ishlab chiqdik»' } },
        { src: 'img/studturizm-2026/still-10.jpg', cap: { ru: 'Стоп-кадр «Biz uddaladik!»', en: '“Biz uddaladik!” freeze frame', uz: '«Biz uddaladik!» stop-kadri' } },
        { src: 'img/studturizm-2026/still-11.jpg', cap: { ru: 'Финал', en: 'Finale', uz: 'Final' } }
      ],
      links: [
        { label: { ru: 'Режиссёрский план', en: 'Director’s plan', uz: 'Rejissyorlik rejasi' }, url: 'https://claude.ai/artifact/YDd7HqVNLRjar6c9ecBgXm', note: { ru: 'Документ', en: 'Document', uz: 'Hujjat' } }
      ],
      files: [
        { src: 'video/studturizm-2026/studturizm-2026-film-1080p.mp4', name: 'Studturizm_2026_film_1080p.mp4', label: { ru: 'Фильм, 1080p (MP4)', en: 'Film, 1080p (MP4)', uz: 'Film, 1080p (MP4)' }, note: { ru: '1:55, 31 МБ', en: '1:55, 31 MB', uz: '1:55, 31 MB' } },
        { src: 'files/studturizm-2026/Studturizm_2026_oblozhka.jpg', name: 'Studturizm_2026_oblozhka.jpg', label: { ru: 'Обложка (JPG)', en: 'Cover (JPG)', uz: 'Muqova (JPG)' }, note: { ru: '1920×1080', en: '1920×1080', uz: '1920×1080' } },
        { src: 'files/studturizm-2026/TDTU_komanda_Studturizm_2026.jpg', name: 'TDTU_komanda_Studturizm_2026.jpg', label: { ru: 'Фото команды (JPG)', en: 'Team photo (JPG)', uz: 'Jamoa surati (JPG)' }, note: { ru: '6000×4000, с цветокоррекцией фильма', en: '6000×4000, graded like the film', uz: '6000×4000, film rang korreksiyasi bilan' } }
      ]
    },
    {
      slug: 'men-turoperatorman', title: { ru: 'Я туроператор: Ташкент за одну пересадку', en: 'I Am a Tour Operator: Tashkent in One Layover', uz: 'Men turoperatorman: bitta tranzitda Toshkent' }, tab: 'study', featured: true,
      status: { ru: 'Учебный проект · черновик этапов 1–3', en: 'Study project · draft of stages 1–3', uz: 'O‘quv loyihasi · 1–3-bosqichlar qoralamasi' },
      short: { ru: 'Однодневный тур по Ташкенту для транзитных пассажиров аэропорта имени Ислама Каримова: один маршрут, два продукта.', en: 'A one-day Tashkent tour for transit passengers at Islam Karimov airport: one route, two products.', uz: 'Islom Karimov nomidagi aeroportning tranzit yo‘lovchilari uchun Toshkent bo‘ylab bir kunlik tur: bitta yo‘nalish, ikki mahsulot.' },
      task: { ru: 'Задание «Men turoperatorman» по курсу «Управление туризмом на транспорте»: из маршрута «Ташкент, 1 день» сделать два тура, которые реально можно продать, — для семьи с детьми на пересадке 10–14 часов и для бизнес-путешественника в транзите.', en: 'The “Men turoperatorman” assignment for the Tourism Management in Transport course: turn the “Tashkent, 1 day” route into two sellable tours, one for a family with children on a 10–14 hour layover and one for a business traveller in transit.', uz: '«Transportda turizmni boshqarish» fanidan «Men turoperatorman» topshirig‘i: «Toshkent shahri, 1 kun» yo‘nalishidan ikki xil, haqiqatda sotsa bo‘ladigan tur yaratish — 10–14 soat kutadigan bolali oila va tranzitdagi biznes sayohatchi uchun.' },
      idea: { ru: 'Превратить ожидание в путешествие. Семье — «Ташкент — 12-часовое приключение» под девизом «Не ожидание, а приключение!»: номер для отдыха, метро, плов и Magic City. Бизнесу — «Tashkent Express» под девизом «Six hours. One city. Zero stress.»: fast-track, машина с Wi-Fi, гид на английском и бизнес-ланч в Tashkent City. В обоих турах возвращение в аэропорт за 3 часа до вылета.', en: 'Turn the wait into a trip. For families, “Tashkent — a 12-hour adventure”, with the slogan “Not a wait, an adventure!”: a day-use room, the metro, plov and Magic City. For business, “Tashkent Express”: “Six hours. One city. Zero stress.” — fast-track, a car with Wi-Fi, an English-speaking guide and a business lunch in Tashkent City. Both tours bring guests back to the airport 3 hours before departure.', uz: 'Kutishni sayohatga aylantirish. Oila uchun «Toshkent — 12 soatlik sarguzasht», shiori «Kutish emas — sarguzasht!»: dam olish xonasi, metro, palov va Magic City. Biznes uchun «Tashkent Express»: «6 soat. Bitta shahar. Nol stress.» — fast-track, Wi-Fi’li avtomobil, ingliz tilidagi gid va Tashkent City’da biznes-lanch. Ikkala turda ham aeroportga uchishdan 3 soat oldin qaytiladi.' },
      result: { ru: 'Черновик этапов 1–3: ресурсы и транспорт, два портрета клиента, почасовые программы, обоснование транспорта, тексты афиш, Excel-калькулятор с точкой безубыточности и опрос в Google Forms, который создаётся скриптом. Цены в калькуляторе пока оценочные и ещё должны быть проверены по источникам.', en: 'A draft of stages 1–3: resources and transport, two client portraits, hour-by-hour programmes, the transport rationale, poster copy, an Excel calculator with a break-even point and a Google Forms survey generated by a script. Prices in the calculator are estimates that still need to be checked against sources.', uz: '1–3-bosqichlar qoralamasi: resurslar va transport, ikki mijoz portreti, soatma-soat dasturlar, transport tanlovi asoslanishi, afisha matnlari, zararsizlik nuqtasi bilan Excel kalkulyator va skript orqali yaratiladigan Google Forms so‘rovnomasi. Kalkulyatordagi narxlar hozircha taxminiy, ularni manbalar bilan tekshirish kerak.' },
      facts: {
        ru: ['Семейный тур — группа 4–8 человек на микроавтобусе с детскими креслами; бизнес-тур — 1–3 человека на седане бизнес-класса', '9 мест Ташкента с оценкой для каждого сегмента: Хазрати Имам, Чорсу, сквер Амира Темура, метро, Центр плова, Magic City, Tashkent City, мечеть Минор, Музей прикладного искусства', 'Калькулятор: меняешь размер группы — пересчитываются цена, прибыль и точка безубыточности, есть график', 'Опрос из 11 вопросов с фильтром «летали ли вы с пересадкой», версии на русском и узбекском', 'Три проблемы и решения: о выходе в город не знают, мешает багаж, страшно опоздать на рейс', 'Афиши: «12 soat aeroportdami? Toshkent sizni kutmoqda!» и «Long layover? Make it count.»'],
        en: ['Family tour: a group of 4–8 in a minibus with child seats; business tour: 1–3 people in a business-class sedan', '9 Tashkent sites rated for each segment: Hazrati Imam, Chorsu, Amir Temur Square, the metro, the Plov Centre, Magic City, Tashkent City, Minor Mosque, the Museum of Applied Arts', 'Calculator: change the group size and price, profit and break-even recalculate, with a chart', 'An 11-question survey with a “have you ever flown with a layover?” filter, in Russian and Uzbek', 'Three problems and solutions: people don’t know they can leave the airport, luggage gets in the way, fear of missing the flight', 'Posters: “12 soat aeroportdami? Toshkent sizni kutmoqda!” and “Long layover? Make it count.”'],
        uz: ['Oila turi — bolalar kreslosi bor mikroavtobusda 4–8 kishilik guruh; biznes turi — biznes-klass avtomobilda 1–3 kishi', 'Har bir segment uchun baholangan 9 ta joy: Hazrati Imom, Chorsu, Amir Temur xiyoboni, metro, Palov markazi, Magic City, Tashkent City, Minor masjidi, Amaliy san’at muzeyi', 'Kalkulyator: guruh soni o‘zgarsa narx, foyda va zararsizlik nuqtasi qayta hisoblanadi, grafik bor', '«Tranzitda uchganmisiz?» filtri bilan 11 savollik so‘rovnoma, rus va o‘zbek tillarida', 'Uch muammo va yechim: shaharga chiqish mumkinligini bilishmaydi, bagaj xalaqit beradi, reysga kechikish xavfi', 'Afishalar: «12 soat aeroportdami? Toshkent sizni kutmoqda!» va «Long layover? Make it count.»']
      },
      tools: ['Excel', 'Google Forms', 'Apps Script', 'Claude'],
      files: [
        { src: '/_blob/e8921b22340eb398f20b090b9175869e', name: 'Men_turoperatorman_Toshkent_tranzit_qoralama.docx', label: { ru: 'Черновик проекта (DOCX)', en: 'Project draft (DOCX)', uz: 'Loyiha qoralamasi (DOCX)' }, note: { ru: 'Этапы 1–3, на узбекском', en: 'Stages 1–3, in Uzbek', uz: '1–3-bosqichlar, o‘zbek tilida' } },
        { src: '/_blob/259948b7d95525360e0c097bd747e3cc', name: 'Narx_kalkulyatori_Toshkent_tranzit.xlsx', label: { ru: 'Калькулятор цены (XLSX)', en: 'Price calculator (XLSX)', uz: 'Narx kalkulyatori (XLSX)' }, note: { ru: 'Два тура, точка безубыточности; цены оценочные', en: 'Two tours, break-even point; prices are estimates', uz: 'Ikki tur, zararsizlik nuqtasi; narxlar taxminiy' } },
        { src: 'files/men-turoperatorman/google_forms_skript_ru.gs.txt', name: 'google_forms_skript_ru.gs', label: { ru: 'Скрипт опроса Google Forms, RU', en: 'Google Forms survey script, RU', uz: 'Google Forms so‘rovnoma skripti, RU' }, note: { ru: 'Apps Script, с вопросом-фильтром', en: 'Apps Script, with a filter question', uz: 'Apps Script, filtr savoli bilan' } },
        { src: 'files/men-turoperatorman/google_forms_skript_uz.gs.txt', name: 'google_forms_skript_uz.gs', label: { ru: 'Скрипт опроса Google Forms, UZ', en: 'Google Forms survey script, UZ', uz: 'Google Forms so‘rovnoma skripti, UZ' }, note: { ru: 'Apps Script', en: 'Apps Script', uz: 'Apps Script' } }
      ]
    },
    { slug: 'gco-onboarding', title: { ru: 'Добро пожаловать в ГЦО', en: 'Welcome to the team', uz: 'Jamoaga xush kelibsiz' }, tab: 'work', featured: true,
      status: { ru: 'AVO Bank', en: 'AVO Bank', uz: 'AVO Bank' },
      result: { ru: 'Презентация, с которой новый сотрудник группы цифрового обслуживания начинает первый день.', en: 'The deck a new member of the Digital Service Group starts their first day with.', uz: 'Raqamli xizmat guruhining yangi xodimi birinchi kunini boshlaydigan taqdimot.' },
      short: { ru: 'Онбординг-презентация для новых сотрудников AVO Bank.', en: 'An onboarding deck for new AVO Bank employees.', uz: 'AVO Bank yangi xodimlari uchun onbording taqdimoti.' } },
    { slug: 'reviews', title: { ru: 'Отзывы и обращения', en: 'Reviews and requests', uz: 'Sharhlar va murojaatlar' }, tab: 'work', featured: true,
      status: { ru: 'AVO Bank', en: 'AVO Bank', uz: 'AVO Bank' },
      result: { ru: 'Инструкции, по которым группа отвечает клиентам в App Store, Play Console и Instagram, и разбор обращений «Bankda Nima Gap?».', en: 'Guides the team uses to answer customers on the App Store, Play Console and Instagram, plus a review of “Bankda Nima Gap?” requests.', uz: 'Guruh App Store, Play Console va Instagram’da mijozlarga javob beradigan yo‘riqnomalar hamda «Bankda Nima Gap?» murojaatlari tahlili.' },
      short: { ru: 'Инструкции для ответов в App Store, Play Console и Instagram; разбор «Bankda Nima Gap?».', en: 'Reply guides for App Store, Play Console and Instagram; a “Bankda Nima Gap?” review.', uz: 'App Store, Play Console va Instagram’da javob berish yo‘riqnomalari; «Bankda Nima Gap?» tahlili.' } },
    { slug: 'chatbot', title: { ru: 'Чат-бот банка', en: 'Bank chatbot', uz: 'Bank chat-boti' }, tab: 'work', featured: true,
      status: { ru: 'AVO Bank', en: 'AVO Bank', uz: 'AVO Bank' },
      result: { ru: 'Тексты ответов чат-бота на двух языках.', en: 'The chatbot’s replies, written in two languages.', uz: 'Chat-bot javoblari ikki tilda.' },
      short: { ru: 'Тексты чат-бота на русском и узбекском.', en: 'Chatbot copy in Russian and Uzbek.', uz: 'Chat-bot matnlari rus va o‘zbek tillarida.' } },
    { slug: 'tstu-identity', title: { ru: 'Айдентика ТГТУ', en: 'University identity', uz: 'TDTU identikasi' }, tab: 'study',
      short: { ru: 'Эмблема университета и двуязычная визитка с QR-кодом.', en: 'A university emblem and a bilingual business card with a QR code.', uz: 'Universitet emblemasi va QR-kodli ikki tilli vizitka.' } },
    { slug: 'anti-corruption', title: { ru: 'Мировой опыт борьбы с коррупцией', en: 'Fighting corruption worldwide', uz: 'Korrupsiyaga qarshi kurash: jahon tajribasi' }, tab: 'study',
      short: { ru: 'Презентация на русском и узбекском.', en: 'A presentation in Russian and Uzbek.', uz: 'Rus va o‘zbek tillaridagi taqdimot.' } },
    { slug: 'pm-planning', title: { ru: 'Планирование в управлении проектами', en: 'Planning in project management', uz: 'Loyihalarni boshqarishda rejalashtirish' }, tab: 'study',
      short: { ru: 'Учебная презентация, группа MRA.', en: 'A study presentation, MRA group.', uz: 'O‘quv taqdimoti, MRA guruhi.' } },
    { slug: 'variance', title: { ru: 'Вариация и дисперсионный анализ', en: 'Variation and ANOVA', uz: 'Variatsiya va dispersion tahlil' }, tab: 'study',
      short: { ru: 'Учебная презентация, группа MRA.', en: 'A study presentation, MRA group.', uz: 'O‘quv taqdimoti, MRA guruhi.' } },
    { slug: 'segmentation', title: { ru: 'Ошибки сегментации рынка', en: 'Market segmentation mistakes', uz: 'Bozor segmentatsiyasi xatolari' }, tab: 'study',
      short: { ru: 'Аналитический разбор.', en: 'An analytical review.', uz: 'Tahliliy sharh.' } }
  ]
};

window.UI = {
  ru: {
    menu: 'Меню', close: 'Закрыть', work: 'Работы', about: 'Обо мне', contact: 'Контакт', home: 'Главная',
    hover: 'наведите', manifestoTr: 'Ты не как все.', finaleTr: 'Всё к лучшему.', finaleNote: 'Фирменная фраза моего канала Artistbek',
    scroll: 'Вниз', aboutLabel: 'Кто я',
    aboutText: 'Я руковожу группой цифрового обслуживания в AVO Bank и учусь в Ташкентском государственном транспортном университете на маркетинге (автомобильный транспорт). Я не дизайнер и не айтишник. Всё, что вы здесь видите, я придумал сам и сделал вместе с ИИ — Claude. Моё умение — превращать идею в результат с помощью ИИ.',
    skills: ['Идея — моя', 'Постановка задачи — моя', 'Исполнение — вместе с ИИ', 'Учёба', 'Работа', 'Творчество'],
    worldsTitle: 'Работы', roleLine: 'Идея и постановка — мои · исполнение — с ИИ (Claude)', all: 'Все', featuredTitle: 'Главные истории', indexTitle: 'Все проекты',
    task: 'Задача', idea: 'Идея', result: 'Результат', scene: 'Сцена', facts: 'Что внутри', tools: 'Инструменты',
    open: 'Смотреть кейс', next: 'Следующий кейс', back: 'Все работы', related: 'Связанный проект',
    frames: 'Кадры', prev: 'Назад', nextImg: 'Дальше', links: 'Ссылки', files: 'Файлы',
    cta: 'Начать проект вместе', contactsSoon: 'Контакты скоро появятся здесь.', langs: 'Языки: узбекский, русский'
  },
  en: {
    menu: 'Menu', close: 'Close', work: 'Work', about: 'About', contact: 'Contact', home: 'Home',
    hover: 'hover', manifestoTr: 'You are not like everyone.', finaleTr: 'Everything is for the better.', finaleNote: 'The signature line of my channel Artistbek',
    scroll: 'Scroll', aboutLabel: 'Who I am',
    aboutText: 'I lead the Digital Service Group at AVO Bank and study marketing (automobile transport) at Tashkent State Transport University. I am not a designer and not an IT person. Everything you see here I came up with myself and made together with AI — Claude. My skill is turning an idea into a result with AI.',
    skills: ['The idea is mine', 'The brief is mine', 'Made together with AI', 'Study', 'Work', 'Creative'],
    worldsTitle: 'Work', roleLine: 'Idea and direction — mine · made with AI (Claude)', all: 'All', featuredTitle: 'Main stories', indexTitle: 'All projects',
    task: 'The task', idea: 'The idea', result: 'The result', scene: 'Scene', facts: 'Inside', tools: 'Tools',
    open: 'View case', next: 'Next case', back: 'All work', related: 'Related project',
    frames: 'Frames', prev: 'Previous', nextImg: 'Next', links: 'Links', files: 'Files',
    cta: 'Start a project together', contactsSoon: 'Contacts are coming soon.', langs: 'Languages: Uzbek, Russian'
  },
  uz: {
    menu: 'Menyu', close: 'Yopish', work: 'Ishlar', about: 'Men haqimda', contact: 'Aloqa', home: 'Bosh sahifa',
    hover: 'kursorni olib keling', manifestoTr: 'You are not like everyone.', finaleTr: 'Всё к лучшему · Everything is for the better.', finaleNote: 'Artistbek kanalimning shiori',
    scroll: 'Pastga', aboutLabel: 'Men kimman',
    aboutText: 'Men AVO Bank’da raqamli xizmat ko‘rsatish guruhiga rahbarlik qilaman va Toshkent davlat transport universitetida marketing (avtomobil transporti) yo‘nalishida o‘qiyman. Men dizayner ham, IT mutaxassis ham emasman. Bu yerdagi hamma narsani o‘zim o‘ylab topdim va sun’iy intellekt — Claude bilan birga qildim. Mening mahoratim — g‘oyani SI yordamida natijaga aylantirish.',
    skills: ['G‘oya — meniki', 'Vazifa qo‘yish — meniki', 'Ijro — SI bilan birga', 'O‘qish', 'Ish', 'Ijod'],
    worldsTitle: 'Ishlar', roleLine: 'G‘oya va vazifa — meniki · ijro — SI bilan (Claude)', all: 'Hammasi', featuredTitle: 'Asosiy hikoyalar', indexTitle: 'Barcha loyihalar',
    task: 'Vazifa', idea: 'G‘oya', result: 'Natija', scene: 'Sahna', facts: 'Ichida nima bor', tools: 'Vositalar',
    open: 'Keysni ko‘rish', next: 'Keyingi keys', back: 'Barcha ishlar', related: 'Bog‘liq loyiha',
    frames: 'Kadrlar', prev: 'Oldingi', nextImg: 'Keyingi', links: 'Havolalar', files: 'Fayllar',
    cta: 'Birga loyiha boshlaymiz', contactsSoon: 'Kontaktlar tez orada shu yerda bo‘ladi.', langs: 'Tillar: o‘zbek, rus'
  }
};
