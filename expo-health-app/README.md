# Multipl Myelom Hasta Takip ve Eğitim Mobil Uygulaması

Bu proje, Multipl Myelom hastaları için özel olarak geliştirilmiş, **tam teşekküllü ve bağımsız bir "Mobil Uygulamadır"**. Sistem React Native ve Expo altyapısı kullanılarak inşa edilmiş olup, doğrudan telefonlara kurulabilen **Android APK** ve iOS kurulum dosyaları çıktısı verecek şekilde tasarlanmıştır.

Uygulamanın arayüzü, en modern "Glassmorphism" (Cam efekti) UI/UX prensipleri kullanılarak tasarlanmış ve kullanıcı dostu bir karanlık tema (dark mode) ile güçlendirilmiştir.

## İçerdiği Modüller ve Özellikler
Uygulama, hastaların günlük yaşantısını kolaylaştırmak ve tedaviyi takip etmek için aşağıdaki tüm modülleri aktif olarak barındırır:

- **🔐 Kullanıcı Giriş & Profil Yönetimi:** Kullanıcı girişi, profil resmi düzenleme, metin boyutu ayarlama ve karanlık/aydınlık mod seçenekleri.
- **📝 Günlüklerim (Kayıtlar):** Hastaların günlük olarak ağrı, ateş, yorgunluk gibi semptomlarını 0-10 arası barlarla işaretlediği hassas takip ekranı.
- **🥗 Sağlıklı Yaşam ve Egzersiz:** Günlük su tüketimi (bardak hesabı), kalori takibi ve egzersiz türüne göre geçirdiği dakikaların kaydedildiği modül.
- **📚 Eğitimlerim:** Hastalıkla ilgili (Örn: Multipl Miyelom nedir, ağrı yönetimi) detaylı resimli makaleler ve okudukça dolan ilerleme (%100) çubukları.
- **💬 Bilgi Paylaşımı (Öneriler):** Hastaların ve yöneticinin birbiriyle iletişim kurduğu, gönderilere kalp (beğeni) atabildiği ve yorum yazabildiği interaktif sosyal forum alanı.
- **🔔 Hatırlatmalar:** Sistemden ve doktordan gelen okunmamış eğitimler, su içme hatırlatmaları gibi bildirimlerin listelendiği, çöp kutusu ikonuyla silinebilen pano.
- **⭐ Görüşlerim:** Kullanıcıların uygulamayı ve deneyimi 5 yıldız üzerinden puanlayıp sisteme gönderebildiği değerlendirme ekranı.

## Projeyi Yerelde (Kendi Bilgisayarınızda) Çalıştırma

Projeyi bilgisayarınızda veya cihazınızda yerel olarak (local) test etmek için aşağıdaki adımları sırasıyla izleyin:

1. **Gereksinimler:** Bilgisayarınızda [Node.js](https://nodejs.org/) yüklü olmalıdır.
2. Bu projeyi bilgisayarınıza indirin.
3. Terminal (veya Komut Satırını) açarak bu projenin (klasörün) içine girin.
4. Gerekli kütüphane ve paketleri yüklemek için terminalde aşağıdaki komutu çalıştırın:
   ```bash
   npm install
   ```
5. Uygulamayı Expo üzerinden başlatmak için:
   ```bash
   npx expo start
   ```
   *Bu komut terminal ekranında bir karekod (QR code) oluşturacaktır.*
6. **Telefonunuzda Canlı Test İçin:** iOS (App Store) veya Android (Play Store) cihazınıza **"Expo Go"** uygulamasını indirin. Telefon kameranızla veya uygulamanın içinden ekrandaki karekodu okutarak anında test edebilirsiniz.

## APK Kurulumu ve İndirme
Bu uygulama tam bir mobil proje olduğu için **.apk** uzantılı kurulum dosyasına sahiptir. Expo EAS (Expo Application Services) kullanılarak doğrudan Android telefonlara indirilebilir hale getirilmiştir. 

- Derlenmiş en güncel Android APK Dosyasına ulaşmak ve indirmek için [Buraya Tıklayın](https://expo.dev/accounts/sudenury/projects/expo-health-app/builds/0e409986-d756-44e1-81a2-6ec9ad834735). 
*(Linke gittiğinizde "Download" veya "Install" butonuna basarak telefonunuza kurabilirsiniz).*

## Uygulama Tanıtım Videosu
- [https://www.youtube.com/shorts/nXohG2lEgDE]

---
*Geliştirici Notu: Sadece ön yüz tasarımı değil; verilerin ve kullanıcı girişlerinin state (durum) yönetimi React Hook'ları kullanılarak projenin içine tamamen gömülmüş gerçek bir mobil uygulamadır.*
