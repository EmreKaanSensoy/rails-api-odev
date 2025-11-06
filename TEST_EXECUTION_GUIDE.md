# API Test Execution Guide

## 🎯 Görev 1: API Testi - Postman Uygulaması

### 1.1 Test Senaryoları Hazırlandı

✅ **GET Request Testi**: `Get All Teachers` endpoint'i

- JWT Authentication ile korumalı
- Response status, time, content-type kontrolü
- Response structure validation
- MongoDB ObjectId format kontrolü

✅ **POST Request Testi**: `Create Teacher` endpoint'i

- JWT Authentication ile korumalı
- Request body validation
- Response structure validation
- Email format kontrolü

✅ **JWT Authentication**: `Login (Get JWT Token)` endpoint'i

- Token format validation (xxx.xxx.xxx)
- Token environment'a kaydetme
- Authorization header kontrolü

### 1.2 Test Script'leri

**En az 2 adet test script eklendi:**

1. **JWT Token Validation Script**:

   ```javascript
   pm.test("JWT Token is present in request", function () {
     const authHeader = pm.request.headers.get("Authorization");
     pm.expect(authHeader).to.not.be.undefined;
     pm.expect(authHeader).to.include("Bearer");
   });
   ```

2. **Response Data Validation Script**:
   ```javascript
   pm.test("Response data is valid", function () {
     const response = pm.response.json();
     if (response.id) {
       pm.expect(response.id).to.match(/^[0-9a-fA-F]{24}$/);
     }
     if (response.email) {
       pm.expect(response.email).to.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
     }
   });
   ```

### 1.3 Newman CLI ile Test Çalıştırma

#### Kurulum:

```bash
# Newman CLI kurulumu
npm install -g newman newman-reporter-html

# Veya package.json ile
npm install
```

#### Test Çalıştırma:

**Windows için:**

```cmd
run-tests.bat
```

**Linux/Mac için:**

```bash
./run-tests.sh
```

**Manuel çalıştırma:**

```bash
newman run Course_Platform_API.postman_collection.json -e environment.json --reporters cli,json,html --reporter-json-export test-results.json --reporter-html-export test-results.html
```

### 1.4 Rapor Dosyaları

Test çalıştırıldıktan sonra şu dosyalar oluşacak:

- **`test-results.json`**: JSON formatında detaylı test sonuçları
- **`test-results.html`**: HTML formatında görsel test raporu

### 1.5 Test Sonuçları Örneği

```json
{
  "run": {
    "stats": {
      "iterations": {
        "total": 1,
        "pending": 0,
        "failed": 0
      },
      "items": {
        "total": 5,
        "pending": 0,
        "failed": 0
      },
      "requests": {
        "total": 5,
        "pending": 0,
        "failed": 0
      },
      "testScripts": {
        "total": 5,
        "pending": 0,
        "failed": 0
      },
      "prerequestScripts": {
        "total": 1,
        "pending": 0,
        "failed": 0
      }
    }
  }
}
```

## 🎯 Görev 2: API Sürümleme (Versioning) ve Semantic Kullanımı

### 2.1 Mevcut API Sürümleme Yapısı

**Projenizde kullanılan sürümleme:**

- **URL Path Versioning**: `/api/v1/`
- **Namespace yapısı**: `Api::V1::`

**Mevcut endpoint'ler:**

```
/api/v1/teachers
/api/v1/students
/api/v1/courses
/api/v1/courses/:id/reviews
/api/v1/courses/:id/enrollments
```

### 2.2 Semantic Versioning (Semver) Açıklaması

**Format**: `MAJOR.MINOR.PATCH`

- **MAJOR (1.0.0)**: Geriye dönük uyumsuz değişiklikler
- **MINOR (0.1.0)**: Yeni özellikler, geriye dönük uyumlu
- **PATCH (0.0.1)**: Bug fix'ler, geriye dönük uyumlu

**Örnekler:**

- `1.0.0` → İlk stabil sürüm
- `1.1.0` → Yeni endpoint eklendi (uyumlu)
- `1.1.1` → Bug fix (uyumlu)
- `2.0.0` → Breaking change (uyumsuz)

### 2.3 Yeni Sürüm Senaryosu

**Senaryo**: API'nin "users" endpoint'ine yeni bir alan eklendiğinde

**Mevcut v1 API:**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com"
}
```

**Yeni v2 API:**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "phone": "+90 555 123 4567",
  "department": "Computer Science"
}
```

### 2.4 Test Süreci Değişiklikleri

#### v1 → v2 Geçişinde Test Süreci:

1. **Backward Compatibility Test**:

   ```javascript
   // v1 endpoint'i hala çalışıyor mu?
   pm.test("v1 endpoint still works", function () {
     pm.response.to.have.status(200);
   });
   ```

2. **New Field Validation**:

   ```javascript
   // v2'de yeni alanlar var mı?
   pm.test("v2 has new fields", function () {
     const response = pm.response.json();
     pm.expect(response).to.have.property("phone");
     pm.expect(response).to.have.property("department");
   });
   ```

3. **Version Detection**:
   ```javascript
   // API version'ı doğru mu?
   pm.test("API version is v2", function () {
     const response = pm.response.json();
     pm.expect(response.api_version).to.eql("2.0.0");
   });
   ```

#### Test Collection Güncellemeleri:

1. **Yeni Environment Variables**:

   ```json
   {
     "key": "api_version",
     "value": "v2",
     "enabled": true
   }
   ```

2. **Version-specific Tests**:

   - `v1-compatibility-tests` folder
   - `v2-new-features-tests` folder
   - `migration-tests` folder

3. **Automated Version Testing**:

   ```bash
   # v1 tests
   newman run collection.json -e v1-environment.json

   # v2 tests
   newman run collection.json -e v2-environment.json

   # Both versions
   newman run collection.json -e v1-environment.json && newman run collection.json -e v2-environment.json
   ```

### 2.5 Önerilen Test Stratejisi

1. **Parallel Testing**: v1 ve v2'yi aynı anda test et
2. **Regression Testing**: v1'deki mevcut testlerin hala geçtiğini doğrula
3. **Feature Testing**: v2'deki yeni özellikleri test et
4. **Migration Testing**: v1'den v2'ye geçiş senaryolarını test et

## 📊 Rapor Özeti

### Tamamlanan Görevler:

✅ **Görev 1 - API Testi**:

- GET ve POST request'leri hazırlandı
- JWT Authentication eklendi
- 2+ test script eklendi
- Newman CLI kurulumu ve çalıştırma hazırlandı
- JSON ve HTML rapor çıktıları ayarlandı

✅ **Görev 2 - API Sürümleme**:

- Mevcut v1 sürümleme yapısı analiz edildi
- Semantic Versioning açıklandı
- v1→v2 geçiş senaryosu hazırlandı
- Test süreci değişiklikleri detaylandırıldı

### Kullanım:

1. **Test Çalıştırma**: `run-tests.bat` (Windows) veya `./run-tests.sh` (Linux/Mac)
2. **Rapor Görüntüleme**: `test-results.html` dosyasını tarayıcıda açın
3. **Detaylı Sonuçlar**: `test-results.json` dosyasını inceleyin
