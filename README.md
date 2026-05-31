# Squid Legal Bot

Bu proje, Discord üzerinde **Legal / Ticket / Mesai / Başvuru / Mazeret** gibi süreçleri yöneten bir bot uygulamasıdır. Kod yapısı; komutlar (`/src/commands`), event handler’lar (`/src/events`) ve yardımcı fonksiyonlar (`/src/functions`) şeklinde modülerdir.

---

## Özellikler

- **Slash Komutlar** (otomatik komut yükleme)
- **Ticket Sistemi** (açma/işlemler/loglar — repo içindeki event’ler)
- **Mesai Yönetimi** (mesai giriş/çıkış ve yetkili akışları)
- **Başvuru & Mazeret** süreçleri
- **Leaderboard** ve loglama

---

## Kurulum

### 1) Node.js
Projeyi çalıştırmadan önce Node.js’in yüklü olduğundan emin olun.

### 2) Paketleri yükle
```bash
npm install
```

### 3) Ayarlar (squid.json)
`./squid.json` dosyasında bot ayarları yer alır.

Örnek alanlar:
- `botSettings.token`
- `botSettings.clientID`
- `botSettings.ServerID`

**Token’ınızı gizli tutun**. Public repo’ya commit etmeyin.

---

## Çalıştırma

### Geliştirme / Normal çalışma
```bash
node squid.js
```

### Windows için bat dosyaları
- `baslat.bat`
- `kurulum.bat`

---

## Proje Yapısı

- `squid.js`  
  Botun giriş noktasıdır. Komutları Discord’a REST ile yükler ve `eventHandlers(client)` çağırır.

- `src/commands/`  
  Slash komutların bulunduğu klasör.

- `src/events/`  
  Discord event’leri (interaction, ticket, mesai, leaderboard vb.) burada tutulur.

- `src/functions/`  
  Yardımcı modüller (ör. izin/rol yardımcıları).

- `src/database/`  
  Local JSON database dosyaları (loglar/tablolar).

- `src/handlers/`  
  Komut ve event handler altyapısı.

---

## Komutlar Nasıl Yükleniyor?

`/squid.js` dosyasında `REST` kullanılarak komutlar Discord’a otomatik yüklenir.

---

## Güvenlik Notu

- `squid.json` içinde bulunan `token` değeri herkese açık şekilde paylaşılmamalıdır.
- Public GitHub’a atarken `.gitignore` / secrets yönetimi kullanın.

---

## Sürümleme ve Katkı

1. `main` yerine yeni branch oluşturun.
2. Değişikliklerinizi commitleyin.
3. Pull Request açın.

---

## Lisans

Projenin MIT lisansı bulunmaktadır.

