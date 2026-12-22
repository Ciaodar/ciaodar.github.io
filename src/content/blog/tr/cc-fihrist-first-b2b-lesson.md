---
title: "Babam İçin CC_Fihrist’i Geliştirmek: İlk B2B Deneyimimden Çıkan Dersler"
description: "Teknik olmayan bir müşteriden doğrudan ister listesi istemenin neden işe yaramadığı, offline Android yığını seçimi ve 3 hata ayıklama turu sonrası revizesiz teslim."
pubDate: 2026-12-21
tags:
  - Android
  - Kotlin
  - Ürün
  - Devlog
draft: false
lang: tr
slugKey: cc-fihrist-first-b2b-lesson
---

Babam için geliştirdiğim **CC_Fihrist**, pratikte ilk B2B yazılım deneyimim oldu. Ortada resmi bir sözleşme ya da sprint panosu yoktu; ama yoğun bir iş gününde dosya numaralarını, müvekkilleri ve mahkeme kayıtlarını hızlıca bulması gereken gerçek bir son kullanıcı vardı.

Daha tek satır Kotlin yazmadan yazılım mühendisliğinin en klasik tuzağına düştüm.

## Müşteriden Doğrudan "İster Listesi" İstemek

Okulda projeler hazır bir ister dokümanıyla başlar. Ben de ilk iş olarak babamın karşısına geçip "Neler olsun, hangi özellikler lazım?" diye sordum. Hemen fark ettim ki bu soru teknik olmayan bir kullanıcı için neredeyse tamamen anlamsız.

Son kullanıcı veri modeli, filtreleme mantığı ya da CRUD ekranı diye düşünmüyor; yalnızca günlük işindeki tıkanıklığı biliyor. Soruyu yazılım diliyle sordukça cevaplar belirsizleşti.

İşler ancak "ister toplama" havasından çıkıp bir muhabir gibi röportaj yapmaya başladığımda çözüldü. "Hangi alanları tutalım?" yerine "Telefon çaldığında bir dosyayı nasıl arıyorsun, elinde o an hangi bilgi oluyor, mevcut tabloda seni ne yavaşlatıyor?" diye sordum. Gerçek akışı dinlemek, soyut planlamadan kat kat net bir kapsam çıkardı.

## Gerektiği Kadar Teknoloji Seçmek

İhtiyaç netleşince mimari karar da kendiliğinden oturdu. Bu iş için ne bir sunucuya, ne üyelik sistemine, ne bulut aboneliğine ne de çok platformlu bir web paneline gerek vardı.

Sadece Android üzerinde tamamen **çevrimdışı (offline)** çalışan bir çözüm işin tamamını görüyordu:

- Hızlı ve sade yerel arayüz için **Kotlin ve Jetpack Compose**
- İnternet olmadan anlık arama ve çoklu filtreleme için **Room DB** ve özel `CaseQueryBuilder`
- Mevcut kayıtları aktarmak ve güvenle saklamak için **CSV içe aktarma** ve yerel yedekleme (`BackupManager`)

Gereksiz katmanları baştan eleyince ne sunucu maliyeti kaldı ne senkronizasyon derdi.

## İşin Kolay Kısmı Üretimdi

İsterler doğru çıkarılıp yığın doğru seçildikten sonra işin en kolay kısmı kodu yazmak oldu.

Uygulamayı telefona kurduktan sonra gerçek kullanımda ortaya çıkan pürüzleri temizlediğimiz **3 debugging iterasyonu** yaptık. Son sürümü teslim ettiğimden beri tek bir revize talebi bile gelmedi. Bir yazılımcı için bundan daha temiz bir başarı ölçütü yok herhalde.
