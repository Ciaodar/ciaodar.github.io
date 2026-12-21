---
title: "Questliner Framework"
description: "Mount & Blade II: Bannerlord için yeniden kullanılabilir C# koşul, aksiyon ve hedef çözümleyicilerini XML hikâye paketlerinden ayıran görev motoru."
pubDate: 2026-11-29
game: bannerlord
loaders:
  - C#
  - XML Engine
  - Harmony
downloads: "55"
endorsements: 1
repoUrl: "https://github.com/Ciaodar/QuestlinerFramework"
modUrl: "https://www.nexusmods.com/mountandblade2bannerlord/mods/14612"
cover: "/images/mods/questliner-framework.png"
featured: true
order: 5
lang: tr
slugKey: questliner-framework
---

Questliner Framework, Bannerlord mod geliştiricilerinin her hikâye için özel C# kampanyası yazmadan dallanan görev zincirlerini tamamen XML ile tanımlamasını sağlar.

- **Temiz motor sınırı**: `ConditionEvaluator`, `ActionExecutor` ve `TargetResolverService` sınıfları `Questliner.Framework` içinde kalır; hikâye paketleri yalnızca XML ve dil dosyaları içerir.
- **Dinamik token’lar**: Karakter ve yerleşim referansları sabit isimler yerine çalışma zamanında çözümlenen `{Alias_Link}` ve `{Alias_Name}` belirteçleriyle yazılır.
- **Dil paritesi**: Hikâye paketlerinde 1:1 EN/TR string ID eşleşmesi korunur.
