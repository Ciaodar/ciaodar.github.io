---
title: "LeylART 3B Galeri (ArtistPortfolio3D)"
description: "Annemin resimleri için Three.js ve React Three Fiber ile geliştirdiğim, tamamen Markdown dosyalarıyla beslenen, duvar panoları ve sesli anlatım destekli prosedürel 3B sanat galerisi."
pubDate: 2026-12-22
category: app
status: released
role: "Tek Geliştirici"
techStack:
  - Three.js
  - React Three Fiber
  - TypeScript
  - Vite
  - Markdown
repoUrl: "https://github.com/Ciaodar/ArtistPortfolio3D"
liveUrl: "https://leylart.netlify.app/3d/"
embedUrl: "https://leylart.netlify.app/3d/"
embedTitle: "LeylART 3D Sanat Galerisi"
cover: "/images/projects/leylart-3d.webp"
featured: false
order: 5
lang: tr
slugKey: leylart-3d
---

Annemin sanat portfolyosu ([LeylART](https://leylart.netlify.app/)) için hazırladığım bu proje; sanatçı biyografisinin, sergi dizininin, tablo hikâyelerinin, sesli anlatım düğmelerinin ve iletişim duvarının doğrudan 3B müze ortamının içinde yaşadığı tam ekran bir WebGL galerisi.

## Öne Çıkanlar

- **Kodsuz içerik yönetimi**: Yeni bir eser eklemek için `Artifacts/` klasörüne görsel, `story.md` ve isteğe bağlı sesli anlatım dosyası koymak yeterli. Derleme betiği her tablonun en-boy oranını otomatik ölçüyor ve 21 eserlik müze mimarisini eser sayısına göre kendisi genişletiyor.
- **Masaüstü ve mobil kontrol**: Bilgisayarda WASD + fare kilidi (pointer-lock), telefon ve tablette ise ekran içi joystick ve dokunmatik kamera kontrolü destekliyor.
- **Gömülebilir yapı**: Göreli yollar, `?artifact=<slug>` ile belirli esere doğrudan odaklanma ve `window.postMessage` olayları sayesinde ana portfolyo sitesine veya herhangi bir `<iframe>` alanına sorunsuz gömülebiliyor.
