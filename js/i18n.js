(function () {
  "use strict";

  var messages = {
    en: {
      "meta.title": "Maziyar Gerami | Software Engineer",
      "meta.description": "Maziyar Gerami is a Software Engineer with 8+ years of experience designing and building software systems. His core expertise is Java and backend engineering, with a focus on architecture, reliability, and maintainability. Open to remote opportunities.",
      "meta.ogDescription": "Software Engineer focused on designing and building reliable, maintainable systems, with deep experience in Java and backend engineering. Open to remote software engineering roles.",
      "meta.twitterDescription": "Software Engineer designing reliable software systems, with expertise in Java, backend engineering, and software architecture.",
      "skip": "Skip to content",
      "brand.home": "Maziyar Gerami, home",
      "nav.label": "Primary navigation",
      "language.label": "Language",
      "nav.about": "About", "nav.experience": "Experience", "nav.projects": "Projects",
      "nav.skills": "Skills", "nav.education": "Education", "nav.articles": "Articles",
      "nav.certificates": "Certificates", "nav.contact": "Contact", "nav.resume": "Résumé",
      "menu": "Menu", "menu.close": "Close", "theme.dark": "Dark mode", "theme.light": "Light mode",
      "theme.switchDark": "Switch to dark mode", "theme.switchLight": "Switch to light mode",
      "download.resume": "Download résumé", "location.tehran": "Tehran, Iran",
      "hero.title": "Software<br class=\"desktop-break\"> Engineer",
      "hero.summary": "Designing reliable software from architecture to implementation, with deep experience in Java and backend engineering.",
      "hero.availability": "Open to remote software engineering roles", "hero.explore": "Explore experience",
      "hero.highlights": "Professional highlights", "hero.years": "8+ years",
      "hero.development": "software development", "hero.architecture": "software architecture",
      "hero.remote": "Remote", "hero.opportunities": "software engineering opportunities",
      "portrait.alt": "Portrait of Maziyar Gerami", "section.about": "About",
      "section.experience": "Experience", "section.projects": "Projects", "section.skills": "Technical skills",
      "section.education": "Education", "section.articles": "My Articles", "section.certificates": "Certificates",
      "section.documents": "Résumé &amp; CV", "section.resume": "Résumé", "section.contact": "Contact Me",
      "about.p1": "Hi, I’m <strong>Maziyar Gerami</strong>, a <strong>Software Engineer</strong> with over 8 years of experience designing and building software systems, with Java and backend engineering as core specialties. My work spans system design, implementation, testing, and delivery; I weigh project constraints alongside reliability and long-term maintainability when making technical decisions. Early work with <strong>Clojure</strong> shaped my appreciation for functional programming and expressive code. Today, I focus on <strong>JDK 21</strong>, <strong>Spring Boot</strong>, and <strong>Git</strong>, and continue to develop my <strong>DevOps practices</strong>.",
      "about.p2": "I start by understanding the problem, its business needs, and its constraints, then weigh design options against their effects on quality, reliability, and the cost of future change. I keep strengthening my computer science foundations and problem-solving approach as tools and practices evolve.",
      "about.p3": "Alongside engineering work, I enjoy <strong>mentoring junior developers</strong> in Java and communication skills, translating <strong>technical documentation</strong> into Persian for the local developer community, and setting regular goals for improvement. I value clear technical communication and code that is readable, well-structured, and organized to make change easier to reason about.",
      "about.p4": "I am open to <strong>remote Software Engineer roles</strong>, especially where my experience in Java and backend engineering can contribute. I work well with teams that involve engineers in design decisions, communicate candidly, and care about the long-term quality of their systems.",
      "about.p5": "Outside of work, I enjoy exploring new technologies, experimenting with automation, and contributing to open-source projects. I love connecting with like-minded developers, sharing knowledge, and continuously expanding my understanding of the software engineering world.",
      "job.seniorJava": "Senior Java Developer", "job.softwareEngineer": "Java Software Engineer",
      "job.seniorClojure": "Senior Clojure Developer", "job.javaDeveloper": "Java Developer",
      "job.androidDeveloper": "Android Developer",
      "experience.meta1": "— Aug 2026 – Present · Remote · Tehran, Iran",
      "experience.meta2": "— Dec 2023 – Jul 2026 · Remote · Tehran, Iran",
      "experience.meta3": "— Jul 2022 – Dec 2023 · Remote · Calgary, Canada",
      "experience.meta4": "— Jan 2020 – Jun 2022 · Kermanshah Province, Iran",
      "experience.meta5": "— Sep 2017 – May 2019 · Kermanshah Province, Iran",
      "experience.meta6": "— Sep 2015 – Jul 2017 · Iran",
      "experience.desc1": "Working on enterprise-grade digital banking services, focusing on backend development, platform modernization, and scalable data management.",
      "experience.1.1": "Led the migration of legacy backend services from Java 8 to Java 17, resolving compatibility issues and modernizing the application runtime and development stack.",
      "experience.1.2": "Reduced database size from approximately 1.2 TB to 80 GB by archiving historical data, implementing data retention policies, and optimizing index management, resulting in over 50% performance improvement for some high-volume queries.",
      "experience.1.3": "Designed and implemented database partitioning and data retention strategies for high-volume tables, improving database maintainability and controlling long-term data growth.",
      "experience.1.4": "Developed and maintained scalable REST APIs and backend services using Java and Spring Boot for digital banking applications.",
      "experience.desc2": "I played a pivotal role in enhancing the Flickit open-source project by developing robust APIs and implementing best practices.",
      "experience.2.1": "Contributed to the <a href=\"https://refahyar.ir/\" target=\"_blank\" rel=\"noopener noreferrer\">Refahyar</a> fintech platform by developing a high-performance credit gateway and aggregator, enabling secure credit validation, seamless partner integrations, and scalable transaction processing.",
      "experience.2.2": "Leveraged Redis for distributed caching and rate limiting, improving response times and protecting services against excessive traffic.",
      "experience.2.3": "Transitioned from synchronous REST APIs to an asynchronous event-driven architecture using Apache Kafka, decoupling core microservices and improving system resilience and scalability.",
      "experience.2.4": "Enhanced the <a href=\"https://flickit.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Flickit</a> open-source <a href=\"https://github.com/flickit-platform/flickit-assessment\" target=\"_blank\" rel=\"noopener noreferrer\">project</a> with robust, scalable APIs using Java 17, Java 21 and Spring Boot.",
      "experience.2.5": "Built 8+ RESTful microservices following hexagonal architecture, improving modularity and testability.",
      "experience.2.6": "Integrated MinIO and PostgreSQL for efficient and scalable data storage solutions.",
      "experience.2.7": "Championed Test-Driven Development (TDD), fostering clean, maintainable codebase across 10k+ LOC.",
      "experience.2.8": "Created and deployed a Python-based Backend-for-Frontend (BFF) layer for seamless frontend integration.",
      "experience.2.9": "Developed 10+ AI-driven prompts using Spring AI to automate and enhance data assessment workflows.",
      "experience.desc3": "I successfully contributed to the development of an innovative ERP web application for the oil and gas sector, enhancing operational efficiency.",
      "experience.3.1": "Collaborated across teams using Kanban and Domain-Driven Design (DDD) to define clear application boundaries.",
      "experience.3.2": "Embraced pair programming to boost code quality and promote continuous knowledge sharing.",
      "experience.3.3": "Deployed microservices on AWS, significantly improving application scalability and reliability.",
      "experience.desc4": "I successfully contributed to the development of a comprehensive user management system that improved authentication processes for key clients.",
      "experience.4.1": "Deployed and customized Apereo CAS to enhance secure user access across multiple platforms.",
      "experience.4.2": "Built a Spring Boot application to manage users and services, increasing operational efficiency.",
      "experience.4.3": "Implemented secure authentication using SAML, CAS, and OAuth 2.0 protocols.",
      "experience.desc5": "As part of a mid-size team, I helped develop one of the most successful online taxi apps in Kermanshah, using Java for Android development.",
      "experience.5.1": "Developed the Android client to interact with server-side APIs, enabling ride booking and tracking features.",
      "experience.5.2": "Implemented wallet transactions to manage user balances within the app.",
      "experience.5.3": "Utilized SQLite for local storage of trip and user session data.",
      "experience.5.4": "Integrated Google Maps APIs (Geolocation, Geocode, Reverse Geocode) to handle origin/destination selection.",
      "experience.desc6": "Collaborating with a small team, we launched two startups: <strong>Chili</strong> (focused on cooking) and <strong>My University</strong> (university-focused social media). I was responsible for developing high-performance Android applications in Java and partially contributing to backend development.",
      "experience.6.1": "Designed and implemented MySQL databases for backend services.",
      "experience.6.2": "Built a two-level caching system using SharedPreferences and SQLite to improve performance and responsiveness.",
      "experience.6.3": "Implemented secure authentication using JWT tokens.",
      "experience.6.4": "Developed rich social features including messaging, liking, posting, and commenting within the app.",
      "label.skills": "Skills:", "skill.databasePartitioning": "Database Partitioning",
      "skill.dataRetention": "Data Retention", "skill.digitalBanking": "Digital Banking",
      "skill.legacyCode": "Legacy Code", "skill.databases": "Databases", "skill.algorithms": "Algorithms",
      "skill.publicSpeaking": "Public Speaking", "skill.mobileSecurity": "Mobile Security",
      "skill.socialApps": "Social App Development", "skill.openSource": "Open source",
      "skill.wsn": "Wireless sensor networks", "skill.socialNetworks": "Social networks",
      "skill.hybridAlgorithm": "Hybrid algorithm",
      "project.desc1": "Open-source microservices-based platform for continuous software quality assessment and engineering insights.",
      "project.desc2": "Tutorial project demonstrating how to integrate Java into Clojure applications.",
      "project.desc3": "Clojure microservice component for managing documents, developed as part of a larger system.",
      "project.desc4": "Android social media application built with Kotlin and Firebase.",
      "project.desc5": "Algorithm to locate wireless sensor nodes using the Time Difference of Arrival approach.",
      "project.desc6": "Novel algorithm for identifying communities within social network graphs.",
      "project.desc7": "Optimizes wireless sensor network layouts using the Honey Bee Colony algorithm.",
      "project.desc8": "Hybrid algorithm for suggesting friendships in social networks.",
      "project.desc9": "Collection of implementations for classic design patterns in Java.",
      "project.desc10": "Client application for the Apereo Central Authentication System (CAS) written in Kotlin.",
      "project.desc11": "Curated collection of translated technical articles and video summaries.",
      "project.desc12": "Source code for my personal portfolio website.",
      "project.desc13": "LaTeX-based CV and resume template repository.",
      "project.desc14": "Demonstrates semantic versioning practices in Java projects.",
      "project.desc15": "Java-based project related to measuring and analyzing web metrics.",
      "project.desc16": "Matlab project focusing on scheduling algorithms and optimization.",
      "project.desc17": "Java-based coding challenge repository with backend-focused tasks.",
      "project.desc18": "C-language coding practice and challenge repository.",
      "project.github": "View on GitHub", "skills.eyebrow": "Software engineering capabilities",
      "skills.backend": "Backend development", "skills.languages": "Programming languages",
      "skills.data": "Databases &amp; data", "skills.architecture": "Software architecture",
      "skills.devops": "DevOps &amp; tools", "skills.testing": "Testing",
      "education.msc": "MSc in Computer Software Engineering", "education.bsc": "BSc in Computer Software Engineering",
      "education.associate": "Associate's Degree in Computer Software Engineering", "education.grade": "Grade:",
      "education.meta1": "Science &amp; Research Branch, Islamic Azad University, Kermanshah — Oct 2015 – Sep 2017",
      "education.meta2": "Shamsipour Technical &amp; Vocational College, Tehran — Oct 2011 – Nov 2013",
      "education.meta3": "University of Kurdistan, Sanandaj — Sep 2008 – Nov 2010",
      "education.desc1": "Focused on Big Data, Cloud Computing, Image Processing, and Data Mining. For my thesis, I proposed a novel scheduling mechanism for IoT Big Data in cloud environments.",
      "education.desc2": "Designed and implemented a routing system for urban public transportation using Java EE as my thesis project.",
      "education.desc3": "As a final project, I developed a painting application similar to Windows Paint, using Java Swing with full drawing features.",
      "articles.scholar": "View full list on Google Scholar", "articles.arrow": "→", "articles.ssrn": "Available at SSRN", "certificates.eyebrow": "Professional development",
      "certificate.view": "View", "certificate.download": "Download", "certificate.dialog": "Certificate preview",
      "certificate.close": "Close certificate preview", "certificate.closeButton": "Close",
      "certificate.previewPrefix": "Preview certificate:",
      "documents.eyebrow": "Documents", "documents.preview": "Preview PDF", "documents.resumeTitle": "Résumé of Maziyar Gerami",
      "documents.downloadResume": "Download PDF Résumé", "documents.cv": "CV", "documents.cvTitle": "CV of Maziyar Gerami",
      "documents.downloadCV": "Download PDF CV", "contact.location": "Location",
      "contact.intro": "If you'd like to get in touch, feel free to send me an email or reach out through social platforms.",
      "contact.emailLabel": "Email:", "contact.githubLabel": "GitHub:", "contact.linkedinLabel": "LinkedIn:",
      "contact.telegramLabel": "Telegram:", "contact.or": "Or directly", "contact.meeting": "schedule a meeting via Calendly",
      "contact.name": "Your Name", "contact.email": "Your Email", "contact.message": "Message", "contact.send": "Send Message",
      "common.close": "Close", "footer.rights": "All rights reserved.", "footer.top": "Back to top ↑",
      "thanks.metaTitle": "Thank You | Maziyar Gerami", "thanks.eyebrow": "Message received", "thanks.title": "Thank You!",
      "thanks.message": "Your message has been successfully sent. I will get back to you as soon as possible.",
      "thanks.home": "Back to Home"
    },
    fa: {
      "meta.title": "مازیار گرامی | مهندس نرم‌افزار",
      "meta.description": "مازیار گرامی مهندس نرم‌افزار است و بیش از ۸ سال تجربه در طراحی و ساخت سامانه‌های نرم‌افزاری دارد. تخصص اصلی او Java و مهندسی Backend است و در کار خود به معماری، پایداری و نگهداشت‌پذیری توجه می‌کند. آمادهٔ همکاری دورکار.",
      "meta.ogDescription": "مهندس نرم‌افزار با تخصص Java و Backend؛ از طراحی سامانه و سنجش گزینه‌های فنی تا پیاده‌سازی و کیفیت نرم‌افزار. آمادهٔ همکاری دورکار.",
      "meta.twitterDescription": "مهندس نرم‌افزار با تجربه در طراحی سامانه، Java، مهندسی Backend و معماری نرم‌افزار.",
      "skip": "رفتن به محتوای اصلی",
      "brand.home": "مازیار گرامی، صفحهٔ اصلی",
      "nav.label": "ناوبری اصلی", "language.label": "زبان",
      "nav.about": "دربارهٔ من", "nav.experience": "سوابق کاری", "nav.projects": "پروژه‌ها",
      "nav.skills": "مهارت‌ها", "nav.education": "تحصیلات", "nav.articles": "مقاله‌ها",
      "nav.certificates": "گواهی‌نامه‌ها", "nav.contact": "تماس", "nav.resume": "رزومه",
      "menu": "منو", "menu.close": "بستن منو", "theme.dark": "حالت تیره", "theme.light": "حالت روشن",
      "theme.switchDark": "تغییر به حالت تیره", "theme.switchLight": "تغییر به حالت روشن",
      "download.resume": "دریافت رزومه", "location.tehran": "تهران، ایران",
      "hero.title": "مهندس نرم‌افزار با تخصص <bdi dir=\"ltr\">Java</bdi>",
      "hero.summary": "طراحی و ساخت سامانه‌های نرم‌افزاری قابل‌اعتماد، با توجه به معماری و نگهداشت‌پذیری.",
      "hero.availability": "آمادهٔ همکاری دورکار در جایگاه مهندس نرم‌افزار", "hero.explore": "مشاهدهٔ سوابق کاری",
      "hero.highlights": "خلاصهٔ سوابق حرفه‌ای", "hero.years": "بیش از ۸ سال",
      "hero.development": "توسعهٔ نرم‌افزار", "hero.architecture": "معماری نرم‌افزار",
      "hero.remote": "دورکار", "hero.opportunities": "فرصت‌های مهندسی نرم‌افزار",
      "portrait.alt": "پرترهٔ مازیار گرامی", "section.about": "دربارهٔ من",
      "section.experience": "سوابق کاری", "section.projects": "پروژه‌ها", "section.skills": "مهارت‌های فنی",
      "section.education": "تحصیلات", "section.articles": "مقاله‌های من", "section.certificates": "گواهی‌نامه‌ها",
      "section.documents": "رزومه و سوابق تحصیلی", "section.resume": "رزومه", "section.contact": "تماس با من",
      "about.p1": "سلام، من <strong>مازیار گرامی</strong> هستم؛ <strong>مهندس نرم‌افزار</strong> با بیش از ۸ سال تجربه در طراحی و ساخت سامانه‌های نرم‌افزاری. تخصص اصلی‌ام <bdi dir=\"ltr\">Java</bdi> و مهندسی بخش <bdi dir=\"ltr\">Backend</bdi> است و در مسیر طراحی، پیاده‌سازی، آزمون و ارائهٔ نرم‌افزار فعالیت کرده‌ام. در تصمیم‌های فنی، محدودیت‌های پروژه را در کنار پایداری و نگهداشت‌پذیری در نظر می‌گیرم. کار با <bdi dir=\"ltr\">Clojure</bdi> در سال‌های نخست مسیر حرفه‌ای‌ام، علاقه‌ام به برنامه‌نویسی تابعی و کد روشن را شکل داد. اکنون بیشتر با <bdi dir=\"ltr\">JDK 21</bdi>، <bdi dir=\"ltr\">Spring Boot</bdi> و <bdi dir=\"ltr\">Git</bdi> کار می‌کنم و روش‌های <bdi dir=\"ltr\">DevOps</bdi> را نیز دنبال می‌کنم.",
      "about.p2": "در هر کار می‌کوشم ابتدا مسئله، نیازهای کسب‌وکار و محدودیت‌ها را روشن کنم و سپس گزینه‌های طراحی را با توجه به اثرشان بر کیفیت، پایداری و هزینهٔ تغییر در آینده بسنجم. هم‌زمان دانش علوم کامپیوتر و روش حل مسئله‌ام را با تحول ابزارها و شیوه‌های مهندسی گسترش می‌دهم.",
      "about.p3": "در کنار کار مهندسی، از راهنمایی برنامه‌نویسان تازه‌کار در <bdi dir=\"ltr\">Java</bdi> و مهارت‌های ارتباطی، ترجمهٔ مستندات فنی به فارسی برای جامعهٔ برنامه‌نویسان و تعیین هدف‌های منظم برای پیشرفت لذت می‌برم. ارتباط فنی روشن و کدی را ارزشمند می‌دانم که خوانا و خوش‌ساخت باشد و فهم و اعمال تغییر در آن دشوار نباشد.",
      "about.p4": "برای همکاری دورکار در جایگاه <strong>مهندس نرم‌افزار</strong> آماده‌ام؛ به‌ویژه در تیم‌هایی که تجربه‌ام در <bdi dir=\"ltr\">Java</bdi> و مهندسی <bdi dir=\"ltr\">Backend</bdi> برایشان مفید باشد. از همکاری در تیم‌هایی استقبال می‌کنم که مهندسان در تصمیم‌های طراحی نقش دارند، ارتباط و بازخورد روشن است و کیفیت بلندمدت سامانه جدی گرفته می‌شود.",
      "about.p5": "خارج از محیط کار، از آشنایی با فناوری‌های تازه، آزمودن روش‌های خودکارسازی و مشارکت در پروژه‌های متن‌باز لذت می‌برم. ارتباط با برنامه‌نویسان هم‌فکر، به‌اشتراک‌گذاری دانش و گسترش پیوستهٔ شناخت خود از مهندسی نرم‌افزار برایم ارزشمند است.",
      "job.seniorJava": "برنامه‌نویس ارشد Java", "job.softwareEngineer": "مهندس نرم‌افزار Java",
      "job.seniorClojure": "برنامه‌نویس ارشد Clojure", "job.javaDeveloper": "برنامه‌نویس Java",
      "job.androidDeveloper": "برنامه‌نویس Android",
      "experience.meta1": "— آگوست ۲۰۲۶ تا اکنون · دورکار · تهران، ایران",
      "experience.meta2": "— دسامبر ۲۰۲۳ تا جولای ۲۰۲۶ · دورکار · تهران، ایران",
      "experience.meta3": "— جولای ۲۰۲۲ تا دسامبر ۲۰۲۳ · دورکار · کلگری، کانادا",
      "experience.meta4": "— ژانویه ۲۰۲۰ تا ژوئن ۲۰۲۲ · استان کرمانشاه، ایران",
      "experience.meta5": "— سپتامبر ۲۰۱۷ تا مه ۲۰۱۹ · استان کرمانشاه، ایران",
      "experience.meta6": "— سپتامبر ۲۰۱۵ تا جولای ۲۰۱۷ · ایران",
      "experience.desc1": "در توسعهٔ خدمات بانکداری دیجیتال سازمانی مشارکت دارم و بر توسعهٔ Backend، نوسازی پلتفرم و مدیریت داده در مقیاس بالا تمرکز می‌کنم.",
      "experience.1.1": "مهاجرت سرویس‌های قدیمی Backend را از <bdi dir=\"ltr\">Java 8</bdi> به <bdi dir=\"ltr\">Java 17</bdi> هدایت کردم؛ ناسازگاری‌ها را برطرف کردم و محیط اجرا و پشتهٔ توسعهٔ برنامه را به‌روز کردم.",
      "experience.1.2": "با بایگانی داده‌های تاریخی، تعریف سیاست‌های نگهداری داده و بهینه‌سازی مدیریت ایندکس‌ها، حجم پایگاه داده را از حدود <bdi dir=\"ltr\">1.2 TB</bdi> به <bdi dir=\"ltr\">80 GB</bdi> کاهش دادم. در برخی پرس‌وجوهای پرترافیک، این کار بیش از <bdi dir=\"ltr\">50%</bdi> بهبود عملکرد به همراه داشت.",
      "experience.1.3": "راهبردهای پارتیشن‌بندی پایگاه داده و نگهداری داده را برای جدول‌های پرتراکنش طراحی و پیاده‌سازی کردم تا نگهداشت پایگاه داده آسان‌تر شود و رشد بلندمدت داده‌ها کنترل شود.",
      "experience.1.4": "برای اپلیکیشن‌های بانکداری دیجیتال، <bdi dir=\"ltr\">REST API</bdi>‌ها و سرویس‌های Backend مقیاس‌پذیر را با <bdi dir=\"ltr\">Java</bdi> و <bdi dir=\"ltr\">Spring Boot</bdi> توسعه دادم و نگهداشت کردم.",
      "experience.desc2": "با توسعهٔ <bdi dir=\"ltr\">API</bdi>‌های پایدار و به‌کارگیری بهترین شیوه‌های توسعه، نقش مؤثری در بهبود پروژهٔ متن‌باز <bdi dir=\"ltr\">Flickit</bdi> داشتم.",
      "experience.2.1": "در پلتفرم فناوری مالی <bdi dir=\"ltr\"><a href=\"https://refahyar.ir/\" target=\"_blank\" rel=\"noopener noreferrer\">Refahyar</a></bdi>، در توسعهٔ درگاه و تجمیع‌گر اعتبار با کارایی بالا مشارکت کردم؛ راهکاری برای اعتبارسنجی امن، اتصال یکپارچه به شرکا و پردازش تراکنش در مقیاس بالا.",
      "experience.2.2": "از <bdi dir=\"ltr\">Redis</bdi> برای کش توزیع‌شده و محدودسازی نرخ درخواست استفاده کردم تا زمان پاسخ بهتر شود و سرویس‌ها در برابر ترافیک بیش‌ازحد محافظت شوند.",
      "experience.2.3": "معماری را از <bdi dir=\"ltr\">REST API</bdi>‌های همگام به معماری ناهمگام و رویدادمحور با <bdi dir=\"ltr\">Apache Kafka</bdi> تغییر دادم؛ با جداسازی میکروسرویس‌های اصلی، تاب‌آوری و مقیاس‌پذیری سامانه را بهبود دادم.",
      "experience.2.4": "در پروژهٔ متن‌باز <bdi dir=\"ltr\"><a href=\"https://flickit.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Flickit</a></bdi>، با توسعهٔ <bdi dir=\"ltr\"><a href=\"https://github.com/flickit-platform/flickit-assessment\" target=\"_blank\" rel=\"noopener noreferrer\">API</a></bdi>‌های پایدار و مقیاس‌پذیر با <bdi dir=\"ltr\">Java 17</bdi>، <bdi dir=\"ltr\">Java 21</bdi> و <bdi dir=\"ltr\">Spring Boot</bdi> مشارکت کردم.",
      "experience.2.5": "بیش از ۸ میکروسرویس مبتنی بر <bdi dir=\"ltr\">REST</bdi> را با معماری شش‌ضلعی ساختم تا ماژولار بودن و آزمون‌پذیری افزایش یابد.",
      "experience.2.6": "<bdi dir=\"ltr\">MinIO</bdi> و <bdi dir=\"ltr\">PostgreSQL</bdi> را برای ذخیره‌سازی کارآمد و مقیاس‌پذیر داده یکپارچه کردم.",
      "experience.2.7": "از توسعهٔ آزمون‌محور (<bdi dir=\"ltr\">TDD</bdi>) پشتیبانی کردم و به شکل‌گیری کدی تمیز و نگهداشت‌پذیر در بیش از <bdi dir=\"ltr\">10k LOC</bdi> کمک کردم.",
      "experience.2.8": "یک لایهٔ <bdi dir=\"ltr\">Backend-for-Frontend (BFF)</bdi> با <bdi dir=\"ltr\">Python</bdi> ساختم و مستقر کردم تا اتصال به Frontend یکپارچه شود.",
      "experience.2.9": "بیش از ۱۰ پرامپت مبتنی بر هوش مصنوعی با <bdi dir=\"ltr\">Spring AI</bdi> توسعه دادم تا روندهای ارزیابی داده خودکار و کارآمدتر شوند.",
      "experience.desc3": "در توسعهٔ یک اپلیکیشن وب نوآورانهٔ <bdi dir=\"ltr\">ERP</bdi> برای صنعت نفت و گاز مشارکت کردم و به بهبود کارایی عملیات کمک کردم.",
      "experience.3.1": "برای تعیین مرزهای روشن اپلیکیشن، با استفاده از <bdi dir=\"ltr\">Kanban</bdi> و طراحی دامنه‌محور (<bdi dir=\"ltr\">DDD</bdi>) با تیم‌های مختلف همکاری کردم.",
      "experience.3.2": "با برنامه‌نویسی دونفره به بهبود کیفیت کد و تبادل مستمر دانش کمک کردم.",
      "experience.3.3": "میکروسرویس‌ها را روی <bdi dir=\"ltr\">AWS</bdi> مستقر کردم و مقیاس‌پذیری و اطمینان‌پذیری اپلیکیشن را به شکل چشمگیری افزایش دادم.",
      "experience.desc4": "در توسعهٔ سامانهٔ جامع مدیریت کاربران مشارکت کردم؛ سامانه‌ای که فرایندهای احراز هویت مشتریان کلیدی را بهبود داد.",
      "experience.4.1": "<bdi dir=\"ltr\">Apereo CAS</bdi> را مستقر و متناسب‌سازی کردم تا دسترسی امن کاربران در چندین پلتفرم بهبود یابد.",
      "experience.4.2": "اپلیکیشنی با <bdi dir=\"ltr\">Spring Boot</bdi> برای مدیریت کاربران و سرویس‌ها ساختم که کارایی عملیات را افزایش داد.",
      "experience.4.3": "احراز هویت امن را با پروتکل‌های <bdi dir=\"ltr\">SAML</bdi>، <bdi dir=\"ltr\">CAS</bdi> و <bdi dir=\"ltr\">OAuth 2.0</bdi> پیاده‌سازی کردم.",
      "experience.desc5": "در تیمی متوسط، در توسعهٔ یکی از اپلیکیشن‌های موفق تاکسی اینترنتی در کرمانشاه مشارکت داشتم و برای توسعهٔ <bdi dir=\"ltr\">Android</bdi> از <bdi dir=\"ltr\">Java</bdi> استفاده کردم.",
      "experience.5.1": "کلاینت <bdi dir=\"ltr\">Android</bdi> را برای ارتباط با <bdi dir=\"ltr\">API</bdi>‌های سمت سرور توسعه دادم تا امکان درخواست و رهگیری سفر فراهم شود.",
      "experience.5.2": "تراکنش‌های کیف پول را برای مدیریت موجودی کاربران در اپلیکیشن پیاده‌سازی کردم.",
      "experience.5.3": "از <bdi dir=\"ltr\">SQLite</bdi> برای ذخیره‌سازی محلی اطلاعات سفر و نشست کاربر استفاده کردم.",
      "experience.5.4": "<bdi dir=\"ltr\">Google Maps API</bdi>‌ها (مکان‌یابی، نشانی‌یابی و نشانی‌یابی معکوس) را برای انتخاب مبدأ و مقصد یکپارچه کردم.",
      "experience.desc6": "با همکاری یک تیم کوچک، دو استارتاپ راه‌اندازی کردیم: <bdi dir=\"ltr\"><strong>Chili</strong></bdi> در حوزهٔ آشپزی و <bdi dir=\"ltr\"><strong>My University</strong></bdi>، شبکهٔ اجتماعی دانشگاهی. مسئولیت توسعهٔ اپلیکیشن‌های پرسرعت <bdi dir=\"ltr\">Android</bdi> با <bdi dir=\"ltr\">Java</bdi> را بر عهده داشتم و بخشی از توسعهٔ Backend را نیز انجام می‌دادم.",
      "experience.6.1": "پایگاه‌های دادهٔ <bdi dir=\"ltr\">MySQL</bdi> را برای سرویس‌های Backend طراحی و پیاده‌سازی کردم.",
      "experience.6.2": "برای بهبود کارایی و پاسخ‌گویی، سامانهٔ کش دومرحله‌ای با <bdi dir=\"ltr\">SharedPreferences</bdi> و <bdi dir=\"ltr\">SQLite</bdi> ساختم.",
      "experience.6.3": "احراز هویت امن را با توکن‌های <bdi dir=\"ltr\">JWT</bdi> پیاده‌سازی کردم.",
      "experience.6.4": "قابلیت‌های اجتماعی متنوعی از جمله پیام‌رسانی، پسندیدن، انتشار مطلب و ثبت دیدگاه را در اپلیکیشن توسعه دادم.",
      "label.skills": "مهارت‌ها:", "skill.databasePartitioning": "پارتیشن‌بندی پایگاه داده",
      "skill.dataRetention": "نگهداری داده", "skill.digitalBanking": "بانکداری دیجیتال",
      "skill.legacyCode": "کد قدیمی", "skill.databases": "پایگاه‌های داده", "skill.algorithms": "الگوریتم‌ها",
      "skill.publicSpeaking": "سخنرانی", "skill.mobileSecurity": "امنیت موبایل",
      "skill.socialApps": "توسعهٔ اپلیکیشن اجتماعی", "skill.openSource": "متن‌باز",
      "skill.wsn": "شبکه‌های حسگر بی‌سیم", "skill.socialNetworks": "شبکه‌های اجتماعی",
      "skill.hybridAlgorithm": "الگوریتم ترکیبی",
      "project.desc1": "پلتفرمی متن‌باز و مبتنی بر میکروسرویس برای ارزیابی پیوستهٔ کیفیت نرم‌افزار و ارائهٔ بینش‌های مهندسی.",
      "project.desc2": "پروژه‌ای آموزشی که روش یکپارچه‌سازی <bdi dir=\"ltr\">Java</bdi> در اپلیکیشن‌های <bdi dir=\"ltr\">Clojure</bdi> را نشان می‌دهد.",
      "project.desc3": "جزئی از یک سامانهٔ بزرگ‌تر برای مدیریت اسناد که به‌صورت میکروسرویسی با <bdi dir=\"ltr\">Clojure</bdi> توسعه یافته است.",
      "project.desc4": "اپلیکیشن شبکهٔ اجتماعی برای <bdi dir=\"ltr\">Android</bdi> که با <bdi dir=\"ltr\">Kotlin</bdi> و <bdi dir=\"ltr\">Firebase</bdi> ساخته شده است.",
      "project.desc5": "الگوریتمی برای مکان‌یابی گره‌های حسگر بی‌سیم با روش اختلاف زمان دریافت (<bdi dir=\"ltr\">TDOA</bdi>).",
      "project.desc6": "الگوریتمی نو برای شناسایی اجتماع‌ها در گراف‌های شبکه‌های اجتماعی.",
      "project.desc7": "چیدمان شبکه‌های حسگر بی‌سیم را با الگوریتم کلونی زنبور عسل بهینه می‌کند.",
      "project.desc8": "الگوریتمی ترکیبی برای پیشنهاد دوستی در شبکه‌های اجتماعی.",
      "project.desc9": "مجموعه‌ای از پیاده‌سازی الگوهای طراحی کلاسیک با <bdi dir=\"ltr\">Java</bdi>.",
      "project.desc10": "اپلیکیشن کلاینت سامانهٔ احراز هویت متمرکز <bdi dir=\"ltr\">Apereo CAS</bdi> که با <bdi dir=\"ltr\">Kotlin</bdi> نوشته شده است.",
      "project.desc11": "مجموعه‌ای گزیده از مقاله‌های فنی ترجمه‌شده و خلاصهٔ ویدئوها.",
      "project.desc12": "کد منبع وب‌سایت شخصی من.",
      "project.desc13": "مخزن قالب رزومه و سوابق تحصیلی مبتنی بر <bdi dir=\"ltr\">LaTeX</bdi>.",
      "project.desc14": "روش‌های نسخه‌بندی معنایی را در پروژه‌های <bdi dir=\"ltr\">Java</bdi> نمایش می‌دهد.",
      "project.desc15": "پروژه‌ای مبتنی بر <bdi dir=\"ltr\">Java</bdi> برای سنجش و تحلیل شاخص‌های وب.",
      "project.desc16": "پروژه‌ای با <bdi dir=\"ltr\">MATLAB</bdi> دربارهٔ الگوریتم‌های زمان‌بندی و بهینه‌سازی.",
      "project.desc17": "مخزن تمرین‌های برنامه‌نویسی <bdi dir=\"ltr\">Java</bdi> با تمرکز بر مسائل Backend.",
      "project.desc18": "مخزن تمرین برنامه‌نویسی و چالش‌های زبان <bdi dir=\"ltr\">C</bdi>.",
      "project.github": "مشاهده در <bdi dir=\"ltr\">GitHub</bdi>", "skills.eyebrow": "توانمندی‌های مهندسی نرم‌افزار",
      "skills.backend": "توسعهٔ Backend", "skills.languages": "زبان‌های برنامه‌نویسی",
      "skills.data": "پایگاه‌های داده و مدیریت داده", "skills.architecture": "معماری نرم‌افزار",
      "skills.devops": "DevOps و ابزارها", "skills.testing": "آزمون نرم‌افزار",
      "education.msc": "کارشناسی ارشد مهندسی نرم‌افزار کامپیوتر",
      "education.bsc": "کارشناسی مهندسی نرم‌افزار کامپیوتر",
      "education.associate": "کاردانی مهندسی نرم‌افزار کامپیوتر", "education.grade": "معدل:",
      "education.meta1": "<bdi dir=\"ltr\">Science &amp; Research Branch, Islamic Azad University</bdi>، کرمانشاه — اکتبر ۲۰۱۵ تا سپتامبر ۲۰۱۷",
      "education.meta2": "<bdi dir=\"ltr\">Shamsipour Technical &amp; Vocational College</bdi>، تهران — اکتبر ۲۰۱۱ تا نوامبر ۲۰۱۳",
      "education.meta3": "<bdi dir=\"ltr\">University of Kurdistan</bdi>، سنندج — سپتامبر ۲۰۰۸ تا نوامبر ۲۰۱۰",
      "education.desc1": "در این دوره بر داده‌های حجیم، رایانش ابری، پردازش تصویر و داده‌کاوی تمرکز داشتم. برای پایان‌نامه، سازوکاری نو برای زمان‌بندی داده‌های حجیم اینترنت اشیا در محیط‌های ابری پیشنهاد کردم.",
      "education.desc2": "به‌عنوان پروژهٔ پایان‌نامه، سامانه‌ای برای مسیریابی حمل‌ونقل عمومی شهری با <bdi dir=\"ltr\">Java EE</bdi> طراحی و پیاده‌سازی کردم.",
      "education.desc3": "برای پروژهٔ پایانی، با <bdi dir=\"ltr\">Java Swing</bdi> اپلیکیشنی نقاشی شبیه <bdi dir=\"ltr\">Windows Paint</bdi> با امکانات کامل ترسیم ساختم.",
      "articles.scholar": "مشاهدهٔ فهرست کامل در <bdi dir=\"ltr\">Google Scholar</bdi>", "articles.arrow": "←", "articles.ssrn": "متن مقاله در <bdi dir=\"ltr\">SSRN</bdi> در دسترس است", "certificates.eyebrow": "یادگیری و توسعهٔ حرفه‌ای",
      "certificate.view": "مشاهده", "certificate.download": "دریافت", "certificate.dialog": "پیش‌نمایش گواهی‌نامه",
      "certificate.close": "بستن پیش‌نمایش گواهی‌نامه", "certificate.closeButton": "بستن",
      "certificate.previewPrefix": "پیش‌نمایش گواهی‌نامه:",
      "documents.eyebrow": "مدارک", "documents.preview": "پیش‌نمایش PDF", "documents.resumeTitle": "رزومهٔ مازیار گرامی",
      "documents.downloadResume": "دریافت رزومه به‌شکل PDF", "documents.cv": "سوابق تحصیلی",
      "documents.cvTitle": "سوابق تحصیلی مازیار گرامی", "documents.downloadCV": "دریافت سوابق تحصیلی به‌شکل PDF",
      "contact.location": "موقعیت مکانی",
      "contact.intro": "برای ارتباط با من می‌توانید ایمیل بفرستید یا از راه شبکه‌های اجتماعی پیام دهید.",
      "contact.emailLabel": "ایمیل:", "contact.githubLabel": "GitHub:", "contact.linkedinLabel": "LinkedIn:",
      "contact.telegramLabel": "Telegram:", "contact.or": "یا از طریق <bdi dir=\"ltr\">Calendly</bdi>",
      "contact.meeting": "زمانی برای گفت‌وگو رزرو کنید",
      "contact.name": "نام شما", "contact.email": "ایمیل شما", "contact.message": "پیام", "contact.send": "ارسال پیام",
      "common.close": "بستن", "footer.rights": "تمامی حقوق محفوظ است.", "footer.top": "بازگشت به بالا ↑",
      "thanks.metaTitle": "سپاسگزارم | مازیار گرامی", "thanks.eyebrow": "پیام دریافت شد", "thanks.title": "سپاسگزارم!",
      "thanks.message": "پیام شما با موفقیت ارسال شد. در اولین فرصت با شما تماس می‌گیرم.",
      "thanks.home": "بازگشت به صفحهٔ اصلی"
    }
  };

  var root = document.documentElement;
  var languageButtons = document.querySelectorAll("[data-language]");
  var sourceMarkup = new WeakMap();
  var sourceAttributes = new WeakMap();
  var sourceLanguages = new WeakMap();

  function setEnglishLanguage(element, language) {
    if (!sourceLanguages.has(element)) sourceLanguages.set(element, element.getAttribute("lang"));
    if (language === "fa") element.setAttribute("lang", "en");
    else {
      var original = sourceLanguages.get(element);
      if (original) element.setAttribute("lang", original);
      else element.removeAttribute("lang");
    }
  }

  function activeLanguage() {
    return root.lang === "fa" ? "fa" : "en";
  }

  function getMessage(key) {
    return messages[activeLanguage()][key] || messages.en[key] || key;
  }

  function clearQueryPreference(name) {
    var url = new URL(window.location.href);
    if (!url.searchParams.has(name)) return;
    url.searchParams.delete(name);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }

  function setLocalizedDate(element, language) {
    if (!element.dataset.sourceDate) element.dataset.sourceDate = element.textContent.trim();
    if (language === "en") {
      element.textContent = element.dataset.sourceDate;
      return;
    }

    var source = element.dataset.sourceDate;
    var pieces = source.split(/\s+[—–-]\s+/);
    var issuer = pieces[0];
    var date = pieces[1] || "";
    var parts = date.match(/^([A-Za-z]+)\s+(\d{4})$/);
    var months = { Jan: "ژانویه", Feb: "فوریه", Mar: "مارس", Apr: "آوریل", May: "مه", Jun: "ژوئن", Jul: "جولای", Aug: "آگوست", Sep: "سپتامبر", Oct: "اکتبر", Nov: "نوامبر", Dec: "دسامبر",
      January: "ژانویه", February: "فوریه", March: "مارس", April: "آوریل", June: "ژوئن", July: "جولای", August: "آگوست", September: "سپتامبر", October: "اکتبر", November: "نوامبر", December: "دسامبر" };
    if (!parts || !months[parts[1]]) return;
    var localizedYear = new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(Number(parts[2]));
    var localizedDate = months[parts[1]] + " " + localizedYear;
    element.innerHTML = "<bdi dir=\"ltr\" lang=\"en\">" + issuer + "</bdi> <span aria-hidden=\"true\">·</span> " + localizedDate;
  }

  function translate(language) {
    var nextLanguage = language === "fa" ? "fa" : "en";
    root.lang = nextLanguage;
    root.dir = nextLanguage === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      if (!sourceMarkup.has(element)) sourceMarkup.set(element, element.innerHTML);
      element.innerHTML = nextLanguage === "en" ? sourceMarkup.get(element) : getMessage(element.dataset.i18n);
    });

    ["aria-label", "alt", "title"].forEach(function (attribute) {
      var dataName = "dataI18n" + attribute.split("-").map(function (part) {
        return part.charAt(0).toUpperCase() + part.slice(1);
      }).join("");
      document.querySelectorAll("[" + dataName.replace(/[A-Z]/g, function (letter) { return "-" + letter.toLowerCase(); }) + "]").forEach(function (element) {
        var stored = sourceAttributes.get(element) || {};
        if (!stored[attribute]) stored[attribute] = element.getAttribute(attribute) || "";
        sourceAttributes.set(element, stored);
        var key = element.getAttribute(dataName.replace(/[A-Z]/g, function (letter) { return "-" + letter.toLowerCase(); }));
        element.setAttribute(attribute, nextLanguage === "en" ? stored[attribute] : getMessage(key));
      });
    });

    var isConfirmationPage = Boolean(document.querySelector(".confirmation-main"));
    document.title = getMessage(isConfirmationPage ? "thanks.metaTitle" : "meta.title");
    var requestedLanguage = new URLSearchParams(window.location.search).get("lang");
    var canonicalUrl = "https://maziyar-gerami.ir/";
    if (!isConfirmationPage && (requestedLanguage === "en" || requestedLanguage === "fa") && requestedLanguage === nextLanguage) {
      canonicalUrl += "?lang=" + requestedLanguage;
    }
    var canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.href = canonicalUrl;
    var description = document.querySelector('meta[name="description"]');
    var ogDescription = document.querySelector('meta[property="og:description"]');
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var twitterTitle = document.querySelector('meta[name="twitter:title"]');
    var twitterDescription = document.querySelector('meta[name="twitter:description"]');
    var ogImageAlt = document.querySelector('meta[property="og:image:alt"]');
    if (description) description.content = getMessage("meta.description");
    if (ogDescription) ogDescription.content = getMessage("meta.ogDescription");
    if (ogTitle) ogTitle.content = document.title;
    if (twitterTitle) twitterTitle.content = document.title;
    if (twitterDescription) twitterDescription.content = getMessage("meta.twitterDescription");
    if (ogImageAlt) ogImageAlt.content = getMessage("portrait.alt");
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = nextLanguage === "fa" ? "fa_IR" : "en_US";
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && !isConfirmationPage) ogUrl.content = canonicalUrl;

    languageButtons.forEach(function (button) {
      var selected = button.dataset.language === nextLanguage;
      if (!button.dataset.sourceText) button.dataset.sourceText = button.textContent;
      button.textContent = button.dataset.language === "en" && nextLanguage === "fa"
        ? "English" : button.dataset.sourceText;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-active", selected);
    });

    document.querySelectorAll(".certificate-card > p").forEach(function (element) {
      setLocalizedDate(element, nextLanguage);
    });
    document.querySelectorAll("[data-fa-number]").forEach(function (element) {
      element.textContent = nextLanguage === "fa"
        ? new Intl.NumberFormat("fa-IR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Number(element.dataset.faNumber))
        : element.dataset.faNumber;
    });
    document.querySelectorAll('[dir="ltr"]').forEach(function (element) { setEnglishLanguage(element, nextLanguage); });
    document.querySelectorAll(".project-card__title, .certificate-card h3, .article-entry > a, .skill-list li:not([data-i18n]), .tag-list li:not([data-i18n])")
      .forEach(function (element) { setEnglishLanguage(element, nextLanguage); });
    document.querySelectorAll(".certificate-preview").forEach(function (button) {
      if (!button.dataset.sourceLabel) button.dataset.sourceLabel = button.getAttribute("aria-label") || "";
      var title = button.querySelector("img");
      var name = title ? title.alt : "";
      button.setAttribute("aria-label", nextLanguage === "fa"
        ? getMessage("certificate.previewPrefix") + " \u2068" + name + "\u2069"
        : button.dataset.sourceLabel);
    });

    try { window.localStorage.setItem("portfolio-language", nextLanguage); } catch (error) { /* Language remains active for this visit. */ }
    document.dispatchEvent(new CustomEvent("portfolio:languagechange", { detail: { language: nextLanguage } }));
  }

  window.PortfolioI18n = { t: getMessage, language: activeLanguage, setLanguage: translate, clearQueryPreference: clearQueryPreference };
  languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      translate(button.dataset.language);
      clearQueryPreference("lang");
    });
  });
  translate(activeLanguage());
})();
