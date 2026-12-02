export type Lang = "en" | "zh";

export const profile = {
  email: "usmankhan.246085@gmail.com",
  phoneDisplay: "+86 195 5899 3812",
  phoneTel: "+8619558993812",
  whatsapp: "https://wa.me/8619558993812",
  wechat: "19558993812",
  linkedin: "https://www.linkedin.com/in/muhammad-usman-khan-6b5a34332/",
};

const en = {
  metaTitle: "Muhammad Usman Khan — Web and data basics, Beijing",
  skip: "Skip to content",
  close: "Close",
  print: "Print",
  menu: "Menu",
  nav: {
    about: "About",
    path: "Path",
    work: "Work",
    practice: "Practice",
    contact: "Contact",
    resume: "Resume",
  },
  hero: {
    kicker: "Beijing · Data · Web · AI",
    name: "Muhammad Usman Khan",
    nameAlt: "穆罕默德·乌斯曼·汗",
    role: "Web developer, learning data analytics",
    lede: "I study artificial intelligence in Beijing and I build websites. I also know the basics of data analytics: Python with NumPy, Pandas, Matplotlib, and scikit-learn. Four languages, more than two years of programming, and a gold medal at BRICS for Cultural Bridge.",
    resume: "View resume",
    work: "See the work",
    robotTitle: "Interactive robot. Move the pointer and the head follows.",
    robotHint: "Move your mouse. The head follows.",
    enableRobot: "Touch to move the robot",
    releaseRobot: "Done",
  },
  about: {
    eyebrow: "01 — About",
    title: "Data first, then the page",
    paragraphs: [
      "I am a web developer studying artificial intelligence in Beijing, and I know the basics of data analytics. I have been programming for more than two years. In Python I use NumPy, Pandas, Matplotlib, and scikit-learn to clean a small table, draw a chart, and see what the numbers are saying. Then I build the website that shows that story.",
      "Before China, I studied in Lahore. In 2022 I finished matriculation in science at AFAQ School of Sciences, with 92.2%. In 2024 I completed intermediate pre-engineering at Government College Township, with 65%. At my previous institute I helped teachers communicate with foreign visitors. If someone from abroad had a question or a problem, they discussed it with me, and I explained it to the teacher.",
      "I speak English, Chinese, Urdu, and Pashto. I have visited many cities in China. I know the culture from being here, and I like it.",
    ],
    portraitAlt: "Portrait of Muhammad Usman Khan",
  },
  facts: [
    { value: "2+", label: "Years programming" },
    { value: "4", label: "Languages spoken" },
    { value: "Gold", label: "BRICS medal" },
    { value: "Beijing", label: "Where I study" },
  ],
  skills: {
    eyebrow: "02 — Practice",
    title: "Where the work actually sits",
    intro: "Select a lane. The bars are how I spend my time — not a score I invented.",
    note: "Focus, from 1 to 10. Study time, not a certificate.",
    groups: [
      {
        title: "Data analytics",
        detail: "The basics: clean a table, chart it, and notice a pattern. I am still learning this beside the degree.",
        items: "Python, NumPy, Pandas, Matplotlib, scikit-learn",
        focus: 6,
      },
      {
        title: "Web",
        detail: "The interface around the data: pages people can open, read, and use.",
        items: "HTML, CSS, JavaScript, React, Node.js, Express, MongoDB",
        focus: 8,
      },
      {
        title: "Languages",
        detail: "I use these to study, to build, and to help people understand each other.",
        items: "English, Chinese, Urdu, Pashto",
        focus: 9,
      },
      {
        title: "Artificial intelligence",
        detail: "My bachelor’s major, plus courses I have taken alongside it.",
        items: "AI degree in progress, AI coursework, practical Python",
        focus: 7,
      },
    ],
  },
  path: {
    eyebrow: "03 — Path",
    title: "Study, and the work beside it",
    educationTitle: "Education",
    education: [
      {
        when: "In progress",
        title: "Bachelor’s in Artificial Intelligence",
        place: "Beijing, China",
        detail:
          "My major is artificial intelligence. I am taking the degree in China, and I have completed additional courses in AI.",
      },
      {
        when: "March 2024 · 65%",
        title: "Intermediate, Pre-Engineering",
        place: "Government College Township, Lahore",
        detail: "Pre-engineering, before I moved into artificial intelligence.",
      },
      {
        when: "August 2022 · 92.2%",
        title: "Matriculation, Science",
        place: "AFAQ School of Sciences, Lahore",
        detail: "Science group.",
      },
    ],
    experienceTitle: "Experience",
    experience: {
      when: "Before Beijing",
      role: "Liaison for international visitors",
      place: "Previous institute, Lahore",
      detail:
        "I helped a teacher communicate with foreigners. If a visitor had a question or a problem, they discussed it with me. I made sure I understood, then I informed the teacher so both sides could continue.",
    },
    awardTitle: "Recognition",
    award: {
      when: "BRICS competition",
      role: "Gold medal",
      place: "Cultural Bridge",
      detail:
        "I built Cultural Bridge for the competition: a website in three languages — English, Chinese, and Urdu — so culture could be shared without stopping at one language. The project received a gold medal.",
    },
  },
  work: {
    eyebrow: "04 — Work",
    title: "Selected work",
    featuredKicker: "BRICS · Gold medal",
    featuredTitle: "Cultural Bridge",
    featuredBody:
      "A three-language website — English, Chinese, and Urdu — made so people can meet another culture without a language wall. I built it for a BRICS competition and received a gold medal.",
    languages: ["English", "中文", "اردو"],
    earlierTitle: "Earlier websites",
    earlierIntro:
      "These are from my first years of learning the web. They are smaller than Cultural Bridge, and I keep them here because they are real.",
  },
  projects: [
    {
      name: "Product store",
      summary: "A store website built with the MERN stack: MongoDB, Express, React, and Node.",
      stack: "MERN",
    },
    {
      name: "Food app",
      summary: "A food website on the same stack, laid out around a menu and a simple order flow.",
      stack: "MERN",
    },
    {
      name: "Weather",
      summary: "Looks up the weather for a place. Written in HTML, CSS, and JavaScript.",
      stack: "HTML, CSS, JavaScript",
    },
    {
      name: "Music player",
      summary: "A page for listening to songs, built with HTML, CSS, and JavaScript.",
      stack: "HTML, CSS, JavaScript",
    },
    {
      name: "Rock, paper, scissors",
      summary: "A small game of rock, paper, scissors in HTML, CSS, and JavaScript.",
      stack: "HTML, CSS, JavaScript",
    },
  ],
  contact: {
    eyebrow: "05 — Contact",
    title: "Write to me",
    intro:
      "For study, a project, or a conversation across languages. I am in Beijing. This is my China mobile — WhatsApp and WeChat.",
    name: "Your name",
    email: "Your email",
    message: "Message",
    send: "Send email",
    subjectPrefix: "Portfolio note from",
    badEmail: "Please enter a valid email address.",
    sentNote: "Your email app should open with this message ready to send.",
    emailLabel: "Email",
    phoneLabel: "China mobile",
    whatsappLabel: "WhatsApp",
    wechatLabel: "WeChat",
    copyNumber: "Copy number",
    copied: "Number copied",
    linkedinLabel: "LinkedIn",
    locationLabel: "Based in",
    location: "Beijing, China",
  },
  footer: "Personal portfolio · Beijing",
  resume: {
    bar: "Resume",
    dialogLabel: "Resume of Muhammad Usman Khan",
    role: "Web developer · Data analytics basics · AI student",
    location: "Beijing, China",
    summaryTitle: "Summary",
    summary:
      "I am a web developer and a bachelor’s student of artificial intelligence in Beijing, and I know the basics of data analytics. I have programmed for more than two years. I speak English, Chinese, Urdu, and Pashto. I use Python — NumPy, Pandas, Matplotlib, and scikit-learn — to clean data, chart it, and look for a simple pattern, and I build websites around that work. I have taken courses in AI. At a BRICS competition I received a gold medal for Cultural Bridge, a website in English, Chinese, and Urdu. At my previous institute I helped teachers communicate with foreign visitors: they discussed the problem with me, and I informed the teacher. I have visited many cities in China and I like the culture here.",
    educationTitle: "Education",
    experienceTitle: "Experience",
    awardTitle: "Recognition",
    skillsTitle: "Skills",
    projectsTitle: "Selected work",
    languagesTitle: "Languages",
    languages: "English · Chinese · Urdu · Pashto",
  },
};

