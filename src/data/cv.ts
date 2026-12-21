import type { Locale } from '@/i18n/ui';

export interface CvExperienceItem {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
}

export interface CvProjectItem {
  name: string;
  meta: string;
  url?: string;
  bullets: string[];
}

export interface CvSkillGroup {
  label: string;
  items: string;
}

export interface CvVolunteeringItem {
  role: string;
  organization: string;
  period: string;
  detail?: string;
}

export interface CvData {
  role: string;
  location: string;
  summary: string;
  experience: CvExperienceItem[];
  education: {
    degree: string;
    school: string;
    period: string;
    location: string;
  };
  awards: {
    title: string;
    detail: string;
    year: string;
  }[];
  projects: CvProjectItem[];
  skills: CvSkillGroup[];
  certifications: {
    title: string;
    issuer: string;
    date: string;
  }[];
  volunteering: CvVolunteeringItem[];
}

export const CV_DATA: Record<Locale, CvData> = {
  en: {
    role: 'Game Developer',
    location: 'Ankara, Turkey',
    summary:
      'Game Developer with hands-on Unity, VR, multiplayer (Photon Fusion 2), mobile, and game jam experience across internships and shipped projects. Builds gameplay systems, Active Ragdoll physics, data-driven modding frameworks in C# (Bannerlord/Harmony) and Java (Minecraft Fabric/NeoForge), and GenAI/RAG simulation pipelines.',
    experience: [
      {
        role: 'Intern Unity Developer',
        company: 'Wide Game Studio',
        location: 'Kayseri',
        period: 'Jul 2025 – Aug 2025',
        bullets: [
          'Built a PC moderation system for Gravi VR using Unity and Photon Fusion 2, removing the need for VR hardware during moderation and improving speed and control precision.',
        ],
      },
      {
        role: 'Intern Unity Developer',
        company: 'Bera Ar-Ge Yazılım',
        location: 'Ankara',
        period: 'Jul 2024 – Aug 2024',
        bullets: [
          'Contributed to Unity mobile game development and implemented foundational performance optimizations for mobile targets.',
        ],
      },
      {
        role: 'Software Engineering Intern',
        company: 'Bimser',
        period: 'Jun 2023 – Jul 2023',
        bullets: [
          'Developed backend services and cross-platform apps using ASP.NET, Node.js, React Native, and Flutter.',
          'Managed database operations and message queuing with PostgreSQL, MongoDB, and RabbitMQ.',
        ],
      },
      {
        role: 'Project Intern',
        company: 'Ommer Hotel',
        period: 'Apr 2023 – Jun 2023',
        bullets: [
          'Built mobile application features in Flutter/Dart supporting internal hotel services and guest operations.',
        ],
      },
    ],
    education: {
      degree: 'B.S. in Computer Engineering',
      school: 'Gazi University',
      period: '2023 – Expected 2027',
      location: 'Ankara, Turkey',
    },
    awards: [
      {
        title: 'TeknoJam’24 — 1st Place Winner',
        detail: 'Erciyes University IT Club Game Jam · Cranberry Nightmares',
        year: '2024',
      },
    ],
    projects: [
      {
        name: 'Mount & Blade II: Bannerlord Open-Source Modding',
        meta: 'C#, Harmony, XML, MCM · Apr 2026 – Present',
        url: 'https://www.nexusmods.com/profile/ciaodar/mods',
        bullets: [
          'Developed and maintained 6 published Bannerlord mods on NexusMods totaling 15,100+ unique and 23,200+ combined downloads (Sell Me Slave, Just Give Up Man!, Not a Noble, Not Left 4 Dead, Questliner Framework, Scavenger Pigeons).',
          'Designed Questliner Framework, a data-driven XML quest engine separating generic C# conditions, actions, and target resolvers from narrative modules with 1:1 EN/TR localization parity.',
        ],
      },
      {
        name: 'SkyDrop Courier',
        meta: 'Unity (URP), C#, Active Ragdoll, UI Toolkit · In Development',
        bullets: [
          'Architecting a 3D vertical multiplayer platformer featuring a root-stabilized hybrid Active Ragdoll (no FreezeRotation, Quaternion Upright PD stabilizer), ballistic Elytra gliding, and exponential altitude-slice decay economics.',
          'Implemented proportional sweet-spot see-through TPS camera shaders and pure-code UI Toolkit menus.',
        ],
      },
      {
        name: 'YapayDenge (Graduation Project)',
        meta: 'Unity, C#, Gemini API (RAG), JSON · May 2026',
        url: 'https://github.com/Ciaodar/YapayDenge',
        bullets: [
          'Built a serious country-management simulation combining Gemini API Retrieval-Augmented Generation with Depth-2 nested JSON decision trees and fallback handling.',
          'Modeled economic, environmental, and societal Ground Truth datasets inside ScriptableObject pipelines with branch pruning.',
        ],
      },
      {
        name: 'Cranberry Nightmares',
        meta: 'Unity 3D, C# · Jun 2024',
        url: 'https://xypes.itch.io/cranberry-nightmares',
        bullets: [
          'Developed core gameplay mechanics and level design for the TeknoJam’24 1st Place winning puzzle-parkour game.',
        ],
      },
      {
        name: 'Minecraft Native Multi-Loader Mods',
        meta: 'Java, Gradle, Fabric, NeoForge · 2026',
        url: 'https://github.com/Ciaodar/HoldToAttack',
        bullets: [
          'Built and maintained Hold To Attack, SlapCook (multi-version 1.20.1–26.3), and Venerable Knowledge using native Fabric and NeoForge toolchains without third-party compatibility layers.',
        ],
      },
      {
        name: 'CC_Fihrist & AutoDoc',
        meta: 'Kotlin, Jetpack Compose, Room DB / Web App · 2026',
        url: 'https://github.com/farukclk/AutoDoc',
        bullets: [
          'Built CC_Fihrist, an offline-first Android case directory app with Room DB, CSV import, and backup support; contributed to AutoDoc, a dynamic Markdown documentation generator.',
        ],
      },
    ],
    skills: [
      {
        label: 'Languages & Frameworks',
        items:
          'C#, Java, Kotlin, Jetpack Compose, ASP.NET, Node.js, React Native, Flutter, Python, SQL, Bash/Zsh, JavaScript',
      },
      {
        label: 'Game Dev & Modding',
        items:
          'Unity (URP, 2D/3D, VR, UI Toolkit), Photon Fusion 2, Active Ragdoll Physics, Babylon.js, Harmony (Bannerlord), Fabric/NeoForge/Gradle (Minecraft), Generative AI / RAG Integration',
      },
      {
        label: 'Databases & Messaging',
        items: 'PostgreSQL, MongoDB, MySQL, Redis, Room DB, RabbitMQ',
      },
      {
        label: 'Tools & Platforms',
        items: 'Git, GitHub Actions, Docker, dotPeek, PyInstaller, GIMP, Linux (Pop!_OS, Zorin, Kali)',
      },
      {
        label: 'Methodologies',
        items: 'Agile, Microservices, Performance Optimization, Code Review, Technical Documentation, Testing',
      },
    ],
    certifications: [
      {
        title: 'Google Oyun ve Uygulama Akademisi',
        issuer: 'Google',
        date: 'Jul 2024',
      },
      {
        title: 'Google Product Management',
        issuer: 'Coursera',
        date: 'Jul 2024',
      },
      {
        title: 'Script Writing Technique',
        issuer: 'Udemy',
        date: 'Nov 2022',
      },
    ],
    volunteering: [
      {
        role: 'General Coordinator & Organizer',
        organization: 'Ayaz Jam 24–25 (ACM Gazi)',
        period: 'Sep 2024 – Present',
        detail:
          'Scaled the in-person game jam from 70 to 200+ active participants; led logistics and industry speaker sessions.',
      },
      {
        role: 'Team Lead & Game Developer',
        organization: 'ACM Gazi Yelken',
        period: '2024 – Present',
        detail:
          'Built and led student game jam teams across Project: Catalystor, Zomlien Spaze, Intrusive Fox, Axolotl Ascension, Nonscience Gates, and Dedektif Tarek.',
      },
      {
        role: 'Event Committee Chairman',
        organization: 'ACM Gazi',
        period: 'Sep 2024 – Jun 2025',
        detail: 'Organized technical events and Unity/coding workshops for university students.',
      },
      {
        role: 'Volunteer',
        organization: 'Gazi Dreamstalk',
        period: 'Oct 2023 – Jan 2025',
      },
      {
        role: 'Founding Member',
        organization: 'AGU Animal Welfare',
        period: 'Sep 2022 – Jun 2023',
      },
    ],
  },
  tr: {
    role: 'Oyun Geliştirici',
    location: 'Ankara, Türkiye',
    summary:
      'Stajlar ve yayınlanmış projeler kapsamında Unity, VR, çok oyunculu ağ (Photon Fusion 2), mobil ve game jam deneyimine sahip oyun geliştirici. Oynanış sistemleri, Active Ragdoll fiziği, C# (Bannerlord/Harmony) ve Java (Minecraft Fabric/NeoForge) ile veri güdümlü modlama ve GenAI/RAG simülasyon mimarileri geliştirir.',
    experience: [
      {
        role: 'Stajyer Unity Geliştiricisi',
        company: 'Wide Game Studio',
        location: 'Kayseri',
        period: 'Tem 2025 – Ağu 2025',
        bullets: [
          'Gravi VR için Unity ve Photon Fusion 2 kullanarak VR ekipmanı gerektirmeyen bir PC moderasyon sistemi geliştirdim; moderasyon hızını ve kontrol hassasiyetini artırdım.',
        ],
      },
      {
        role: 'Stajyer Unity Geliştiricisi',
        company: 'Bera Ar-Ge Yazılım',
        location: 'Ankara',
        period: 'Tem 2024 – Ağu 2024',
        bullets: [
          'Unity ile mobil oyun geliştirme sürecine katkı sağladım ve mobil platformlar için temel performans optimizasyonları uyguladım.',
        ],
      },
      {
        role: 'Yazılım Mühendisliği Stajyeri',
        company: 'Bimser',
        period: 'Haz 2023 – Tem 2023',
        bullets: [
          'ASP.NET, Node.js, React Native ve Flutter ile arka uç servisleri ve çapraz platform uygulamalar geliştirdim.',
          'PostgreSQL, MongoDB ve RabbitMQ ile veritabanı ve mesaj kuyruğu operasyonlarını yönettim.',
        ],
      },
      {
        role: 'Proje Stajyeri',
        company: 'Ommer Hotel',
        period: 'Nis 2023 – Haz 2023',
        bullets: [
          'Otel içi hizmetler ve misafir süreçleri için Flutter/Dart ile mobil uygulama özellikleri geliştirdim.',
        ],
      },
    ],
    education: {
      degree: 'Bilgisayar Mühendisliği Lisans',
      school: 'Gazi Üniversitesi',
      period: '2023 – Beklenen 2027',
      location: 'Ankara, Türkiye',
    },
    awards: [
      {
        title: 'TeknoJam’24 — 1.lik Ödülü',
        detail: 'Erciyes Üniversitesi Bilişim Kulübü Game Jam · Cranberry Nightmares',
        year: '2024',
      },
    ],
    projects: [
      {
        name: 'Mount & Blade II: Bannerlord Açık Kaynak Modları',
        meta: 'C#, Harmony, XML, MCM · Nis 2026 – Günümüz',
        url: 'https://www.nexusmods.com/profile/ciaodar/mods',
        bullets: [
          'NexusMods üzerinde toplam 15.100+ tekil ve 23.200+ birleşik indirmeye ulaşan 6 Bannerlord modu geliştirip sürdürdüm (Sell Me Slave, Just Give Up Man!, Not a Noble, Not Left 4 Dead, Questliner Framework, Scavenger Pigeons).',
          'Genel amaçlı C# koşul/aksiyon/hedef çözümleyicilerini XML hikâye paketlerinden ayıran ve 1:1 EN/TR yerelleştirme paritesi sunan Questliner Framework görev motorunu tasarladım.',
        ],
      },
      {
        name: 'SkyDrop Courier',
        meta: 'Unity (URP), C#, Active Ragdoll, UI Toolkit · Geliştiriliyor',
        bullets: [
          'FreezeRotation kullanmayan Quaternion Upright PD stabilizer tabanlı hibrit Active Ragdoll fiziği, balistik Elytra süzülmesi ve üssel irtifa dilimi sönümlemeli dalış ekonomisine sahip 3B dikey platform oyunu mimarisini geliştiriyorum.',
          'Orantılı sweet-spot see-through TPS kamera shader’ları ve saf kod UI Toolkit arayüzleri uyguladım.',
        ],
      },
      {
        name: 'YapayDenge (Bitirme Projesi)',
        meta: 'Unity, C#, Gemini API (RAG), JSON · May 2026',
        url: 'https://github.com/Ciaodar/YapayDenge',
        bullets: [
          'Gemini API RAG yaklaşımını 2 derinlikli iç içe JSON karar ağaçları ve hata fallback mekanizmalarıyla birleştiren ülke yönetimi ciddi oyunu geliştirdim.',
          'Ekonomi, çevre ve toplum odaklı Ground Truth veri setlerini dal budama (pruning) destekli ScriptableObject hattında işledim.',
        ],
      },
      {
        name: 'Cranberry Nightmares',
        meta: 'Unity 3D, C# · Haz 2024',
        url: 'https://xypes.itch.io/cranberry-nightmares',
        bullets: [
          'TeknoJam’24 birincisi olan bulmaca-parkur oyununun temel oynanış mekaniklerini ve bölüm tasarımını geliştirdim.',
        ],
      },
      {
        name: 'Minecraft Native Multi-Loader Modları',
        meta: 'Java, Gradle, Fabric, NeoForge · 2026',
        url: 'https://github.com/Ciaodar/HoldToAttack',
        bullets: [
          'Ek uyumluluk katmanı kullanmadan doğrudan resmi Fabric ve NeoForge araç zincirleriyle Hold To Attack, SlapCook (1.20.1–26.3 çoklu sürüm) ve Venerable Knowledge modlarını geliştirdim.',
        ],
      },
      {
        name: 'CC_Fihrist ve AutoDoc',
        meta: 'Kotlin, Jetpack Compose, Room DB / Web Uygulaması · 2026',
        url: 'https://github.com/farukclk/AutoDoc',
        bullets: [
          'Room DB, CSV içe aktarma ve yedekleme destekli çevrimdışı Android fihrist uygulaması CC_Fihrist’i geliştirdim; dinamik Markdown dokümantasyonu üreten AutoDoc projesine katkı sundum.',
        ],
      },
    ],
    skills: [
      {
        label: 'Diller ve Frameworkler',
        items:
          'C#, Java, Kotlin, Jetpack Compose, ASP.NET, Node.js, React Native, Flutter, Python, SQL, Bash/Zsh, JavaScript',
      },
      {
        label: 'Oyun Geliştirme ve Modlama',
        items:
          'Unity (URP, 2D/3D, VR, UI Toolkit), Photon Fusion 2, Active Ragdoll Fiziği, Babylon.js, Harmony (Bannerlord), Fabric/NeoForge/Gradle (Minecraft), GenAI / RAG Entegrasyonu',
      },
      {
        label: 'Veritabanları ve Mesajlaşma',
        items: 'PostgreSQL, MongoDB, MySQL, Redis, Room DB, RabbitMQ',
      },
      {
        label: 'Araçlar ve Platformlar',
        items: 'Git, GitHub Actions, Docker, dotPeek, PyInstaller, GIMP, Linux (Pop!_OS, Zorin, Kali)',
      },
      {
        label: 'Metodolojiler',
        items: 'Agile, Mikroservisler, Performans Optimizasyonu, Kod İnceleme, Teknik Dokümantasyon, Test',
      },
    ],
    certifications: [
      {
        title: 'Google Oyun ve Uygulama Akademisi',
        issuer: 'Google',
        date: 'Tem 2024',
      },
      {
        title: 'Google Product Management',
        issuer: 'Coursera',
        date: 'Tem 2024',
      },
      {
        title: 'Script Writing Technique',
        issuer: 'Udemy',
        date: 'Kas 2022',
      },
    ],
    volunteering: [
      {
        role: 'Genel Koordinatör ve Organizatör',
        organization: 'Ayaz Jam 24–25 (ACM Gazi)',
        period: 'Eyl 2024 – Günümüz',
        detail:
          'Fiziksel game jam katılımını 70’ten 200+ aktif katılımcıya taşıdım; lojistik ve sektör konuşmacı oturumlarını yönettim.',
      },
      {
        role: 'Takım Lideri ve Oyun Geliştirici',
        organization: 'ACM Gazi Yelken',
        period: '2024 – Günümüz',
        detail:
          'Project: Catalystor, Zomlien Spaze, Intrusive Fox, Axolotl Ascension, Nonscience Gates ve Dedektif Tarek jam projelerinde ekip liderliği ve geliştirme yaptım.',
      },
      {
        role: 'Etkinlik Komitesi Başkanı',
        organization: 'ACM Gazi',
        period: 'Eyl 2024 – Haz 2025',
        detail: 'Üniversite öğrencileri için teknik etkinlikler ve Unity/kodlama atölyeleri düzenledim.',
      },
      {
        role: 'Gönüllü',
        organization: 'Gazi Dreamstalk',
        period: 'Eki 2023 – Oca 2025',
      },
      {
        role: 'Kurucu Üye',
        organization: 'AGU Animal Welfare',
        period: 'Eyl 2022 – Haz 2023',
      },
    ],
  },
};
