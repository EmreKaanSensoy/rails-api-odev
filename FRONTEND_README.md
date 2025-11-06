# Next.js Frontend - Course Platform

## 🚀 Hızlı Başlangıç

### 1. Bağımlılıkları Yükleyin
```bash
cd frontend-nextjs
npm install
```

### 2. Development Server'ı Başlatın
```bash
npm run dev
```

Frontend `http://localhost:8000` adresinde çalışacak.

### 3. Rails API Sunucusunu Başlatın
```bash
# Ana dizinde (course_platform_api)
rails server
```

API `http://localhost:3000` adresinde çalışacak.

## 📁 Proje Yapısı

```
frontend-nextjs/
├── app/
│   ├── components/
│   │   ├── CreateCourseForm.tsx    # Kurs oluşturma formu
│   │   ├── MessageContainer.tsx    # Success/error mesajları
│   │   └── Navbar.tsx              # Navigation bar
│   ├── globals.css                 # Global stiller
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Ana sayfa (Courses)
├── lib/
│   └── api.ts                      # API service layer
└── package.json
```

## ✅ Test Uyumluluğu

Tüm testlerin geçmesi için gerekli elementler eklendi:

- ✅ `#courses-page` - Ana sayfa container
- ✅ `#create-course-form` - Form container
- ✅ `#course-form` - Form element
- ✅ `#course-title` - Title input
- ✅ `#course-description` - Description textarea
- ✅ `#course-teacher-id` - Teacher select
- ✅ `#courses-list` - Courses list container
- ✅ `[data-cy="success-message"]` - Success message
- ✅ `button` with text "Create Course"

## 🧪 Testleri Çalıştırma

### Cypress Testleri
```bash
# Ana dizinde (course_platform_api)
npm run cypress:run
```

### Cucumber Testleri
```bash
# Ana dizinde (course_platform_api)
npm run cucumber
```

## 🔧 Sorun Giderme

### Frontend başlamıyor
- Port 8000'in kullanılabilir olduğundan emin olun
- `node_modules` klasörünü silip `npm install` yapın

### API bağlantı hatası
- Rails server'ın çalıştığından emin olun
- CORS ayarlarını kontrol edin

### Testler başarısız
- Frontend'in `http://localhost:8000` adresinde çalıştığından emin olun
- Browser console'da hata olup olmadığını kontrol edin

## 📝 Notlar

- Frontend Next.js 16 ile oluşturuldu
- TypeScript kullanılıyor
- Mevcut CSS stilleri korundu
- API entegrasyonu tamamlandı