const zh = {
  metaTitle: "穆罕默德·乌斯曼·汗 — 网站开发与数据分析基础，北京",
  skip: "跳到正文",
  close: "关闭",
  print: "打印",
  menu: "菜单",
  nav: {
    about: "关于",
    path: "经历",
    work: "作品",
    practice: "实践",
    contact: "联系",
    resume: "简历",
  },
  hero: {
    kicker: "北京 · 数据 · 网站 · 人工智能",
    name: "穆罕默德·乌斯曼·汗",
    nameAlt: "Muhammad Usman Khan",
    role: "网站开发者，正在学习数据分析基础",
    lede: "我在北京攻读人工智能学士学位，也做网站。我了解数据分析的基础：用 Python 的 NumPy、Pandas、Matplotlib 和 scikit-learn 处理数据。四种语言，两年多编程，并以三语网站「文化之桥」在金砖竞赛获得金牌。",
    resume: "查看简历",
    work: "查看作品",
    robotTitle: "可互动的机器人。移动指针，头部会跟着转动。",
    robotHint: "移动鼠标，头部会跟着转。",
    enableRobot: "轻触以转动机器人",
    releaseRobot: "完成",
  },
  about: {
    eyebrow: "01 — 关于",
    title: "先看数据，再做页面",
    paragraphs: [
      "我是网站开发者，正在北京攻读人工智能学士学位，也了解数据分析的基础。编程已经做了两年多。我用 Python 的 NumPy、Pandas、Matplotlib 和 scikit-learn 整理小表格、画出图表、看数字在说什么，然后再把这个故事做成网站。",
      "来中国之前，我在拉合尔读书。2022 年，我以 92.2% 的成绩从 AFAQ 科学学校完成理科中学课程。2024 年，我以 65% 的成绩从拉合尔政府学院（Township）完成工科预科。在之前的学校，我帮助老师与外籍人士沟通。如果外籍来访者有问题，会先与我讨论，再由我转告老师。",
      "我会英语、中文、乌尔都语和普什图语。我去过中国很多城市，对中国文化有切身的了解，也很喜欢。",
    ],
    portraitAlt: "穆罕默德·乌斯曼·汗的肖像",
  },
  facts: [
    { value: "2+", label: "年编程经验" },
    { value: "4", label: "种语言" },
    { value: "金牌", label: "金砖竞赛" },
    { value: "北京", label: "目前求学" },
  ],
  skills: {
    eyebrow: "02 — 实践",
    title: "时间真正花在哪里",
    intro: "选一条。这些条形是我花时间的方式，不是我编出来的分数。",
    note: "专注度，1 到 10。这是学习时间，不是证书。",
    groups: [
      {
        title: "数据分析基础",
        detail: "基础部分：整理表格、画出图表、注意到一个规律。我还在学位之外学习这些。",
        items: "Python、NumPy、Pandas、Matplotlib、scikit-learn",
        focus: 6,
      },
      {
        title: "网站",
        detail: "数据外面的界面：人们可以打开、读懂、使用的页面。",
        items: "HTML、CSS、JavaScript、React、Node.js、Express、MongoDB",
        focus: 8,
      },
      {
        title: "语言",
        detail: "用来学习、做项目，也用来帮彼此听懂对方。",
        items: "英语、中文、乌尔都语、普什图语",
        focus: 9,
      },
      {
        title: "人工智能",
        detail: "这是我的本科专业，同时我也修过相关课程。",
        items: "人工智能学士在读、人工智能课程、Python 实践",
        focus: 7,
      },
    ],
  },
  path: {
    eyebrow: "03 — 经历",
    title: "学业，以及学业旁边的事",
    educationTitle: "教育",
    education: [
      {
        when: "在读",
        title: "人工智能学士",
        place: "中国北京",
        detail: "我的专业是人工智能。学位在中国攻读，并另外学习过人工智能课程。",
      },
      {
        when: "2024 年 3 月 · 65%",
        title: "工科预科",
        place: "拉合尔政府学院（Township）",
        detail: "转入人工智能之前的工科预科。",
      },
      {
        when: "2022 年 8 月 · 92.2%",
        title: "理科中学",
        place: "拉合尔 AFAQ 科学学校",
        detail: "理科。",
      },
    ],
    experienceTitle: "经历",
    experience: {
      when: "来北京之前",
      role: "外籍来访者联络",
      place: "先前就读的学校，拉合尔",
      detail:
        "我帮助老师与外籍人士沟通。对方若有疑问或困难，会先与我讨论。我确认自己听明白之后，再转告老师，让双方都能继续把事情办妥。",
    },
    awardTitle: "荣誉",
    award: {
      when: "金砖竞赛",
      role: "金牌",
      place: "文化之桥",
      detail:
        "我为这次竞赛制作了「文化之桥」：一个包含英语、中文和乌尔都语的网站，让文化不必停在一种语言上。该项目获得金牌。",
    },
  },
  work: {
    eyebrow: "04 — 作品",
    title: "主要作品",
    featuredKicker: "金砖竞赛 · 金牌",
    featuredTitle: "文化之桥",
    featuredBody:
      "一个包含英语、中文和乌尔都语的网站，让人不必被语言挡住，就能认识另一种文化。我为金砖竞赛而做，并获得金牌。",
    languages: ["English", "中文", "اردو"],
    earlierTitle: "早前的网站",
    earlierIntro: "这些是我最初学做网页时的练习，比「文化之桥」小。我把它们留在这里，是因为它们是我真正做过的。",
  },
  projects: [
    {
      name: "商品商店",
      summary: "用 MERN 搭建的商店网站：MongoDB、Express、React 和 Node。",
      stack: "MERN",
    },
    {
      name: "美食应用",
      summary: "同样基于 MERN 的美食网站，围绕菜单和简单的点单流程。",
      stack: "MERN",
    },
    {
      name: "天气",
      summary: "查询某地天气。使用 HTML、CSS 和 JavaScript。",
      stack: "HTML、CSS、JavaScript",
    },
    {
      name: "音乐播放",
      summary: "用来听歌的页面，使用 HTML、CSS 和 JavaScript。",
      stack: "HTML、CSS、JavaScript",
    },
    {
      name: "石头剪刀布",
      summary: "用 HTML、CSS 和 JavaScript 写的石头剪刀布小游戏。",
      stack: "HTML、CSS、JavaScript",
    },
  ],
  contact: {
    eyebrow: "05 — 联系",
    title: "写信给我",
    intro: "关于学业、项目，或一次跨语言的交流。我人在北京。下面是我的中国手机号，WhatsApp 和微信都可以。",
    name: "你的名字",
    email: "你的邮箱",
    message: "留言",
    send: "发送邮件",
    subjectPrefix: "作品集留言，来自",
    badEmail: "请填写有效的邮箱地址。",
    sentNote: "你的邮件应用会打开，内容已经填好，确认后即可发送。",
    emailLabel: "邮箱",
    phoneLabel: "中国手机",
    whatsappLabel: "WhatsApp",
    wechatLabel: "微信",
    copyNumber: "复制号码",
    copied: "号码已复制",
    linkedinLabel: "领英",
    locationLabel: "所在地",
    location: "中国北京",
  },
  footer: "个人作品集 · 北京",
  resume: {
    bar: "简历",
    dialogLabel: "穆罕默德·乌斯曼·汗的简历",
    role: "网站开发者 · 数据分析基础 · 人工智能学生",
    location: "中国北京",
    summaryTitle: "简介",
    summary:
      "我是网站开发者，正在北京攻读人工智能学士学位，并了解数据分析的基础，编程超过两年。我会英语、中文、乌尔都语和普什图语。我使用 Python（NumPy、Pandas、Matplotlib、scikit-learn）整理数据、绘制图表、寻找简单规律，并把结果做成网站。我学习过人工智能课程。我因三语网站「文化之桥」（英语、中文、乌尔都语）在金砖竞赛中获得金牌。在之前的学校，我帮助老师与外籍来访者沟通：对方与我讨论问题，再由我转告老师。我去过中国很多城市，喜欢这里的文化。",
    educationTitle: "教育",
    experienceTitle: "经历",
    awardTitle: "荣誉",
    skillsTitle: "技能",
    projectsTitle: "主要作品",
    languagesTitle: "语言",
    languages: "英语 · 中文 · 乌尔都语 · 普什图语",
  },
};

export const dict = { en, zh };

export type Copy = typeof en;

export const projectMedia = [
  "/media/store.avif",
  "/media/food.jpg",
  "/media/weather.jpg",
  "/media/spotify.jpg",
  "/media/game.webp",
] as const;
