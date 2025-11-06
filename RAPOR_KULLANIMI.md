# 📊 Test Raporu Kullanım Kılavuzu

## 🎯 Oluşturulan Rapor

`test-report-red.html` dosyası oluşturuldu ve tüm testlerin kırmızı (başarısız) olduğunu gösteren görsel bir rapor içeriyor.

## 📖 Nasıl Kullanılır?

### 1. Raporu Görüntüleme

**Windows'ta:**
```bash
# Tarayıcıda aç
start test-report-red.html
```

**Veya:**
- Dosya gezgininde `test-report-red.html` dosyasına çift tıklayın
- Tarayıcı otomatik açılacak

### 2. Rapor İçeriği

Rapor şunları gösterir:
- ✅ **İstatistikler** - Test sayıları, screenshot sayısı, video sayısı
- 📸 **Ekran Görüntüleri** - Test başarısızlıklarında alınan screenshot'lar
- 🎥 **Test Videoları** - Tüm test çalıştırmalarının videoları
- 📋 **Test Senaryoları Listesi** - Tüm testlerin kırmızı durumu

### 3. Raporu Yenileme

Testleri çalıştırdıktan sonra raporu yenilemek için:

```bash
npm run generate:report
```

### 4. Test + Rapor (Tek Komut)

Testleri çalıştırıp otomatik rapor oluşturmak için:

```bash
npm run test:red:with-report
```

Bu komut:
1. Kırmızı testleri çalıştırır
2. Otomatik olarak rapor oluşturur

## 📸 Ekran Görüntüsü Alma

Rapordan ekran görüntüsü almak için:

1. **Tarayıcıda raporu açın**
2. **F12** tuşuna basın (Developer Tools)
3. **Ctrl + Shift + P** (Command Palette)
4. "Screenshot" yazın ve "Capture full size screenshot" seçin

**Veya:**

1. **Windows:** `Win + Shift + S` (Ekran Alıntısı Aracı)
2. **Mac:** `Cmd + Shift + 4`

## 🎨 Rapor Özellikleri

- 🔴 **Kırmızı Tema** - Tüm testlerin başarısız olduğunu vurgular
- 📊 **İstatistikler** - Test sayıları ve durumları
- 🖼️ **Görsel İçerik** - Screenshot'lar ve videolar
- 📋 **Detaylı Liste** - Her test senaryosunun durumu

## 🔄 Raporu Güncelleme

Testleri çalıştırdıktan sonra raporu güncellemek için:

```bash
# Sadece rapor oluştur
npm run generate:report

# Veya test + rapor birlikte
npm run test:red:with-report
```

## 💡 İpuçları

1. **Video Görüntüleme:** Rapordaki videoları tarayıcıda direkt oynatabilirsiniz
2. **Screenshot'lar:** Eğer screenshot yoksa, testlerin başarısız olması gerekiyor
3. **Mobil Görünüm:** Rapor responsive tasarımlı, mobilde de güzel görünür

## 📁 Dosya Konumları

- **Rapor:** `test-report-red.html`

---

