# Postman Script Örnekleri

Bu dokümantasyon, Postman collection'ında kullanılan pre-request ve post-response script'lerinin nasıl çalıştığını açıklar.

## 🔧 Script Yapısı

### 1. Pre-Request Script

Pre-request script, request gönderilmeden önce çalışır ve expected response'u environment'a kaydeder.

```javascript
// Expected response'u environment'a kaydet
pm.environment.set(
  "savedResponseBody",
  `{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}`
);
console.log("Expected response saved to environment");
```

### 2. Post-Response Script (Test Script)

Post-response script, response geldikten sonra çalışır ve expected ile actual response'u karşılaştırır.

```javascript
// Expected vs Actual Response karşılaştırması
pm.test("Response matches expected structure", function () {
  const actualResponse = pm.response.json();
  const expectedResponse = JSON.parse(pm.environment.get("savedResponseBody"));

  // Response'un object olduğunu kontrol et
  pm.expect(actualResponse).to.be.an("object");

  // Gerekli alanları kontrol et
  pm.expect(actualResponse).to.have.property("id");
  pm.expect(actualResponse).to.have.property("name");
  pm.expect(actualResponse).to.have.property("email");
  pm.expect(actualResponse).to.have.property("created_at");
  pm.expect(actualResponse).to.have.property("updated_at");

  // ID formatını kontrol et (MongoDB ObjectId format)
  pm.expect(actualResponse.id).to.match(/^[0-9a-fA-F]{24}$/);

  // Name ve email'in string olduğunu kontrol et
  pm.expect(actualResponse.name).to.be.a("string");
  pm.expect(actualResponse.email).to.be.a("string");
  pm.expect(actualResponse.email).to.include("@");

  // Name ve email değerlerini kontrol et
  pm.expect(actualResponse.name).to.eql(expectedResponse.name);
  pm.expect(actualResponse.email).to.eql(expectedResponse.email);

  console.log("✅ Response structure validation passed");
  console.log("Actual response:", JSON.stringify(actualResponse, null, 2));
  console.log("Expected structure:", JSON.stringify(expectedResponse, null, 2));

  // Teacher ID'yi environment'a kaydet (diğer request'ler için)
  pm.environment.set("teacher_id", actualResponse.id);
});

// Response body'yi environment'a kaydet (debug için)
pm.environment.set(
  "actualResponseBody",
  JSON.stringify(pm.response.json(), null, 2)
);
```

## 📋 Farklı Endpoint Türleri için Script Örnekleri

### GET Endpoint (Array Response)

```javascript
// Pre-Request Script
pm.environment.set(
  "savedResponseBody",
  `[
  {
    "id": "64a1b2c3d4e5f6789abcdef0",
    "name": "Dr. Ahmet Yılmaz",
    "email": "ahmet.yilmaz@example.com"
  }
]`
);

// Post-Response Script
pm.test("Response matches expected structure", function () {
  const actualResponse = pm.response.json();
  const expectedResponse = JSON.parse(pm.environment.get("savedResponseBody"));

  // Response'un array olduğunu kontrol et
  pm.expect(actualResponse).to.be.an("array");

  // Her item için gerekli alanları kontrol et
  actualResponse.forEach((item, index) => {
    pm.expect(item).to.have.property("id");
    pm.expect(item).to.have.property("name");
    pm.expect(item).to.have.property("email");
  });
});
```

### POST Endpoint (Object Response)

```javascript
// Pre-Request Script
pm.environment.set(
  "savedResponseBody",
  `{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}`
);

// Post-Response Script
pm.test("Response matches expected structure", function () {
  const actualResponse = pm.response.json();
  const expectedResponse = JSON.parse(pm.environment.get("savedResponseBody"));

  // Response'un object olduğunu kontrol et
  pm.expect(actualResponse).to.be.an("object");

  // Gerekli alanları kontrol et
  pm.expect(actualResponse).to.have.property("id");
  pm.expect(actualResponse).to.have.property("name");
  pm.expect(actualResponse).to.have.property("email");

  // Değerleri kontrol et
  pm.expect(actualResponse.name).to.eql(expectedResponse.name);
  pm.expect(actualResponse.email).to.eql(expectedResponse.email);

  // ID'yi environment'a kaydet
  pm.environment.set("teacher_id", actualResponse.id);
});
```

