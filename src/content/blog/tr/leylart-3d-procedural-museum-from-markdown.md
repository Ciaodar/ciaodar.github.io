---
title: "LeylART 3B Galeri: Markdown Klasöründen Prosedürel Müze Üretmek"
description: "Annemin resimleri için Three.js ve React Three Fiber ile geliştirdiğim, Artifacts klasöründeki görsellerin en-boy oranına göre sahneyi kendisi kuran, iframe ile gömülebilir 3B sanat galerisinin mimari notları."
pubDate: 2026-12-24
tags:
  - Three.js
  - React Three Fiber
  - WebGL
  - Mimari
  - Devlog
draft: false
lang: tr
slugKey: leylart-3d-procedural-museum-from-markdown
embedUrl: "https://leylart.netlify.app/3d/"
embedTitle: "LeylART 3B Sanat Galerisi"
---

Annemin resim portfolyosu [LeylART](https://leylart.netlify.app/) için Three.js, React Three Fiber, TypeScript ve Vite kullanarak bir 3B sanat galerisi yazdım. Hemen yukarıdaki canlı önizlemeden doğrudan müzenin içinde yürüyebilir, bilgisayarda WASD + fare kilidiyle, telefonda veya tablette ekran içi joystick ve dokunmatik kamera kontrolüyle eserleri inceleyebilirsiniz.

Babam için yazdığım [CC_Fihrist](/tr/blog/cc-fihrist-first-b2b-lesson) uygulamasında olduğu gibi burada da temel kısıt aynıydı: teknik olmayan bir aile üyesinin kullanacağı bir işte yeni içerik eklemek kod açmayı gerektirmemeli. Bir tablo ekleneceği zaman 3B sahne koordinatlarıyla uğraşmak yerine bütün düzenin kendiliğinden oluşması gerekiyordu.

## İçerik ve Sahneyi Ayırmak: `Artifacts/` Klasörü

Müze deneyiminin tamamı WebGL sahnesinin içinde yaşıyor. Sanatçı biyografisi, sergi dizini, tablo hikâyeleri, duvar panoları, sesli anlatım düğmeleri ve iletişim duvarı ayrı HTML sayfalarına dağılmak yerine doğrudan mekânın bir parçası olarak yerleşiyor.

Yeni bir eser eklemek için `Artifacts/` klasörüne üç dosya bırakmak yeterli:

- Tablonun görsel dosyası.
- Eserin hikâyesini ve bilgilerini taşıyan `story.md`.
- Varsa isteğe bağlı sesli anlatım dosyası.

Derleme betiği her tablonun en-boy oranını otomatik ölçüyor. 21 eserlik mevcut müze mimarisi bu ölçümlere ve toplam eser sayısına göre kendisini genişletiyor. Bu yaklaşım iki somut problemi baştan kapatıyor: yeni bir tablo eklerken elle 3B koordinat yazmak gerekmiyor ve farklı oranlardaki tablolar çerçeve içinde sünmeden kendi boyutuna uygun asılıyor.

## Masaüstü ve Mobil Kontroller

Web'de 3B galeri yaparken en kolay ihmal edilen kısım mobil deneyim. Masaüstünde birinci şahıs gezinme için WASD hareketi ve fare kilidi (pointer-lock) rahat çalışıyor, ancak telefonda klavye olmadığı için aynı sahne kullanılamaz hale gelebiliyor.

Bu yüzden kontrol katmanını baştan iki giriş modeline göre kurdum:

- Bilgisayarda WASD ve fare kilidiyle serbest gezinme.
- Telefon ve tablette ekran içi joystick ile dokunmatik kamera kontrolü.

Yukarıdaki gömülü pencerede `allow="fullscreen; pointer-lock"` tanımı da aynı nedenle duruyor; isteyen doğrudan bu yazı içinde gezebiliyor, isteyen "Tam ekranda aç" bağlantısıyla galeriye tek başına geçebiliyor.

## Tek Başına Demo Yerine Gömülebilir Uygulama

Bir 3B WebGL projesini ayrı bir sekmede göstermek kolay, ama onu mevcut bir portfolyo sitesine veya bu blog yazısına yerleştirmek birkaç küçük mimari karar istiyor:

- Göreli dosya yolları sayesinde uygulama hangi alt dizinde veya alan adında barındırılırsa barındırılsın varlık yolları bozulmuyor.
- `?artifact=<slug>` parametresiyle doğrudan belirli bir esere odaklanılabiliyor.
- `window.postMessage` olayları üzerinden galeri, içinde bulunduğu üst sayfaya seçim bilgisini iletebiliyor.

Bu üç parça sayesinde 3B galeri tek başına açılan bir vitrin olarak da, ana [LeylART](https://leylart.netlify.app/) sitesi veya bir `<iframe>` alanı içinde gömülü bir bileşen olarak da aynı kod tabanından çalışıyor.

Projenin detay sayfasına [LeylART 3B Galeri](/tr/projects/leylart-3d) bağlantısından, kaynak koduna ise [GitHub'daki ArtistPortfolio3D deposundan](https://github.com/Ciaodar/ArtistPortfolio3D) ulaşabilirsiniz.
