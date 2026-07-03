/* Meridian — i18n
   Russian is the default language; English is available via the header switch.
   The HTML source text is Russian; dictionaries below are the source of truth
   for both languages so switching is symmetric. */

(function () {
  "use strict";

  var DICT = {
    ru: {
      "meta.title": "Meridian — ваш внешний технологический отдел",
      "meta.desc": "Мы анализируем ваш бизнес, находим, где теряются клиенты, время и выручка, и создаём системы, которые это исправляют. Один партнёр — все технологические решения.",

      "nav.outcomes": "Результаты",
      "nav.services": "Услуги",
      "nav.process": "Как мы работаем",
      "nav.cases": "Кейсы",
      "nav.faq": "Вопросы",
      "nav.cta": "Получить бесплатный аудит",
      "nav.menuOpen": "Открыть меню",
      "nav.menuClose": "Закрыть меню",

      "hero.eyebrow": "Ваш внешний технологический отдел",
      "hero.h1": "Вашему бизнесу не нужен ещё один сайт. <em>Ему нужен собственный технологический отдел.</em>",
      "hero.lede": "Мы анализируем ваш бизнес, находим, где вы теряете клиентов, время и выручку, и создаём цифровые системы, которые устраняют эти узкие места и помогают компании расти.",
      "hero.ctaPrimary": "Получить бесплатный аудит бизнеса",
      "hero.ctaSecondary": "Записаться на стратегический звонок",
      "hero.trust": "Персональный аудит с практическими рекомендациями — в течение 24 часов.",

      "audit.title": "Аудит бизнеса",
      "audit.sub": "Где утекает выручка",
      "audit.badge": "Готов за 24 ч",
      "audit.r1t": "Ответ на заявку — через 6 часов",
      "audit.r1f": "→ Мгновенный автоматический ответ",
      "audit.r2t": "Заказы вносятся в 3 системы вручную",
      "audit.r2f": "→ Единый связанный процесс",
      "audit.r3t": "Непонятно, что работает, а что нет",
      "audit.r3f": "→ Живой дашборд бизнеса",
      "audit.r4t": "Рекомендации ранжированы по отдаче",
      "audit.r4f": "Сначала — самые прибыльные исправления",
      "audit.chip1": "Напоминания автоматизированы",
      "audit.chip2": "Часы команды возвращены",

      "problems.eyebrow": "Звучит знакомо?",
      "problems.h2": "Растущий бизнес упирается в одни и те же стены.",
      "problems.sub": "Это не технологические проблемы. Это проблемы бизнеса — и с каждым месяцем они обходятся всё дороже.",
      "problems.c1t": "Клиенты уходят, не купив",
      "problems.c1d": "Люди заходят, сомневаются и исчезают. Ничто не возвращает их, и никто не знает, почему они ушли.",
      "problems.c2t": "Сотрудники каждый день повторяют ручную работу",
      "problems.c2d": "Копирование данных, согласования, таблицы — оплачиваемые часы сотрудников уходят на работу, которую должна делать система.",
      "problems.c3t": "Заявки теряются",
      "problems.c3d": "Обращения оседают в почте, звонках и мессенджерах. Пока кто-то отвечает, клиент уже купил у конкурента.",
      "problems.c4t": "Сайт не приносит бизнесу денег",
      "problems.c4d": "Он существует, нормально выглядит и почти ничего не даёт. Визитка там, где должен быть канал продаж.",
      "problems.c5t": "Ваши системы не связаны между собой",
      "problems.c5d": "Бухгалтерия не знает о продажах. Продажи — о складе. Ваша команда и есть интеграция: всё перепечатывается вручную.",
      "problems.c6t": "Рост превращается в операционный хаос",
      "problems.c6d": "Больше клиентов должно означать больше прибыли. Вместо этого — больше ошибок, авралов и бессонных ночей.",

      "outcomes.eyebrow": "Что вы получаете",
      "outcomes.h2": "Наша работа измеряется результатами вашего бизнеса. И ничем другим.",
      "outcomes.sub": "Вы покупаете у нас не технологии, а результат, который они приносят.",
      "outcomes.o1t": "Рост выручки",
      "outcomes.o1d": "Вы перестанете терять заявки и начнёте доводить до покупки больше клиентов, которые уже к вам приходят.",
      "outcomes.o2t": "Снижение операционных затрат",
      "outcomes.o2d": "Меньше двойной работы, ручных ошибок и скрытых расходов на разрозненные инструменты.",
      "outcomes.o3t": "Автоматизация рутины",
      "outcomes.o3d": "Повторяющиеся задачи выполняются сами — надёжно, мгновенно, круглосуточно и без вашего участия.",
      "outcomes.o4t": "Экономия времени сотрудников",
      "outcomes.o4d": "Освободите команду от рутины — пусть время уходит на то, что действительно развивает бизнес.",
      "outcomes.o5t": "Лучший клиентский опыт",
      "outcomes.o5d": "Быстрые ответы, удобные покупки, ничего не теряется. Клиенты это замечают — и возвращаются.",
      "outcomes.o6t": "Уверенное масштабирование",
      "outcomes.o6d": "Системы, которые выдерживают рост, а не ломаются под ним: больше заказов — не значит больше хаоса.",
      "outcomes.o7t": "Обоснованные бизнес-решения",
      "outcomes.o7d": "Продажи, операции и клиенты — в одной ясной картине. Решайте на основе цифр, а не интуиции.",

      "why.eyebrow": "Почему выбирают нас",
      "why.h2": "Один партнёр, отвечающий за всё, что технологии делают для вашего бизнеса.",
      "why.sub": "Обычно у компании несколько подрядчиков: фрилансер делает сайт, агентство — рекламу, ИТ-специалист — интеграции, консультант — стратегию. Каждый отвечает за свой участок, и никто — за общий результат. Мы заменяем их всех одним ответственным партнёром.",
      "why.cta": "Получить бесплатный аудит",
      "why.i1t": "Один партнёр вместо множества подрядчиков",
      "why.i1d": "Стратегия, дизайн, разработка и автоматизация в одних руках — и одна точка ответственности.",
      "why.i2t": "Сначала бизнес, потом технологии",
      "why.i2d": "Каждый проект начинается с вашей экономики, а не со списка функций. Если это не двигает показатели бизнеса — мы это не строим.",
      "why.i3t": "Технологии — простым языком",
      "why.i3d": "Вы всегда будете понимать, что мы делаем, зачем и что это значит для прибыли. Никакого жаргона.",
      "why.i4t": "Долгосрочное партнёрство",
      "why.i4d": "Мы остаёмся после запуска: улучшаем, поддерживаем и адаптируем системы вместе с ростом бизнеса.",
      "why.i5t": "Прозрачная коммуникация",
      "why.i5d": "Понятные приоритеты, честные сроки и регулярные отчёты. Вы всегда знаете, на каком этапе работа и что будет дальше.",
      "why.i6t": "Решения под ваш бизнес",
      "why.i6d": "Никаких шаблонов и универсальных пакетов. Решения строятся вокруг того, как реально работает ваша компания.",

      "process.eyebrow": "Как мы работаем",
      "process.h2": "Понятный путь от «что-то не так» до «всё работает».",
      "process.sub": "Вы будете точно знать, что происходит на каждом этапе — ещё до первых вложений.",
      "process.s1t": "Аудит бизнеса",
      "process.s1d": "Изучаем, как реально работает ваш бизнес, и находим, где теряются клиенты, время и деньги. Бесплатно, и результат остаётся у вас.",
      "process.s2t": "Стратегия",
      "process.s2d": "Вместе решаем, что даст наибольшую отдачу, согласуем объём и стоимость, фиксируем критерии успеха.",
      "process.s3t": "Внедрение",
      "process.s3d": "Строим и запускаем поэтапно: рабочий результат вы видите через недели, а не «большую премьеру» через год.",
      "process.s4t": "Оптимизация",
      "process.s4d": "Сверяем запущенное с реальными показателями бизнеса и дорабатываем, пока оно не начнёт работать в полную силу.",
      "process.s5t": "Долгосрочное партнёрство",
      "process.s5d": "Работаем как ваш технологический отдел: замечаем следующую возможность раньше, чем она станет следующей проблемой.",

      "tech.eyebrow": "Наши инструменты",
      "tech.h2": "Мы используем технологии не ради технологий, а ради результата для бизнеса.",
      "tech.sub": "Вам не придётся выбирать технологии — это наша работа. Вот что каждая из них даёт бизнесу.",
      "tech.t1t": "Заказная разработка",
      "tech.t1d": "Если готовые сервисы заставляют бизнес подстраиваться под них — мы создаём систему, устроенную так, как работает ваша компания.",
      "tech.t2t": "Искусственный интеллект",
      "tech.t2d": "Мгновенные ответы клиентам, подготовка документов, сортировка обращений и аналитика — там, где это окупается.",
      "tech.t3t": "Автоматизация",
      "tech.t3d": "Повторяющиеся многошаговые задачи превращаются в процессы, которые выполняются сами — без ошибок, задержек и переработок.",
      "tech.t4t": "CRM",
      "tech.t4d": "Каждый лид и клиент — в одном месте: напоминания срабатывают вовремя, и ничего не ускользает.",
      "tech.t5t": "Сайты для бизнеса",
      "tech.t5d": "Не визитка, а канал продаж: сайт, который превращает посетителей в заявки, записи и заказы.",
      "tech.t6t": "Внутренние платформы",
      "tech.t6d": "Одно место, где команда управляет заказами, проектами и операциями, — вместо пяти таблиц и чата.",
      "tech.t7t": "Дашборды",
      "tech.t7d": "Ключевые показатели — продажи, затраты, воронка — в одном живом окне, чтобы решения не зависели от интуиции.",
      "tech.t8t": "Интеграции",
      "tech.t8d": "Связываем инструменты, которыми вы уже пользуетесь: данные передаются сами, команда перестаёт их перепечатывать.",
      "tech.t9t": "Аналитика",
      "tech.t9d": "Понимайте, какой маркетинг окупается, где отваливаются клиенты и что чинить в первую очередь.",
      "tech.more": "Подробнее →",

      "cases.eyebrow": "Кейсы",
      "cases.h2": "На входе — проблема бизнеса. На выходе — результат для бизнеса.",
      "cases.problem": "Проблема",
      "cases.solution": "Решение",
      "cases.result": "Результат",
      "cases.c1tag": "Оптовая дистрибуция",
      "cases.c1p": "Заказы приходили по телефону и почте, затем вручную вносились в три разные системы. Ошибки были частыми, а сотрудники целыми днями занимались вводом данных.",
      "cases.c1s": "Единая платформа заказов, связанная со складом и выставлением счетов, с автоматическими подтверждениями клиентам.",
      "cases.c1r": "Ошибки в заказах практически исчезли, та же команда обрабатывает заметно больше объёма, а владелец видит каждый заказ в реальном времени.",
      "cases.c2tag": "Медицинская клиника",
      "cases.c2p": "Пропущенный звонок означал потерянную запись. Регистратура была перегружена, а пациенты регулярно забывали о приёмах.",
      "cases.c2s": "Онлайн-запись с автоматическими напоминаниями и мгновенными ответами на типовые вопросы пациентов.",
      "cases.c2r": "Записи теперь приходят круглосуточно, неявки заметно снизились, а у регистратуры наконец есть время на пациентов в холле.",
      "cases.c3tag": "Профессиональные услуги",
      "cases.c3p": "Лиды с сайта, рекламы и рекомендаций попадали в разные почтовые ящики. Работа с ними держалась на памяти, и сделки тихо умирали.",
      "cases.c3s": "Каждый лид попадает в единую CRM с автоматическим распределением, напоминаниями и наглядной воронкой.",
      "cases.c3r": "Каждое обращение получает ответ в тот же день, ничего не теряется, а партнёры наконец видят реальную воронку продаж.",
      "cases.read": "Читать кейс →",

      "faq.eyebrow": "Вопросы и ответы",
      "faq.h2": "Честные вопросы. Прямые ответы.",
      "faq.q1": "Почему не нанять собственных сотрудников?",
      "faq.a1": "Сильная команда в штате — это несколько зарплат на полную ставку, месяцы найма и руководитель, который сможет ими управлять. Большинству малых и средних компаний столько ресурсов каждый день не нужно — нужна серьёзная экспертиза для конкретных задач. Мы даём возможности целого отдела за долю затрат на его содержание — с первого дня.",
      "faq.q2": "Почему не фрилансеры?",
      "faq.a2": "Фрилансер выполняет задачу, но не отвечает за результат. Вам всё равно придётся самим решать, что строить, координировать исполнителей и поддерживать сделанное после того, как они уйдут. Мы берём на себя ответственность за результат — и остаёмся с вами и через год: поддерживаем и развиваем то, что построили.",
      "faq.q3": "Сколько занимает внедрение?",
      "faq.a3": "Зависит от объёма, но мы сознательно работаем этапами: первые рабочие улучшения обычно запускаются за недели, а не месяцы. Вы рано видите пользу, и каждый следующий этап опирается на уже работающий результат. В аудите будет реалистичный график — ещё до каких-либо обязательств с вашей стороны.",
      "faq.q4": "Как строится работа день за днём?",
      "faq.a4": "У вас один контакт, который говорит на языке бизнеса, а не кода. Мы вместе согласуем приоритеты, регулярно присылаем понятные отчёты о прогрессе и сверяем работу с бизнес-показателями, которые договорились двигать. Вы никогда не гадаете, что происходит и за что платите.",
      "faq.q5": "Сколько это стоит?",
      "faq.a5": "Дешевле найма, дороже шаблона — и всегда с привязкой к результату. После бесплатного аудита вы получите понятное предложение с фиксированным объёмом и стоимостью каждого этапа — начиная с шагов, которые дадут наибольший эффект. Если по цифрам для вашего бизнеса это не сходится, мы прямо об этом скажем. Аудит бесплатен в любом случае.",

      "cta.h2": "Давайте найдём, где ваш бизнес теряет деньги.",
      "cta.sub": "Запросите бесплатный аудит бизнеса. Мы определим ваши главные возможности, прежде чем вы потратите хоть копейку.",
      "cta.p1": "Персональный аудит в течение 24 часов",
      "cta.p2": "Практические рекомендации — пригодятся вам с нами или без нас",
      "cta.p3": "Без давления и обязательств",

      "form.name": "Имя",
      "form.namePh": "Анна Смирнова",
      "form.company": "Компания",
      "form.companyPh": "Ваша компания",
      "form.emailPh": "anna@company.ru",
      "form.phone": "Телефон / Telegram",
      "form.phonePh": "+7 900 000-00-00 или @nickname",
      "form.website": "Сайт",
      "form.optional": "(необязательно)",
      "form.websitePh": "vashacompaniya.ru",
      "form.challenge": "Главная проблема бизнеса",
      "form.challengePh": "Например: заявки есть, но большинство не превращается в продажи…",
      "form.submit": "Запросить бесплатный аудит",
      "form.sending": "Отправляем…",
      "form.error": "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам на почту.",
      "form.note": "Отвечаем лично в течение 24 часов. Никаких рассылок и спама.",
      "form.successTitle": "Заявка получена.",
      "form.successBody": "Спасибо — мы уже изучаем ваш бизнес. Персональный аудит придёт на указанную почту в течение 24 часов.",

      "footer.tagline": "Внешний технологический отдел для растущего бизнеса.",
      "footer.audit": "Бесплатный аудит",
      "footer.rights": "Все права защищены."
    },

    en: {
      "meta.title": "Meridian — Your External Technology Department",
      "meta.desc": "We analyze your business, find where you lose customers, time and revenue, then build the systems that fix it. One partner. Every technology decision handled.",

      "nav.outcomes": "Outcomes",
      "nav.services": "Services",
      "nav.process": "How we work",
      "nav.cases": "Case studies",
      "nav.faq": "FAQ",
      "nav.cta": "Get Free Business Audit",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",

      "hero.eyebrow": "Your external technology department",
      "hero.h1": "Your business doesn't need another website. <em>It needs its own technology department.</em>",
      "hero.lede": "We analyze your business, identify where you lose customers, time and revenue, then build digital systems that eliminate those bottlenecks and help your company grow.",
      "hero.ctaPrimary": "Get Free Business Audit",
      "hero.ctaSecondary": "Book Strategy Call",
      "hero.trust": "Receive a personalized audit within 24 hours with practical recommendations.",

      "audit.title": "Business Audit",
      "audit.sub": "Where revenue is leaking",
      "audit.badge": "Ready in 24h",
      "audit.r1t": "Leads answered in 6 hours",
      "audit.r1f": "→ Instant automated response",
      "audit.r2t": "Orders retyped into 3 systems",
      "audit.r2f": "→ One connected workflow",
      "audit.r3t": "No visibility into what's working",
      "audit.r3f": "→ Live business dashboard",
      "audit.r4t": "Recommendations prioritized by ROI",
      "audit.r4f": "Highest-impact fixes first",
      "audit.chip1": "Follow-ups automated",
      "audit.chip2": "Team hours recovered",

      "problems.eyebrow": "Sound familiar?",
      "problems.h2": "Growing businesses hit the same walls.",
      "problems.sub": "These aren't technology problems. They're business problems — and they compound every month they go unaddressed.",
      "problems.c1t": "Customers leave before buying",
      "problems.c1d": "People visit, hesitate, and vanish. Nothing brings them back, and no one knows why they left.",
      "problems.c2t": "Employees repeat manual tasks every day",
      "problems.c2d": "Copying data, chasing confirmations, updating spreadsheets — expensive hours spent on work a system should do.",
      "problems.c3t": "Leads disappear",
      "problems.c3d": "Inquiries land in inboxes, voicemails and DMs. By the time someone replies, the customer has already bought elsewhere.",
      "problems.c4t": "Your website isn't generating business",
      "problems.c4d": "It exists, it looks fine, and it produces almost nothing. A brochure where a sales channel should be.",
      "problems.c5t": "Your systems don't communicate",
      "problems.c5d": "Accounting doesn't talk to sales. Sales doesn't talk to inventory. Your team is the integration — retyping everything by hand.",
      "problems.c6t": "Growth creates operational chaos",
      "problems.c6d": "More customers should mean more profit. Instead it means more mistakes, more firefighting and longer nights.",

      "outcomes.eyebrow": "What you get",
      "outcomes.h2": "We're measured by business outcomes. Nothing else.",
      "outcomes.sub": "You don't buy technology from us. You buy the results it produces.",
      "outcomes.o1t": "Increase revenue",
      "outcomes.o1d": "Capture the leads you're currently losing and convert more of the demand you already have.",
      "outcomes.o2t": "Reduce operational costs",
      "outcomes.o2d": "Eliminate duplicated work, manual errors and the hidden cost of disconnected tools.",
      "outcomes.o3t": "Automate repetitive work",
      "outcomes.o3d": "Routine tasks run themselves — reliably, instantly, around the clock, without supervision.",
      "outcomes.o4t": "Save employee time",
      "outcomes.o4d": "Give your team back the hours they lose to busywork, and point them at work that grows the business.",
      "outcomes.o5t": "Improve customer experience",
      "outcomes.o5d": "Faster answers, smoother purchases, fewer dropped balls. Customers notice — and come back.",
      "outcomes.o6t": "Scale with confidence",
      "outcomes.o6d": "Systems that absorb growth instead of buckling under it — so more volume never means more chaos.",
      "outcomes.o7t": "Make better business decisions",
      "outcomes.o7d": "See your sales, operations and customers in one clear picture — decide with numbers, not gut feeling.",

      "why.eyebrow": "Why companies choose us",
      "why.h2": "One partner, accountable for everything technology does for your business.",
      "why.sub": "Most companies juggle a web freelancer, a marketing agency, an IT contractor and a consultant — each responsible for a piece, no one responsible for the result. We replace all of them with a single accountable partner.",
      "why.cta": "Get Free Business Audit",
      "why.i1t": "One partner instead of multiple contractors",
      "why.i1d": "Strategy, design, engineering and automation under one roof — with one point of accountability.",
      "why.i2t": "Business-first approach",
      "why.i2d": "Every project starts with your P&L, not a feature list. If it doesn't move a business number, we don't build it.",
      "why.i3t": "Technology explained in plain language",
      "why.i3d": "You'll always understand what we're doing, why, and what it means for your bottom line. No jargon, ever.",
      "why.i4t": "Long-term partnership",
      "why.i4d": "We stay after launch — improving, maintaining and adapting your systems as your business evolves.",
      "why.i5t": "Transparent communication",
      "why.i5d": "Clear priorities, honest timelines and regular progress updates. You always know where things stand.",
      "why.i6t": "Built specifically for your business",
      "why.i6d": "No templates, no one-size-fits-all packages. Solutions shaped around how your company actually operates.",

      "process.eyebrow": "How we work",
      "process.h2": "A clear path from \"something's off\" to \"everything runs.\"",
      "process.sub": "You'll know exactly what's happening at every stage — starting before you've spent anything.",
      "process.s1t": "Business Audit",
      "process.s1d": "We study how your business actually runs and pinpoint where customers, time and money are being lost. Free, and yours to keep.",
      "process.s2t": "Strategy",
      "process.s2d": "Together we prioritize the fixes with the highest return, agree on scope and cost, and set clear success criteria.",
      "process.s3t": "Implementation",
      "process.s3d": "We build and launch in focused stages, so you see working results in weeks — not a big reveal in a year.",
      "process.s4t": "Optimization",
      "process.s4d": "We measure what launched against real business numbers and keep refining until it performs.",
      "process.s5t": "Long-term Partnership",
      "process.s5d": "We operate as your technology department — spotting the next opportunity before it becomes the next problem.",

      "tech.eyebrow": "Our toolbox",
      "tech.h2": "The tools we use — always in service of a business result.",
      "tech.sub": "You'll never need to choose a technology. That's our job. Here's what each one does for your business.",
      "tech.t1t": "Custom software",
      "tech.t1d": "When off-the-shelf tools force your business to bend around them, we build software that fits how you actually work.",
      "tech.t2t": "AI",
      "tech.t2d": "Answer customers instantly, draft documents, sort requests and surface insights — applied where it pays for itself.",
      "tech.t3t": "Automation",
      "tech.t3d": "Turn repetitive multi-step tasks into processes that run themselves — without errors, delays or overtime.",
      "tech.t4t": "CRM",
      "tech.t4d": "Every lead and customer tracked in one place, so follow-ups happen on time and nothing slips through.",
      "tech.t5t": "Business websites",
      "tech.t5d": "Not a brochure — a sales channel engineered to turn visitors into inquiries, bookings and orders.",
      "tech.t6t": "Internal platforms",
      "tech.t6d": "One place for your team to manage orders, projects and operations — instead of five spreadsheets and a group chat.",
      "tech.t7t": "Dashboards",
      "tech.t7d": "Your key numbers — sales, costs, pipeline — live and in one view, so decisions stop depending on gut feel.",
      "tech.t8t": "Integrations",
      "tech.t8d": "Connect the tools you already use so data flows automatically and your team stops retyping it.",
      "tech.t9t": "Analytics",
      "tech.t9d": "Know which marketing pays off, where customers drop away, and what to fix first.",
      "tech.more": "Learn more →",

      "cases.eyebrow": "Case studies",
      "cases.h2": "Business problems in. Business results out.",
      "cases.problem": "Problem",
      "cases.solution": "Solution",
      "cases.result": "Result",
      "cases.c1tag": "Wholesale distribution",
      "cases.c1p": "Orders arrived by phone and email, then were retyped into three separate systems. Mistakes were frequent and staff spent entire days on data entry.",
      "cases.c1s": "A single order platform connected to inventory and invoicing, with automated confirmations to customers.",
      "cases.c1r": "Order errors nearly disappeared, the same team now handles far more volume, and the owner sees every order in real time.",
      "cases.c2tag": "Healthcare clinic",
      "cases.c2p": "Missed calls meant missed bookings. Reception was overloaded, and patients regularly forgot appointments.",
      "cases.c2s": "Online booking with automated reminders and instant responses to common patient questions.",
      "cases.c2r": "Bookings now come in around the clock, no-shows dropped noticeably, and reception finally has time for patients in the room.",
      "cases.c3tag": "Professional services",
      "cases.c3p": "Leads from the website, ads and referrals landed in different inboxes. Follow-up depended on memory, and deals quietly died.",
      "cases.c3s": "Every lead routed into one CRM with automatic assignment, reminders and a clear pipeline view.",
      "cases.c3r": "Every inquiry now gets a same-day response, nothing falls through the cracks, and the partners can finally see their true pipeline.",
      "cases.read": "Read the case study →",

      "faq.eyebrow": "FAQ",
      "faq.h2": "Fair questions. Straight answers.",
      "faq.q1": "Why not just hire our own employees?",
      "faq.a1": "A capable in-house technology team means several full-time salaries, months of hiring, and a manager who can direct them. Most small and mid-size businesses don't need that capacity every day — they need senior expertise applied to the right problems. We give you a full department's range of skills for a fraction of one department's payroll, from day one.",
      "faq.q2": "Why not use freelancers?",
      "faq.a2": "Freelancers execute tasks; they don't own outcomes. You still have to decide what to build, coordinate the pieces, and live with the result when they move on. We take responsibility for the business result — and we're still here next year, maintaining and improving what we built.",
      "faq.q3": "How long does implementation take?",
      "faq.a3": "It depends on scope, but we deliberately work in stages: the first working improvements typically launch within weeks, not months. You see value early, and every following stage builds on results that are already live. Your audit will include a realistic timeline before you commit to anything.",
      "faq.q4": "How do you work with us day to day?",
      "faq.a4": "You get a single point of contact who speaks business, not code. We agree on priorities together, send regular plain-language progress updates, and measure our work against the business numbers we set out to move. You're never left wondering what's happening or what you're paying for.",
      "faq.q5": "How much does it cost?",
      "faq.a5": "Less than hiring, more than a template — and always tied to a return. After the free audit, you'll get a clear proposal with fixed scope and cost for each stage, prioritized by expected impact. If the numbers don't make sense for your business, we'll tell you that too. The audit costs nothing either way.",

      "cta.h2": "Let's discover where your business is losing money.",
      "cta.sub": "Request a free business audit. We'll identify your biggest opportunities before you spend a single dollar.",
      "cta.p1": "Personalized audit within 24 hours",
      "cta.p2": "Practical recommendations you can use — with or without us",
      "cta.p3": "No pressure, no obligation",

      "form.name": "Name",
      "form.namePh": "Jane Smith",
      "form.company": "Company",
      "form.companyPh": "Your company",
      "form.emailPh": "jane@company.com",
      "form.phone": "Phone / Telegram",
      "form.phonePh": "+1 555 000-0000 or @nickname",
      "form.website": "Website",
      "form.optional": "(optional)",
      "form.websitePh": "yourcompany.com",
      "form.challenge": "Biggest business challenge",
      "form.challengePh": "e.g. We get inquiries but most never turn into sales…",
      "form.submit": "Request Free Business Audit",
      "form.sending": "Sending…",
      "form.error": "Couldn't send your request. Please try again or email us directly.",
      "form.note": "We reply personally within 24 hours. No newsletters, no spam.",
      "form.successTitle": "Request received.",
      "form.successBody": "Thank you — we're reviewing your business now. Your personalized audit will arrive in your inbox within 24 hours.",

      "footer.tagline": "The external technology department for growing businesses.",
      "footer.audit": "Free audit",
      "footer.rights": "All rights reserved."
    }
  };

  var STORAGE_KEY = "meridian-lang";
  var current = "ru";

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ru") current = saved;
  } catch (e) { /* storage unavailable — keep default */ }

  function t(key) {
    var dict = DICT[current];
    return (dict && dict[key]) || DICT.ru[key] || key;
  }

  function applyLang(lang) {
    if (lang !== "ru" && lang !== "en") lang = "ru";
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }

    document.documentElement.lang = lang;
    document.title = t("meta.title");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = t(key);
      } else {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".lang-switch button");
    if (btn) applyLang(btn.getAttribute("data-lang"));
  });

  // Apply immediately (script is at the end of <body>, DOM is parsed).
  applyLang(current);

  window.i18n = { t: t, get lang() { return current; }, apply: applyLang };
})();
