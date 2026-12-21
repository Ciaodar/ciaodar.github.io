---
title: "SkyDrop Courier"
description: "Hibrit Active Ragdoll fiziği, balistik Elytra süzülmesi ve risk-ödül dalış ekonomisi üzerine kurulu Unity URP 3B dikey çok oyunculu platform oyunu."
pubDate: 2026-12-10
category: game
status: in-development
role: "Baş Geliştirici & Tasarımcı"
techStack:
  - Unity URP
  - C#
  - Active Ragdoll
  - UI Toolkit
  - HLSL
featured: true
order: 1
lang: tr
slugKey: skydrop-courier
---

SkyDrop Courier klasik dikey platform döngüsünü tersine çeviriyor: düşmek yalnızca ilerleme kaybı değil, gelir kaynağı. Oyuncular sırtlarında büyük bir kargo kutusuyla 25 metrelik modüler kule parçalarına tırmanıyor, düşüşte kanat açıp bahşiş küreleri toplayarak helipadlere iniyor ve kazandıkları bahşişi drone mağazalarında harcıyor.

## Temel Mühendislik Sistemleri

- **Kök-stabilizasyonlu hibrit Active Ragdoll**: Karakterler `FreezeRotation` olmadan çalışıyor. Yaylı pelvis ışını ile Quaternion Upright PD stabilizer kuryeyi dengede tutarken tökezleme, tutunma ve savrulmayı fiziksel bırakıyor.
- **Balistik Elytra süzülme fiziği**: Bakış eğimine dayalı tek bir uçuş modeli dalışta hızlanmayı, tırmanışta yavaşlamayı ve stall eşiğinin altında serbest düşüşe geçişi yönetiyor.
- **Yo-yo farming önleyici dalış ekonomisi**: Kule yüksekliği 1 metrelik dilimlere bölünüyor. Her puan kazanımında ilgili dilimin kalan verimi `0.75x` azalarak kısa zıplama tekrarını caydırıyor ve yüksekten atlayışı ödüllendiriyor.
- **See-through TPS kamera ve culling**: Yakın engellerde `UrpLitSeeThrough` shader kesimi açılıyor; uzak engellerde kamera titremeyi önleyen histerezis bandıyla öne çekiliyor.
- **Saf kod UI Toolkit**: Ana menü, oyun ön ayarları ve sade dalış HUD’ı ağır UXML şablonları olmadan doğrudan C# ile üretiliyor.

Çekirdek fizik ayarları ve çok oyunculu katman üzerinde çalışıldığı için repo şimdilik gizli tutuluyor.
