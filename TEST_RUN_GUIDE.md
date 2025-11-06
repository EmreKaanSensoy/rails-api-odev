# Test Çalıştırma Kılavuzu

## ✅ Script'ler Eklendi

Ana dizindeki `package.json`'a şu script'ler eklendi:

- `npm run cucumber` - Cucumber testlerini çalıştır
- `npm run cypress:run` - Cypress testlerini headless modda çalıştır
- `npm run cypress:open` - Cypress testlerini interactive modda çalıştır
- `npm run start:frontend-nextjs` - Next.js frontend'i başlat (port 8000)

## 🚀 Testleri Çalıştırmadan Önce

### 1. Rails API Sunucusunu Başlatın
```bash
rails server
```
API `http://localhost:3000` adresinde çalışacak.

### 2. Next.js Frontend'i Başlatın
```bash
# Seçenek 1: Ana dizinden
npm run start:frontend-nextjs

# Seçenek 2: frontend-nextjs dizininden
cd frontend-nextjs
npm run dev
```
Frontend `http://localhost:8000` adresinde çalışacak.

## 🧪 Testleri Çalıştırma

### Cypress Testleri
```bash
npm run cypress:run
```

### Cucumber Testleri
```bash
npm run cucumber
```

## 📊 Beklenen Sonuç (Green Phase)

- ✅ Cypress: 5/5 passing
- ✅ Cucumber: 4/4 scenarios passing

## 🔧 Sorun Giderme

### "Missing script" hatası
- `package.json` dosyasının doğru dizinde olduğundan emin olun
- `npm install` çalıştırın

### Frontend bağlantı hatası
- Frontend'in `http://localhost:8000` adresinde çalıştığından emin olun
- Browser'da `http://localhost:8000` adresini açıp kontrol edin

### API bağlantı hatası
- Rails server'ın çalıştığından emin olun
- `http://localhost:3000/api/v1/courses` endpoint'ini test edin

