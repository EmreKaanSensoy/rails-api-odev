# Course Platform API - Detaylı Dokümantasyon

Bu dokümantasyon, Course Platform API'sinin tüm endpoint'lerini, request/response formatlarını ve örnekleri içermektedir.

## 📋 İçindekiler

1. [Genel Bilgiler](#genel-bilgiler)
2. [Authentication](#authentication)
3. [Response Formatları](#response-formatları)
4. [Error Handling](#error-handling)
5. [Teachers API](#teachers-api)
6. [Students API](#students-api)
7. [Courses API](#courses-api)
8. [Enrollments API](#enrollments-api)
9. [Reviews API](#reviews-api)

## 🔧 Genel Bilgiler

**Base URL**: `http://localhost:3000/api/v1`

**Content-Type**: `application/json`

**Accept**: `application/json`

## 🔐 Authentication

Şu anda API authentication gerektirmemektedir. Tüm endpoint'ler herkese açıktır.

## 📊 Response Formatları

### Başarılı Response

```json
{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}
```

### Hata Response

```json
{
  "name": ["can't be blank"],
  "email": ["has already been taken"]
}
```

## ❌ Error Handling

### HTTP Status Kodları

- `200 OK` - İşlem başarılı
- `201 Created` - Kaynak başarıyla oluşturuldu
- `400 Bad Request` - Geçersiz istek
- `404 Not Found` - Kaynak bulunamadı
- `422 Unprocessable Entity` - Validation hatası
- `500 Internal Server Error` - Sunucu hatası

### Error Response Formatı

```json
{
  "error": "Error message",
  "details": "Detailed error information"
}
```

---

## 👨‍🏫 Teachers API

### GET /teachers

Tüm öğretmenleri listeler.

**Response:**

```json
[
  {
    "id": "64a1b2c3d4e5f6789abcdef0",
    "name": "Dr. Ahmet Yılmaz",
    "email": "ahmet.yilmaz@example.com",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": "64a1b2c3d4e5f6789abcdef1",
    "name": "Prof. Dr. Fatma Kaya",
    "email": "fatma.kaya@example.com",
    "created_at": "2024-01-15T11:00:00.000Z",
    "updated_at": "2024-01-15T11:00:00.000Z"
  }
]
```

### GET /teachers/:id

Belirli bir öğretmenin detaylarını ve kurslarını getirir.

**Parameters:**

- `id` (string, required) - Öğretmen ID'si

**Response:**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z",
  "courses": [
    {
      "id": "64a1b2c3d4e5f6789abcdef2",
      "title": "Ruby on Rails Temelleri",
      "description": "Ruby on Rails ile web geliştirme öğrenin",
      "teacher_id": "64a1b2c3d4e5f6789abcdef0",
      "created_at": "2024-01-15T12:00:00.000Z",
      "updated_at": "2024-01-15T12:00:00.000Z"
    }
  ]
}
```

### POST /teachers

Yeni bir öğretmen oluşturur.

**Request Body:**

```json
{
  "teacher": {
    "name": "Dr. Ahmet Yılmaz",
    "email": "ahmet.yilmaz@example.com"
  }
}
```

**Validation Rules:**

- `name` - Gerekli, boş olamaz
- `email` - Gerekli, benzersiz olmalı, geçerli email formatında

**Response (201 Created):**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}
```

---

## 👨‍🎓 Students API

### GET /students

Tüm öğrencileri listeler.

**Response:**

```json
[
  {
    "id": "64a1b2c3d4e5f6789abcdef3",
    "name": "Ayşe Demir",
    "email": "ayse.demir@example.com",
    "created_at": "2024-01-15T13:00:00.000Z",
    "updated_at": "2024-01-15T13:00:00.000Z"
  }
]
```

### GET /students/:id

Belirli bir öğrencinin detaylarını ve kayıtlı kurslarını getirir.

**Parameters:**

- `id` (string, required) - Öğrenci ID'si

**Response:**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef3",
  "name": "Ayşe Demir",
  "email": "ayse.demir@example.com",
  "created_at": "2024-01-15T13:00:00.000Z",
  "updated_at": "2024-01-15T13:00:00.000Z",
  "courses": [
    {
      "id": "64a1b2c3d4e5f6789abcdef2",
      "title": "Ruby on Rails Temelleri",
      "description": "Ruby on Rails ile web geliştirme öğrenin",
      "teacher_id": "64a1b2c3d4e5f6789abcdef0",
      "created_at": "2024-01-15T12:00:00.000Z",
      "updated_at": "2024-01-15T12:00:00.000Z"
    }
  ]
}
```

### POST /students

Yeni bir öğrenci oluşturur.

**Request Body:**

```json
{
  "student": {
    "name": "Ayşe Demir",
    "email": "ayse.demir@example.com"
  }
}
```

**Validation Rules:**

- `name` - Gerekli, boş olamaz
- `email` - Gerekli, benzersiz olmalı, geçerli email formatında

**Response (201 Created):**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef3",
  "name": "Ayşe Demir",
  "email": "ayse.demir@example.com",
  "created_at": "2024-01-15T13:00:00.000Z",
  "updated_at": "2024-01-15T13:00:00.000Z"
}
```

---

## 📚 Courses API

### GET /courses

Tüm kursları öğretmen bilgileri ile birlikte listeler.

**Response:**

```json
[
  {
    "id": "64a1b2c3d4e5f6789abcdef2",
    "title": "Ruby on Rails Temelleri",
    "description": "Ruby on Rails ile web geliştirme öğrenin",
    "teacher_id": "64a1b2c3d4e5f6789abcdef0",
    "created_at": "2024-01-15T12:00:00.000Z",
    "updated_at": "2024-01-15T12:00:00.000Z",
    "teacher": {
      "id": "64a1b2c3d4e5f6789abcdef0",
      "name": "Dr. Ahmet Yılmaz",
      "email": "ahmet.yilmaz@example.com"
    }
  }
]
```

### GET /courses/:id

Belirli bir kursun detaylarını öğretmen, öğrenciler ve yorumlar ile birlikte getirir.

**Parameters:**

- `id` (string, required) - Kurs ID'si

**Response:**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef2",
  "title": "Ruby on Rails Temelleri",
  "description": "Ruby on Rails ile web geliştirme öğrenin",
  "teacher_id": "64a1b2c3d4e5f6789abcdef0",
  "created_at": "2024-01-15T12:00:00.000Z",
  "updated_at": "2024-01-15T12:00:00.000Z",
  "teacher": {
    "id": "64a1b2c3d4e5f6789abcdef0",
    "name": "Dr. Ahmet Yılmaz",
    "email": "ahmet.yilmaz@example.com"
  },
  "reviews": [
    {
      "id": "64a1b2c3d4e5f6789abcdef5",
      "content": "Harika bir kurs!",
      "rating": 5,
      "course_id": "64a1b2c3d4e5f6789abcdef2",
      "student_id": "64a1b2c3d4e5f6789abcdef3"
    }
  ],
  "students": [
    {
      "id": "64a1b2c3d4e5f6789abcdef3",
      "name": "Ayşe Demir",
      "email": "ayse.demir@example.com"
    }
  ]
}
```

### POST /courses

Yeni bir kurs oluşturur.

**Request Body:**

```json
{
  "course": {
    "title": "Ruby on Rails Temelleri",
    "description": "Ruby on Rails ile web geliştirme öğrenin",
    "teacher_id": "64a1b2c3d4e5f6789abcdef0"
  }
}
```

**Validation Rules:**

- `title` - Gerekli, boş olamaz
- `teacher_id` - Gerekli, geçerli öğretmen ID'si olmalı

**Response (201 Created):**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef2",
  "title": "Ruby on Rails Temelleri",
  "description": "Ruby on Rails ile web geliştirme öğrenin",
  "teacher_id": "64a1b2c3d4e5f6789abcdef0",
  "created_at": "2024-01-15T12:00:00.000Z",
  "updated_at": "2024-01-15T12:00:00.000Z"
}
```

### PUT/PATCH /courses/:id

Mevcut bir kursu günceller.

**Parameters:**

- `id` (string, required) - Kurs ID'si

**Request Body:**

```json
{
  "course": {
    "title": "Güncellenmiş Kurs Başlığı",
    "description": "Güncellenmiş kurs açıklaması"
  }
}
```

**Response (200 OK):**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef2",
  "title": "Güncellenmiş Kurs Başlığı",
  "description": "Güncellenmiş kurs açıklaması",
  "teacher_id": "64a1b2c3d4e5f6789abcdef0",
  "created_at": "2024-01-15T12:00:00.000Z",
  "updated_at": "2024-01-15T14:00:00.000Z"
}
```

### DELETE /courses/:id

Belirli bir kursu siler.

**Parameters:**

- `id` (string, required) - Kurs ID'si

**Response (200 OK):**

```json
{
  "message": "Kurs başarıyla silindi."
}
```

---

## 📝 Enrollments API

### POST /courses/:course_id/enrollments

Bir öğrenciyi kursa kaydeder.

**Parameters:**

- `course_id` (string, required) - Kurs ID'si

**Request Body:**

```json
{
  "enrollment": {
    "student_id": "64a1b2c3d4e5f6789abcdef3"
  }
}
```

**Validation Rules:**

- `student_id` - Gerekli, geçerli öğrenci ID'si olmalı

**Response (201 Created):**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef4",
  "course_id": "64a1b2c3d4e5f6789abcdef2",
  "student_id": "64a1b2c3d4e5f6789abcdef3",
  "created_at": "2024-01-15T15:00:00.000Z",
  "updated_at": "2024-01-15T15:00:00.000Z"
}
```

---

## ⭐ Reviews API

### GET /courses/:course_id/reviews

Belirli bir kursun tüm yorumlarını öğrenci bilgileri ile birlikte listeler.

**Parameters:**

- `course_id` (string, required) - Kurs ID'si

**Response:**

```json
[
  {
    "id": "64a1b2c3d4e5f6789abcdef5",
    "content": "Harika bir kurs, çok şey öğrendim!",
    "rating": 5,
    "course_id": "64a1b2c3d4e5f6789abcdef2",
    "student_id": "64a1b2c3d4e5f6789abcdef3",
    "created_at": "ENROLLMENT_DATE",
    "updated_at": "ENROLLMENT_DATE",
    "student": {
      "id": "64a1b2c3d4e5f6789abcdef3",
      "name": "Ayşe Demir",
      "email": "ayse.demir@example.com"
    }
  }
]
```

### POST /courses/:course_id/reviews

Bir kursa yorum ekler.

**Parameters:**

- `course_id` (string, required) - Kurs ID'si

**Request Body:**

```json
{
  "review": {
    "content": "Harika bir kurs, çok şey öğrendim!",
    "rating": 5,
    "student_id": "64a1b2c3d4e5f6789abcdef3"
  }
}
```

**Validation Rules:**

- `content` - Gerekli, boş olamaz
- `rating` - Gerekli, 1-5 arasında tam sayı olmalı
- `student_id` - Gerekli, geçerli öğrenci ID'si olmalı

**Response (201 Created):**

```json
{
  "id": "64a1b2c3d4e5f6789abcdef5",
  "content": "Harika bir kurs, çok şey öğrendim!",
  "rating": 5,
  "course_id": "64a1b2c3d4e5f6789abcdef2",
  "student_id": "64a1b2c3d4e5f6789abcdef3",
  "created_at": "2024-01-15T16:00:00.000Z",
  "updated_at": "2024-01-15T16:00:00.000Z"
}
```

---

## 🧪 Test Örnekleri

### cURL Komutları

#### Öğretmen Oluşturma

```bash
curl -X POST http://localhost:3000/api/v1/teachers \
  -H "Content-Type: application/json" \
  -d '{
    "teacher": {
      "name": "Dr. Ahmet Yılmaz",
      "email": "ahmet.yilmaz@example.com"
    }
  }'
```

#### Öğrenci Oluşturma

```bash
curl -X POST http://localhost:3000/api/v1/students \
  -H "Content-Type: application/json" \
  -d '{
    "student": {
      "name": "Ayşe Demir",
      "email": "ayse.demir@example.com"
    }
  }'
```

#### Kurs Oluşturma

```bash
curl -X POST http://localhost:3000/api/v1/courses \
  -H "Content-Type: application/json" \
  -d '{
    "course": {
      "title": "Ruby on Rails Temelleri",
      "description": "Ruby on Rails ile web geliştirme öğrenin",
      "teacher_id": "TEACHER_ID_BURAYA"
    }
  }'
```

#### Kursa Kayıt Olma

```bash
curl -X POST http://localhost:3000/api/v1/courses/COURSE_ID/enrollments \
  -H "Content-Type: application/json" \
  -d '{
    "enrollment": {
      "student_id": "STUDENT_ID_BURAYA"
    }
  }'
```

#### Kursa Yorum Yapma

```bash
curl -X POST http://localhost:3000/api/v1/courses/COURSE_ID/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "review": {
      "content": "Harika bir kurs, çok şey öğrendim!",
      "rating": 5,
      "student_id": "STUDENT_ID_BURAYA"
    }
  }'
```

### JavaScript Fetch Örnekleri

#### Öğretmen Oluşturma

```javascript
const createTeacher = async () => {
  const response = await fetch("http://localhost:3000/api/v1/teachers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      teacher: {
        name: "Dr. Ahmet Yılmaz",
        email: "ahmet.yilmaz@example.com",
      },
    }),
  });

  const data = await response.json();
  console.log(data);
};
```

#### Tüm Kursları Listeleme

```javascript
const getCourses = async () => {
  const response = await fetch("http://localhost:3000/api/v1/courses");
  const data = await response.json();
  console.log(data);
};
```

---

## 🔍 Troubleshooting

### Yaygın Hatalar

1. **404 Not Found**

   - Endpoint URL'sini kontrol edin
   - ID'lerin doğru olduğundan emin olun

2. **422 Unprocessable Entity**

   - Request body formatını kontrol edin
   - Validation kurallarını gözden geçirin

3. **MongoDB Bağlantı Hatası**
   - MongoDB servisinin çalıştığından emin olun
   - Bağlantı bilgilerini kontrol edin

### Debug İpuçları

- Rails log dosyalarını kontrol edin: `tail -f log/development.log`
- MongoDB log dosyalarını kontrol edin
- API response'larını browser developer tools ile inceleyin

---

## 📚 Ek Kaynaklar

- [Rails API Guide](https://guides.rubyonrails.org/api_app.html)
- [Mongoid Documentation](https://docs.mongodb.com/mongoid/current/)
- [REST API Best Practices](https://restfulapi.net/)
