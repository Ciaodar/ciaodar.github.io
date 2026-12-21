---
title: "Bannerlord İçin Veri Güdümlü XML Görev Motoru Yazmak"
description: "Questliner Framework’te C# koşul, aksiyon ve hedef çözümleyicilerini dinamik token’lar ve EN/TR dil paritesiyle XML hikâye paketlerinden nasıl ayırdım?"
pubDate: 2026-12-05
tags:
  - Bannerlord
  - C#
  - XML
  - Modding
draft: false
lang: tr
slugKey: questliner-data-driven-quest-engine
---

Mount & Blade II: Bannerlord için görev modu yazmak genellikle her hikâyede `CampaignBehaviorBase` türetmek, diyalogları koda gömmek, kayıt-yükleme senkronizasyonunu elle bağlamak ve tek bir satır metin değiştiğinde bile DLL derlemek anlamına geliyor. *Sell Me Slave*, *Just Give Up Man!* ve *Not a Noble* projelerinden sonra her yeni görev fikrinde aynı altyapıyı kopyalamak istemedim.

Bu ihtiyaçtan **Questliner Framework** çıktı: C# tarafını tamamen genel amaçlı tutup hikâye modüllerini saf XML ve dil tabloları olarak çalıştıran bir motor katmanı.

## Temel Sınır: Motor ve Hikâye

Kod tabanını temiz tutan tek bir kural var:

- **`Questliner.Framework` (C#)** yalnızca yeniden kullanılabilir yapı taşlarını içerir: `ConditionEvaluator`, `ActionExecutor` ve `TargetResolverService`. `.cs` dosyalarına tek bir görev adı, fraksiyon veya karakter ID’si yazılmaz.
- **İçerik paketleri** (*Scavenger Pigeons* gibi) yalnızca `ModuleData/Questlines/*.xml` ve `EN/` – `TR/` yerelleştirme dosyalarından oluşur.

Bir hikâye mevcut motorun desteklemediği bir davranış istediğinde özel durum yaması yazmak yerine motora genel bir yetenek ekliyoruz.

## Sabit NPC Yerine Dinamik Token’lar

Bannerlord kampanyaları hızla değişiyor; lordlar ölüyor, şehirler el değiştiriyor, savaş sınırları kayıyor. Bir karakter ID’sini sabitlemek modun yüklendiği kayıtların yarısını bozar.

Questliner bu sorunu çalışma zamanında çalışan `TargetResolverService` ile çözüyor ve metinlere `{Alias_Link}`, `{Alias_Name}` gibi dinamik belirteçler enjekte ediyor. Hedeflenen lord ölmüşse veya şehir düşman elindeyse sistem koşullara uyan başka bir adayı güvenli biçimde seçiyor.

## EN ve TR Dil Paritesi

Modları hem uluslararası hem Türk oyuncular için yayınladığım için eksik veya kırık çeviri anahtarı modun kalitesini anında düşürüyor. Her içerik paketinde `{=str_id}` bazında 1:1 İngilizce–Türkçe eşleşmesini paketleme öncesi kontrol ediyoruz.

## Ne İyi Çalıştı, Ne Zorladı?

Veri ve kodu ayırmak *Scavenger Pigeons* üzerinde iterasyon yaparken büyük zaman kazandırdı: hikâye değişiklikleri yeniden derleme beklemeden saniyeler içinde test edilebiliyor. En zor kısım hâlâ oyun ortasında değişen şemalarda kayıt (save) uyumluluğunu korumak; bu yüzden eklemeli XML şeması ve erken doğrulama, süslü soyutlamalardan çok daha değerli oluyor.
