# Hızlı Başlangıç - Testleri Yeşile Çevirme

## 🚀 Adım Adım

### 1. Rails API Sunucusunu Başlatın
```bash
# Ana dizinde
rails server
```
API `http://localhost:3000` adresinde çalışacak.

### 2. Next.js Frontend'i Başlatın (Development Mode)
```bash
# Seçenek 1: Ana dizinden
npm run start:frontend-nextjs

# Seçenek 2: frontend-nextjs dizininden
cd frontend-nextjs
npm run dev
```

**ÖNEMLİ:** `npm run start` değil, `npm run dev` kullanın!
- `npm run dev` - Development mode (hot reload)
- `npm run start` - Production mode (önce build gerekir)

Frontend `http://localhost:8000` adresinde çalışacak.

### 3. Testleri Çalıştırın
```bash
# Ana dizinde
npm run cypress:run
npm run cucumber
```

## ✅ Beklenen Sonuç

- ✅ Cypress: 5/5 passing
- ✅ Cucumber: 4/4 scenarios passing

## 🔧 Sorun Giderme

### "Could not find a production build" hatası
- `npm run start` yerine `npm run dev` kullanın
- Development mode için build gerekmez

### Frontend başlamıyor
- Port 8000'in kullanılabilir olduğundan emin olun
- Başka bir process port 8000'i kullanıyor olabilir

### API bağlantı hatası
- Rails server'ın çalıştığından emin olun
- `http://localhost:3000/api/v1/courses` endpoint'ini test edin


