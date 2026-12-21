---
title: "SkyDrop Courier’da Active Ragdoll Fiziği ve Dalış Ekonomisi"
description: "Unity’de FreezeRotation kullanmadan hibrit Active Ragdoll kurma nedenim, balistik Elytra süzülmesi ve 0.75x dilim sönümlemesiyle yo-yo farming’i önleme yaklaşımım."
pubDate: 2026-12-14
tags:
  - Unity
  - Fizik
  - Active Ragdoll
  - Oyun Tasarımı
draft: false
lang: tr
slugKey: skydrop-courier-active-ragdoll-and-dive-economics
---

*Only Up!* tarzı dikey platform oyunlarının çoğunda düşmek yalnızca cezadır. **SkyDrop Courier**’da 600 metrelik bir kirişten kaymanın oyuncuyu oyundan soğutması yerine bir süzülme ve risk-ödül anına dönüşmesini istedim. Bu tasarım iki net mühendislik problemi doğurdu: fiziksel bir ragdoll’u kontrol edilebilir tutmak ve aynı yükseklikten sürekli atlayarak puan kasmayı engellemek.

## 1. `FreezeRotation` Olmadan Hibrit Active Ragdoll

`RigidbodyConstraints.FreezeRotation` kilidi tırmanışı öngörülebilir kılar ama sırtında dev bir kargo kutusu olan karakterin kirişe çarpınca savrulma komedisini tamamen öldürür.

Bunun yerine kurye tamamen serbest dönme (`RigidbodyConstraints.None`) ile çalışıyor:

- Pelvis üzerindeki **yaylı ışın (hover-spring raycast)** ve sürtünmesiz fizik materyali karakterin eğimlerde takılıp devrilmesini engelliyor.
- Tek bir shortest-arc **Quaternion Upright PD stabilizer** normal harekette karakteri dik tutacak torku (`ForceMode.Acceleration`) uyguluyor; sert çakılmada yay sertliğini sıfıra indirerek gerçek yuvarlanmaya izin veriyor.
- Çakılma sonrası kalkış, sekme bitip yere temas `0.85s` sürdüğünde başlıyor (son `0.40s` içinde tork yumuşakça açılıyor); havada sıkışmaya karşı `5.0s` güvenlik zaman aşımı bulunuyor.

Bu yapı platformer tepkiselliğini korurken *Party Animals* hissiyatında uzuv salınımı sağlıyor.

## 2. Tek Eğrili Balistik Süzülme

Oyuncular süzülme kanadını doğuştan değil drone mağazasından alarak açıyor. Havada ayrı bir “dalış” veya “yükselme” tuşu yok; yalnızca kamera eğimi tek bir balistik modeli sürüyor. Aşağı bakmak hızlandırıyor, yukarı çekmek hızı irtifaya çeviriyor; hava hızı `7.5 m/s` altına indiğinde yapay süzülme yerine gerçek stall ve serbest düşüş başlıyor.

## 3. Yo-Yo Farming’i Önlemek

Düşmek para (Bahşiş) kazandırmaya başladığında oyuncuların bulduğu ilk açık belli: 10 metre tırman, atla, puan topla, tekrarla.

Çözüm basit bir matematik kuralı. Kule 1 metrelik irtifa dilimlerine (`sliceResolutionMeters`) bölünüyor ve her dilim `1.0` (%100 verim) ile başlıyor. Bir oyuncu aynı dilimden her puan bankaladığında o dilimin kalan verimi `0.75x` azalıyor:

```text
1. geçiş: 1.000
2. geçiş: 0.750
3. geçiş: 0.5625
4. geçiş: 0.4219
```

Dürüst bir düşüş cezalandırılmıyor; ancak yüksek kazanç için oyuncunun daha yükseğe, taze dilimlere tırmanması gerekiyor. İrtifa çarpanı ve geride kalanlara verilen catch-up bonusuyla birlikte bu kural yarışın temposunu canlı tutuyor.
