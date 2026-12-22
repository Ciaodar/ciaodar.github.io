---
title: "YapayDenge"
description: "Ekonomi, çevre ve toplum dengesini Gemini API (RAG) ve 2 derinlikli iç içe JSON karar ağaçlarıyla modelleyen Unity bitirme projesi ciddi oyunu."
pubDate: 2026-06-11
category: game
status: released
role: "Geliştirici"
techStack:
  - Unity
  - C#
  - Gemini API
  - RAG
  - JSON
repoUrl: "https://github.com/Ciaodar/YapayDenge"
cover: "/images/projects/yapay-denge.webp"
featured: true
order: 2
lang: tr
slugKey: yapay-denge
---

YapayDenge, Bilgisayar Mühendisliği bitirme projem olarak geliştirdiğim ülke yönetimi odaklı ciddi (serious game) bir simülasyon. Oyuncu Ekonomi, Çevre ve Toplum sütunlarını 0–100 aralığında tutmaya çalışıyor; herhangi biri çökerse ya da toplam puan 170’i aşarsa oyun sona eriyor.

## Mimari

- **`GenAIService`**: Yapılandırılmış prompt kuralları, yeniden deneme ve zaman aşımı korumasıyla Google Gemini API ile haberleşiyor.
- **2 derinlikli iç içe JSON karar ağaçları**: Her tıklamada API beklemek yerine tek seferde iki seviyeli ağaç alınıyor. Oyuncu mevcut dalı oynarken uzun vadeli ipucu sonraki üretimde kullanılıyor.
- **`JsonToSoConverter` ve dal budama**: Karmaşık JSON çıktısı Unity `ScriptableObject` kartlarına dönüştürülüyor; seçilmeyen dallar bellekten siliniyor ve ağ hatalarında çevrimdışı fallback devreye giriyor.
- **Ground Truth dayanağı**: Ekonomik, çevresel ve toplumsal veri setleri promptlara eklenerek kararların gerçekçi bedeller üretmesi sağlanıyor.
