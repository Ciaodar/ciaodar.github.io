export type Locale = 'en' | 'tr';

export function localePrefix(lang: Locale): string {
  return lang === 'en' ? '' : `/${lang}`;
}

export function localizedHref(path: string, lang: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return normalized;
  return normalized === '/' ? '/tr/' : `/tr${normalized}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const withoutLocale =
    clean === '/tr' ? '/' : clean.startsWith('/tr/') ? clean.slice(3) : clean;
  if (target === 'en') return withoutLocale;
  return withoutLocale === '/' ? '/tr/' : `/tr${withoutLocale}`;
}

export const UI = {
  en: {
    siteTitle: 'Metehan Çavdar — Game Developer',
    siteDescription:
      'Game developer building Unity gameplay systems, Bannerlord and Minecraft mods, and technical tools. Portfolio, devlogs, and ATS-friendly CV.',
    skipToContent: 'Skip to content',
    navLabel: 'Primary navigation',
    breadcrumbLabel: 'Breadcrumb',
    langSwitchLabel: 'Switch language',
    nav: {
      home: 'Home',
      projects: 'Projects',
      mods: 'Mods',
      blog: 'Blog',
      cv: 'CV',
    },
    home: {
      eyebrow: 'Game Developer · Ankara, Turkey',
      headline: 'Mehmet Metehan Çavdar',
      intro:
        'I build gameplay systems in Unity, write C# and Java mods for Bannerlord and Minecraft, and lead student game jam teams with ACM Gazi Yelken. Final-year Computer Engineering student at Gazi University.',
      ctaProjects: 'View Projects',
      ctaMods: 'Browse Mods',
      ctaCv: 'Resume / CV',
      selectedProjects: 'Selected Projects',
      viewAll: 'View all',
      moddingTitle: 'Modding Showcase',
      moddingLead:
        'Open-source mods across Mount & Blade II: Bannerlord, Minecraft (native Fabric & NeoForge), and Subnautica: Below Zero.',
      statUnique: 'NexusMods Unique Downloads',
      statTotal: 'Combined Mod Downloads',
      statBannerlord: 'Published Bannerlord Mods',
      statMinecraft: 'Minecraft Multi-Loader Mods',
      communityTitle: 'ACM Gazi Yelken & Community',
      communityBody:
        'Outside solo work and internships, I lead and prototype game jam teams under ACM Gazi Yelken (Team Lead on Intrusive Fox and Zomlien Spaze, developer on Axolotl Ascension, Project: Catalystor, and Nonscience Gates). I also served as General Coordinator for Ayaz Jam 24–25, scaling ACM Gazi’s in-person jam from 70 to 200+ participants, and chaired ACM Gazi’s Event Committee in 2024–2025.',
      communityLink: 'Ayaz Jam on Instagram',
      latestPosts: 'Latest Devlogs',
    },
    projects: {
      title: 'Projects',
      description:
        'Selected games, game jam builds, and software tools built with Unity, C#, Kotlin, and Python.',
      jumpGames: 'Games & Major',
      jumpJams: 'Game Jams & Prototypes',
      jumpApps: 'Apps & Tools',
      sectionGames: 'Games & Major Projects',
      sectionJams: 'Game Jams & Prototypes',
      sectionApps: 'Apps & Tools',
      backToAll: 'All projects',
      liveDemo: 'Live / Page',
      sourceCode: 'Source Code',
      watchVideo: 'Gameplay Video',
      techLabel: 'Tech Stack',
      roleLabel: 'Role',
      jamLabel: 'Event',
      teamLabel: 'Team',
      status: {
        released: 'Released',
        'in-development': 'In Development',
        prototype: 'Prototype',
      },
      inspect: 'Read notes',
    },
    mods: {
      title: 'Mods',
      description:
        'Published mods and frameworks for Mount & Blade II: Bannerlord, Minecraft, and Subnautica: Below Zero.',
      lead:
        'Gameplay systems, data-driven frameworks, and native multi-loader mods maintained in public repositories.',
      jumpBannerlord: 'Bannerlord',
      jumpMinecraft: 'Minecraft',
      jumpSubnautica: 'Other Games',
      sectionBannerlord: 'Mount & Blade II: Bannerlord',
      sectionMinecraft: 'Minecraft (Native Multi-Loader)',
      sectionSubnautica: 'Subnautica: Below Zero',
      backToAll: 'All mods',
      viewOnNexus: 'View Mod Page',
      sourceCode: 'Source Code',
      downloads: 'downloads',
      endorsement: 'endorsement',
      endorsements: 'endorsements',
      loadersLabel: 'Loaders',
      gameLabels: {
        bannerlord: 'Mount & Blade II: Bannerlord',
        minecraft: 'Minecraft',
        subnautica: 'Subnautica: Below Zero',
      },
      inspect: 'Details',
    },
    blog: {
      title: 'Blog & Devlogs',
      description:
        'Technical notes on game architecture, physics systems, and data-driven modding.',
      backToAll: 'All posts',
      updated: 'Updated',
      tagsLabel: 'Tags',
    },
    cv: {
      pageTitle: 'CV / Resume — Mehmet Metehan Çavdar',
      pageDescription:
        'ATS-friendly single-column resume for Mehmet Metehan Çavdar, Game Developer.',
      printHint:
        'Press Ctrl + P (macOS: Cmd + P) and choose “Save as PDF” for a clean single-column A4 ATS export. Navigation and this bar are hidden in print.',
      printButton: 'Download PDF / Print',
      altLangLabel: 'Türkçe CV',
      sections: {
        summary: 'Summary',
        experience: 'Experience',
        education: 'Education',
        projects: 'Selected Projects & Modding',
        skills: 'Technical Skills',
        awards: 'Awards',
        certifications: 'Certifications',
        volunteering: 'Leadership & Volunteering',
      },
    },
    footer: {
      atsCv: 'ATS CV',
    },
  },
  tr: {
    siteTitle: 'Metehan Çavdar — Oyun Geliştirici',
    siteDescription:
      'Unity oyun sistemleri, Bannerlord ve Minecraft modları ve teknik araçlar geliştiren oyun geliştirici. Portfolyo, teknik devloglar ve ATS uyumlu CV.',
    skipToContent: 'İçeriğe geç',
    navLabel: 'Ana gezinme',
    breadcrumbLabel: 'İçerik yolu',
    langSwitchLabel: 'Dili değiştir',
    nav: {
      home: 'Ana Sayfa',
      projects: 'Projeler',
      mods: 'Modlar',
      blog: 'Blog',
      cv: 'CV',
    },
    home: {
      eyebrow: 'Oyun Geliştirici · Ankara, Türkiye',
      headline: 'Mehmet Metehan Çavdar',
      intro:
        'Unity ile oynanış sistemleri geliştiriyor, Bannerlord ve Minecraft için C# ve Java modları yazıyor, ACM Gazi Yelken ile game jam ekiplerine liderlik ediyorum. Gazi Üniversitesi Bilgisayar Mühendisliği son dönem öğrencisiyim.',
      ctaProjects: 'Projeleri İncele',
      ctaMods: 'Modlara Göz At',
      ctaCv: 'Özgeçmiş / CV',
      selectedProjects: 'Öne Çıkan Projeler',
      viewAll: 'Tümünü gör',
      moddingTitle: 'Modlama Vitrini',
      moddingLead:
        'Mount & Blade II: Bannerlord, Minecraft (native Fabric & NeoForge) ve Subnautica: Below Zero için açık kaynak modlar.',
      statUnique: 'NexusMods Tekil İndirme',
      statTotal: 'Toplam Mod İndirmesi',
      statBannerlord: 'Yayınlı Bannerlord Modu',
      statMinecraft: 'Minecraft Multi-Loader Modu',
      communityTitle: 'ACM Gazi Yelken ve Topluluk',
      communityBody:
        'Stajlar ve bireysel projeler dışında ACM Gazi Yelken bünyesinde game jam ekiplerinde görev alıyor ve liderlik ediyorum (Intrusive Fox ve Zomlien Spaze’de Team Lead; Axolotl Ascension, Project: Catalystor ve Nonscience Gates’te geliştirici). Ayrıca Ayaz Jam 24–25’in Genel Koordinatörü olarak fiziksel katılımı 70’ten 200+ kişiye taşıdım ve 2024–2025 döneminde ACM Gazi Etkinlik Komitesi Başkanlığı yaptım.',
      communityLink: 'Instagram’da Ayaz Jam',
      latestPosts: 'Son Teknik Yazılar',
    },
    projects: {
      title: 'Projeler',
      description:
        'Unity, C#, Kotlin ve Python ile geliştirilen oyunlar, game jam yapımları ve yazılım araçları.',
      jumpGames: 'Oyunlar & Büyük Projeler',
      jumpJams: 'Game Jam & Prototipler',
      jumpApps: 'Uygulamalar & Araçlar',
      sectionGames: 'Oyunlar ve Büyük Projeler',
      sectionJams: 'Game Jam ve Prototipler',
      sectionApps: 'Uygulamalar ve Araçlar',
      backToAll: 'Tüm projeler',
      liveDemo: 'Canlı / Sayfa',
      sourceCode: 'Kaynak Kod',
      watchVideo: 'Oynanış Videosu',
      techLabel: 'Teknolojiler',
      roleLabel: 'Rol',
      jamLabel: 'Etkinlik',
      teamLabel: 'Ekip',
      status: {
        released: 'Yayınlandı',
        'in-development': 'Geliştiriliyor',
        prototype: 'Prototip',
      },
      inspect: 'Detaylar',
    },
    mods: {
      title: 'Modlar',
      description:
        'Mount & Blade II: Bannerlord, Minecraft ve Subnautica: Below Zero için yayınlanmış modlar ve frameworkler.',
      lead:
        'Oynanış mekanikleri, veri güdümlü frameworkler ve açık kaynak olarak sürdürülen native multi-loader modlar.',
      jumpBannerlord: 'Bannerlord',
      jumpMinecraft: 'Minecraft',
      jumpSubnautica: 'Diğer Oyunlar',
      sectionBannerlord: 'Mount & Blade II: Bannerlord',
      sectionMinecraft: 'Minecraft (Native Multi-Loader)',
      sectionSubnautica: 'Subnautica: Below Zero',
      backToAll: 'Tüm modlar',
      viewOnNexus: 'Mod Sayfası',
      sourceCode: 'Kaynak Kod',
      downloads: 'indirme',
      endorsement: 'beğeni',
      endorsements: 'beğeni',
      loadersLabel: 'Altyapı',
      gameLabels: {
        bannerlord: 'Mount & Blade II: Bannerlord',
        minecraft: 'Minecraft',
        subnautica: 'Subnautica: Below Zero',
      },
      inspect: 'İncele',
    },
    blog: {
      title: 'Blog ve Devloglar',
      description:
        'Oyun mimarisi, fizik sistemleri ve veri güdümlü modlama üzerine teknik notlar.',
      backToAll: 'Tüm yazılar',
      updated: 'Güncelleme',
      tagsLabel: 'Etiketler',
    },
    cv: {
      pageTitle: 'Özgeçmiş (CV) — Mehmet Metehan Çavdar',
      pageDescription:
        'Oyun Geliştirici Mehmet Metehan Çavdar için ATS uyumlu, tek sütunlu özgeçmiş.',
      printHint:
        'Temiz tek sütunlu A4 PDF çıktısı için Ctrl + P (macOS: Cmd + P) ile “PDF olarak kaydet” seçeneğini kullanın. Menü ve bu şerit baskıda gizlenir.',
      printButton: 'PDF İndir / Yazdır',
      altLangLabel: 'English CV',
      sections: {
        summary: 'Özet',
        experience: 'Deneyim',
        education: 'Eğitim',
        projects: 'Seçili Projeler ve Modlama',
        skills: 'Teknik Yetkinlikler',
        awards: 'Ödüller',
        certifications: 'Sertifikalar',
        volunteering: 'Liderlik ve Gönüllülük',
      },
    },
    footer: {
      atsCv: 'ATS CV',
    },
  },
} as const;