### PUT/PATCH Endpoint

```javascript
// Pre-Request Script
pm.environment.set(
  "savedResponseBody",
  `{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "title": "Güncellenmiş Kurs Başlığı",
  "description": "Güncellenmiş kurs açıklaması",
  "teacher_id": "64a1b2c3d4e5f6789abcdef0",
  "updated_at": "2024-01-15T14:00:00.000Z"
}`
);

// Post-Response Script
pm.test("Response matches expected structure", function () {
  const actualResponse = pm.response.json();
  const expectedResponse = JSON.parse(pm.environment.get("savedResponseBody"));

  // Response'un object olduğunu kontrol et
  pm.expect(actualResponse).to.be.an("object");

  // Güncellenen alanları kontrol et
  pm.expect(actualResponse.title).to.eql(expectedResponse.title);
  pm.expect(actualResponse.description).to.eql(expectedResponse.description);

  // ID'nin değişmediğini kontrol et
  pm.expect(actualResponse.id).to.eql(expectedResponse.id);
});
```

### DELETE Endpoint

```javascript
// Pre-Request Script
pm.environment.set(
  "savedResponseBody",
  `{
  "message": "Kurs başarıyla silindi."
}`
);

// Post-Response Script
pm.test("Response matches expected structure", function () {
  const actualResponse = pm.response.json();
  const expectedResponse = JSON.parse(pm.environment.get("savedResponseBody"));

  // Response'un object olduğunu kontrol et
  pm.expect(actualResponse).to.be.an("object");

  // Message alanını kontrol et
  pm.expect(actualResponse).to.have.property("message");
  pm.expect(actualResponse.message).to.eql(expectedResponse.message);
});
```

## 🔍 Environment Variables

Script'lerde kullanılan environment variables:

| Variable             | Açıklama                        | Örnek Değer                  |
| -------------------- | ------------------------------- | ---------------------------- |
| `savedResponseBody`  | Expected response (JSON string) | `{"id":"123","name":"Test"}` |
| `actualResponseBody` | Actual response (JSON string)   | `{"id":"123","name":"Test"}` |
| `teacher_id`         | Oluşturulan öğretmen ID'si      | `64a1b2c3d4e5f6789abcdef0`   |
| `student_id`         | Oluşturulan öğrenci ID'si       | `64a1b2c3d4e5f6789abcdef1`   |
| `course_id`          | Oluşturulan kurs ID'si          | `64a1b2c3d4e5f6789abcdef2`   |

## 📊 Test Sonuçları

Script'ler şu testleri yapar:

### ✅ Başarılı Testler

- Status code kontrolü (200, 201, 204)
- Response time kontrolü (< 5000ms)
- Content-Type kontrolü (application/json)
- Response structure kontrolü
- Field validation
- Data type kontrolü
- Value kontrolü

### ❌ Hata Durumları

- Status code hataları
- Response time aşımı
- JSON parse hataları
- Missing field hataları
- Data type hataları
- Value mismatch hataları

## 🎯 Console Logları

Script'ler şu logları üretir:

```
🚀 Request started: Get All Teachers
✅ Response structure validation passed
Actual response: {
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com"
}
Expected structure: {
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com"
}
⏱️ Total request time: 245ms
✅ Request completed: Get All Teachers
📊 Response status: 200
⏱️ Response time: 245ms
```

## 🔧 Customization

Script'leri ihtiyaçlarınıza göre özelleştirebilirsiniz:

### Expected Response'u Değiştirme

```javascript
// Pre-Request Script'te expected response'u güncelleyin
const expectedResponse = {
  // Yeni expected response yapısı
};
```

### Yeni Test Ekleme

```javascript
// Post-Response Script'te yeni test ekleyin
pm.test("Custom validation", function () {
  // Custom validation logic
});
```

### Environment Variable Ekleme

```javascript
// Yeni environment variable ekleyin
pm.environment.set("customVariable", "customValue");
```

Bu script'ler sayesinde API response'larınızı otomatik olarak test edebilir ve expected ile actual response'ları karşılaştırabilirsiniz! 🚀
