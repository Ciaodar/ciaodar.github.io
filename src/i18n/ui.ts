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
    siteTitle: 'Metehan Çavdar (Ciaodar) | Game Developer',
    siteDescription:
      'Game developer building Unity gameplay systems, Bannerlord and Minecraft mods (25.9k+ downloads), and technical tools. Portfolio, devlogs, and ATS-friendly CV.',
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
      availability: 'Open to Game Dev Roles',
      headline: 'Mehmet Metehan Çavdar',
      subhead: 'Gameplay Systems, Physics & Open-Source Modding',
      intro:
        'I engineer Unity gameplay systems, maintain open-source Bannerlord and Minecraft mods with 25.9k+ combined downloads, and captain the student game jam team Yelken. Final-year Computer Engineering student at Gazi University.',
      ctaProjects: 'Explore Projects',
      ctaMods: 'Modding Hub',
      ctaCv: 'ATS Resume',
      portraitCaption: 'Unity · C# · Java · Modding',
      portraitRole: 'Gazi University CS · @Ciaodar',
      stackLabel: 'Core Stack & Platforms',
      selectedProjects: 'Featured Work',
      selectedSub: 'Gameplay systems, physics architecture, and award-winning game jam builds.',
      viewAll: 'View all',
      moddingTitle: 'Modding Hub',
      moddingLead:
        'Published mods and Vulkan modpacks across NexusMods (Mount & Blade II: Bannerlord) and CurseForge (Minecraft native Fabric & NeoForge).',
      statCombined: 'Combined Downloads',
      statNexus: 'NexusMods Unique',
      statCurseforge: 'CurseForge Downloads',
      statProjects: 'Published Mods & Packs',
      communityTitle: 'Yelken & Community Experience',
      communityBadge: 'Team Captain & Community',
      communityBody:
        'I captain Yelken (yelken.itch.io), a student game jam team where I led every game on our page except Kader, handling scope, prototyping, and Unity gameplay delivery across HUJAM, Jamination, GATESJam, Ankara Game Jam, Ankü Gamejam, and OstimTech Jam. I still lead the team today and plan to hand captaincy over to incoming members next year. Alongside Yelken, my student community work included coordinating a university game jam (growing in-person attendance from 70 to 200+ participants) and chairing a student event committee.',
      communityStat1Val: 'Team Captain',
      communityStat1Label: 'Yelken (All Except Kader)',
      communityStat2Val: '1st Place',
      communityStat2Label: 'TeknoJam’24 Winner',
      communityStat3Val: '70 → 200+',
      communityStat3Label: 'Community Jam Organization',
      communityLink: 'Yelken on itch.io',
      latestPosts: 'Engineering Devlogs',
      latestPostsSub: 'Technical notes on game development, software architecture, modding, and shipping real tools.',
      readPost: 'Read devlog',
    },
    projects: {
      title: 'Projects',
      description:
        'Games, animated game jam builds, and software tools built with Unity, C#, Kotlin, and Python.',
      jumpGames: 'Games & Flagships',
      jumpJams: 'Game Jams & Prototypes',
      jumpApps: 'Apps & Tools',
      sectionGames: 'Games & Flagships',
      sectionJams: 'Game Jams & Prototypes',
      sectionApps: 'Apps & Tools',
      backToAll: 'All projects',
      liveDemo: 'Play / View',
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
      inspect: 'Inspect project',
    },
    mods: {
      title: 'Mods & Modpacks',
      description:
        'Published mods, frameworks, and Vulkan modpacks on NexusMods and CurseForge for Bannerlord, Minecraft, and Subnautica.',
      lead:
        'Gameplay systems, XML quest engines, native multi-loader Minecraft mods, and Vulkan-optimized modpacks.',
      jumpBannerlord: 'Bannerlord (6)',
      jumpMinecraft: 'Minecraft (5)',
      jumpSubnautica: 'Other Games (1)',
      sectionBannerlord: 'Mount & Blade II: Bannerlord (NexusMods)',
      sectionMinecraft: 'Minecraft Mods & Modpacks (CurseForge)',
      sectionSubnautica: 'Subnautica: Below Zero',
      backToAll: 'All mods',
      viewOnNexus: 'View on NexusMods',
      viewOnCurseforge: 'View on CurseForge',
      viewModPage: 'View Mod Page',
      sourceCode: 'Source Code',
      downloads: 'downloads',
      endorsement: 'endorsement',
      endorsements: 'endorsements',
      loadersLabel: 'Stack & Loaders',
      gameLabels: {
        bannerlord: 'M&B II: Bannerlord',
        minecraft: 'Minecraft',
        subnautica: 'Subnautica: BZ',
      },
      inspect: 'Read details',
    },
    blog: {
      title: 'Engineering Devlogs',
      description:
        'Technical notes on game development, software architecture, modding, and shipping practical tools.',
      backToAll: 'All devlogs',
      updated: 'Updated',
      tagsLabel: 'Tags',
    },
    cv: {
      pageTitle: 'CV / Resume | Mehmet Metehan Çavdar',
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
      builtWith: 'Zero-JS Astro · Crafted for speed',
    },
  },
  tr: {
    siteTitle: 'Metehan Çavdar (Ciaodar) | Oyun Geliştirici',
    siteDescription:
      'Unity oyun sistemleri, 25.9k+ indirmeli Bannerlord & Minecraft modları ve teknik araçlar geliştiren oyun geliştirici. Portfolyo, devloglar ve ATS uyumlu CV.',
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
      availability: 'Oyun Geliştirici Rollerine Açık',
      headline: 'Mehmet Metehan Çavdar',
      subhead: 'Oynanış Sistemleri, Fizik & Açık Kaynak Modlama',
      intro:
        'Unity ile oynanış sistemleri geliştiriyor, toplam 25.9k+ indirmeye ulaşan açık kaynak Bannerlord ve Minecraft modları sürdürüyor ve Yelken game jam ekibinin takım kaptanlığını yürütüyorum. Gazi Üniversitesi Bilgisayar Mühendisliği son dönem öğrencisiyim.',
      ctaProjects: 'Projeleri İncele',
      ctaMods: 'Mod Vitrini',
      ctaCv: 'ATS Özgeçmiş',
      portraitCaption: 'Unity · C# · Java · Modlama',
      portraitRole: 'Gazi Üni. Bilgisayar Müh. · @Ciaodar',
      stackLabel: 'Teknoloji Yığını & Platformlar',
      selectedProjects: 'Öne Çıkan Çalışmalar',
      selectedSub: 'Oynanış sistemleri, fizik mimarisi ve ödüllü game jam yapımları.',
      viewAll: 'Tümünü gör',
      moddingTitle: 'Modlama Merkezi',
      moddingLead:
        'NexusMods (Mount & Blade II: Bannerlord) ve CurseForge (Minecraft native Fabric & NeoForge) üzerinde yayınlanmış modlar ve Vulkan mod paketleri.',
      statCombined: 'Toplam İndirme',
      statNexus: 'NexusMods Tekil',
      statCurseforge: 'CurseForge İndirme',
      statProjects: 'Yayınlı Mod & Paket',
      communityTitle: 'Yelken ve Topluluk Deneyimi',
      communityBadge: 'Takım Kaptanı & Topluluk',
      communityBody:
        'Yelken (yelken.itch.io) oyun geliştirme ekibinin takım kaptanlığını yürütüyorum. Sayfamızda yer alan Kader dışındaki tüm jam oyunlarında takım kaptanı olarak kapsam yönetimi, prototipleme ve Unity oynanış geliştirmesini üstlendim. Kaptanlığa hâlâ devam ediyor, önümüzdeki yıl bayrağı yeni gelen arkadaşlara devretmeye hazırlanıyorum. Yelken dışında topluluk deneyimi olarak bir üniversite game jam’inin organizasyonunu (70’ten 200+ fiziksel katılımcıya) ve öğrenci etkinlik komitesi başkanlığını yürüttüm.',
      communityStat1Val: 'Takım Kaptanı',
      communityStat1Label: 'Yelken (Kader Hariç Tümü)',
      communityStat2Val: '1.lik Ödülü',
      communityStat2Label: 'TeknoJam’24 Şampiyonu',
      communityStat3Val: '70 → 200+',
      communityStat3Label: 'Topluluk Jam Organizasyonu',
      communityLink: 'itch.io’da Yelken',
      latestPosts: 'Teknik Devloglar',
      latestPostsSub: 'Oyun geliştirme, yazılım mimarisi, modlama ve gerçek kullanım için üretilen araçlar üzerine notlar.',
      readPost: 'Yazıyı oku',
    },
    projects: {
      title: 'Projeler',
      description:
        'Unity, C#, Kotlin ve Python ile geliştirilen oyunlar, oynanış GIF’li game jam yapımları ve yazılım araçları.',
      jumpGames: 'Oyunlar & Ana Projeler',
      jumpJams: 'Game Jam & Prototipler',
      jumpApps: 'Uygulamalar & Araçlar',
      sectionGames: 'Oyunlar ve Ana Projeler',
      sectionJams: 'Game Jam ve Prototipler',
      sectionApps: 'Uygulamalar ve Araçlar',
      backToAll: 'Tüm projeler',
      liveDemo: 'Oyna / İncele',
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
      inspect: 'Projeyi incele',
    },
    mods: {
      title: 'Modlar ve Mod Paketleri',
      description:
        'NexusMods ve CurseForge üzerinde Bannerlord, Minecraft ve Subnautica için yayınlanmış modlar, frameworkler ve Vulkan mod paketleri.',
      lead:
        'Oynanış sistemleri, XML görev motorları, native multi-loader Minecraft modları ve Vulkan optimizasyonlu paketler.',
      jumpBannerlord: 'Bannerlord (6)',
      jumpMinecraft: 'Minecraft (5)',
      jumpSubnautica: 'Diğer Oyunlar (1)',
      sectionBannerlord: 'Mount & Blade II: Bannerlord (NexusMods)',
      sectionMinecraft: 'Minecraft Modları & Mod Paketleri (CurseForge)',
      sectionSubnautica: 'Subnautica: Below Zero',
      backToAll: 'Tüm modlar',
      viewOnNexus: 'NexusMods’ta Gör',
      viewOnCurseforge: 'CurseForge’da Gör',
      viewModPage: 'Mod Sayfası',
      sourceCode: 'Kaynak Kod',
      downloads: 'indirme',
      endorsement: 'beğeni',
      endorsements: 'beğeni',
      loadersLabel: 'Altyapı & Yükleyiciler',
      gameLabels: {
        bannerlord: 'M&B II: Bannerlord',
        minecraft: 'Minecraft',
        subnautica: 'Subnautica: BZ',
      },
      inspect: 'Detayları gör',
    },
    blog: {
      title: 'Teknik Devloglar',
      description:
        'Oyun geliştirme, yazılım mimarisi, modlama ve gerçek kullanım için üretilen araçlar üzerine teknik notlar.',
      backToAll: 'Tüm yazılar',
      updated: 'Güncelleme',
      tagsLabel: 'Etiketler',
    },
    cv: {
      pageTitle: 'Özgeçmiş (CV) | Mehmet Metehan Çavdar',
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
      builtWith: 'Zero-JS Astro · Hız için tasarlandı',
    },
  },
} as const;
