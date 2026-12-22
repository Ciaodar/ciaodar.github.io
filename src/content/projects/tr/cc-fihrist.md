---
title: "CC_Fihrist"
description: "Kotlin, Jetpack Compose ve Room DB ile geliştirilen; dinamik filtreleme, CSV içe aktarma ve yerel yedekleme sunan çevrimdışı Android fihrist uygulaması."
pubDate: 2026-12-18
category: app
status: released
role: "Tek Geliştirici"
techStack:
  - Kotlin
  - Jetpack Compose
  - Room DB
  - Android
cover: "/images/projects/cc-fihrist.webp"
featured: true
order: 4
lang: tr
slugKey: cc-fihrist
---

CC_Fihrist, yapılandırılmış dosya/dava kayıtlarını uzak sunucuya ihtiyaç duymadan saklamak, aramak, filtrelemek ve yedeklemek için geliştirilmiş çevrimdışı öncelikli bir Android uygulamasıdır.

## Öne Çıkanlar

- **Yerel kalıcılık**: Room Database (`CaseDao`, `TagDao`) ve çok kriterli dinamik sorgu oluşturucu (`CaseQueryBuilder`) kullanıyor.
- **CSV içe aktarma ve yedekleme**: Ayrı içe aktarma penceresi ve `BackupManager` ile kayıt taşıma ve yedekleme akışı sağlanıyor.
- **Modern Android arayüzü**: Kotlin, Jetpack Compose ve sıklık bazlı akıllı seçim bileşenleriyle yazıldı.
