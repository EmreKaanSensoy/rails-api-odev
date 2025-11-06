# Demo Test Çalıştırma Rehberi

## 🚀 Hızlı Başlangıç

### 1. Gereksinimler

- Node.js (v14+)
- Rails server çalışıyor olmalı
- MongoDB çalışıyor olmalı

### 2. Test Çalıştırma

#### Windows:

```cmd
# 1. Newman kurulumu
npm install -g newman newman-reporter-html

# 2. Test çalıştırma
run-tests.bat

# Veya manuel:
newman run Course_Platform_API.postman_collection.json -e environment.json --reporters cli,json,html --reporter-json-export test-results.json --reporter-html-export test-results.html
```

#### Linux/Mac:

```bash
# 1. Newman kurulumu
npm install -g newman newman-reporter-html

# 2. Test çalıştırma
./run-tests.sh

# Veya manuel:
newman run Course_Platform_API.postman_collection.json -e environment.json --reporters cli,json,html --reporter-json-export test-results.json --reporter-html-export test-results.html
```

### 3. Beklenen Çıktı

```
newman

Course Platform API

→ Authentication
  → Login (Get JWT Token)
    POST http://localhost:3000/api/v1/auth/login
    ✓ Status code is 200
    ✓ Response time is less than 5000ms
    ✓ Response contains JWT token
    ✓ JWT token has correct format

→ Teachers
  → Get All Teachers
    GET http://localhost:3000/api/v1/teachers
    ✓ Status code is 200
    ✓ Response time is less than 5000ms
    ✓ Content-Type is JSON
    ✓ Response matches expected structure
    ✓ JWT Token is present in request
    ✓ Response data is valid

  → Create Teacher
    POST http://localhost:3000/api/v1/teachers
    ✓ Status code is 201 (Created)
    ✓ Response time is less than 5000ms
    ✓ Content-Type is JSON
    ✓ Response matches expected structure
    ✓ JWT Token is present in request
    ✓ Response data is valid

┌─────────────────────────┬──────────┬──────────┐
│                         │ executed │   failed │
├─────────────────────────┼──────────┼──────────┤
│              iterations │        1 │        0 │
│                requests │        3 │        0 │
│            test-scripts │        3 │        0 │
│      prerequest-scripts │        1 │        0 │
│              assertions │       18 │        0 │
└─────────────────────────┴──────────┴──────────┘
```

### 4. Rapor Dosyaları

Test tamamlandıktan sonra:

- `test-results.json` - Detaylı JSON raporu
- `test-results.html` - Görsel HTML raporu

## 📊 Test Sonuçları Analizi

### Başarılı Test Kriterleri:

- ✅ Tüm HTTP status kodları doğru
- ✅ Response time < 5000ms
- ✅ JWT token formatı doğru
- ✅ Response structure validation
- ✅ Data validation (email, ID format)
- ✅ Authorization header kontrolü

### Test Coverage:

- **Authentication**: JWT token alma ve doğrulama
- **GET Requests**: Teachers listesi alma
- **POST Requests**: Yeni teacher oluşturma
- **Data Validation**: Email format, MongoDB ObjectId
- **Security**: JWT token varlığı kontrolü
