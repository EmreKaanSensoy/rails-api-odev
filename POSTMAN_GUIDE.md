# Postman Collection Kullanım Rehberi

Bu rehber, Course Platform API için hazırlanan Postman collection'ının nasıl kullanılacağını açıklar.

## 📥 Collection'ı İçe Aktarma

### 1. Postman'i Açın

- Postman uygulamasını açın
- Eğer yüklü değilse [Postman'i indirin](https://www.postman.com/downloads/)

### 2. Collection'ı İçe Aktarın

1. Postman'de **Import** butonuna tıklayın
2. **Upload Files** seçeneğini seçin
3. `Course_Platform_API.postman_collection.json` dosyasını seçin
4. **Import** butonuna tıklayın

### 3. Collection'ı Kontrol Edin

- Sol panelde "Course Platform API" collection'ını görmelisiniz
- Collection altında 5 ana klasör bulunur:
  - Teachers
  - Students
  - Courses
  - Enrollments
  - Reviews
  - Test Scenarios

## 🔧 Environment Variables

Collection'da kullanılan değişkenler:

| Değişken     | Açıklama       | Örnek Değer                    |
| ------------ | -------------- | ------------------------------ |
| `base_url`   | API base URL'i | `http://localhost:3000/api/v1` |
| `teacher_id` | Öğretmen ID'si | `64a1b2c3d4e5f6789abcdef0`     |
| `student_id` | Öğrenci ID'si  | `64a1b2c3d4e5f6789abcdef1`     |
| `course_id`  | Kurs ID'si     | `64a1b2c3d4e5f6789abcdef2`     |

### Değişkenleri Güncelleme

1. Collection'a sağ tıklayın
2. **Edit** seçeneğini seçin
3. **Variables** sekmesine gidin
4. Değişkenleri güncelleyin

## 🚀 API'yi Test Etme

### 1. Sunucuyu Başlatın

```bash
cd course_platform_api
rails server
```

### 2. İlk Test - Öğretmen Oluşturma

1. **Teachers > Create Teacher** request'ini açın
2. **Send** butonuna tıklayın
3. Response'da dönen `id` değerini kopyalayın
4. Collection variables'da `teacher_id` değerini güncelleyin

### 3. Öğrenci Oluşturma

1. **Students > Create Student** request'ini açın
2. **Send** butonuna tıklayın
3. Response'da dönen `id` değerini kopyalayın
4. Collection variables'da `student_id` değerini güncelleyin

### 4. Kurs Oluşturma

1. **Courses > Create Course** request'ini açın
2. **Send** butonuna tıklayın
3. Response'da dönen `id` değerini kopyalayın
4. Collection variables'da `course_id` değerini güncelleyin

### 5. Tam İş Akışı Testi

**Test Scenarios > Complete Workflow Test** klasörünü kullanarak tüm iş akışını test edebilirsiniz:

1. **1. Create Teacher** - Öğretmen oluştur
2. **2. Create Student** - Öğrenci oluştur
3. **3. Create Course** - Kurs oluştur
4. **4. Enroll Student** - Öğrenciyi kursa kaydet
5. **5. Add Review** - Kursa yorum ekle

## 📊 Test Sonuçları

Her request için otomatik testler çalışır:

- ✅ **Status Code Check**: Response status 200 veya 201 olmalı
- ✅ **Response Time Check**: Response süresi 5 saniyeden az olmalı
- ✅ **Content-Type Check**: Response JSON formatında olmalı

## 🔍 Debug İpuçları

### 1. Hata Durumları

**404 Not Found:**

- URL'leri kontrol edin
- ID'lerin doğru olduğundan emin olun

**422 Unprocessable Entity:**

- Request body formatını kontrol edin
- Validation kurallarını gözden geçirin

**Connection Refused:**

- Rails server'ın çalıştığından emin olun
- MongoDB'nin çalıştığından emin olun

### 2. Request Body Örnekleri

#### Öğretmen Oluşturma

```json
{
  "teacher": {
    "name": "Dr. Ahmet Yılmaz",
    "email": "ahmet.yilmaz@example.com"
  }
}
```

#### Öğrenci Oluşturma

```json
{
  "student": {
    "name": "Ayşe Demir",
    "email": "ayse.demir@example.com"
  }
}
```

#### Kurs Oluşturma

```json
{
  "course": {
    "title": "Ruby on Rails Temelleri",
    "description": "Ruby on Rails ile web geliştirme öğrenin",
    "teacher_id": "{{teacher_id}}"
  }
}
```

#### Kayıt Olma

```json
{
  "enrollment": {
    "student_id": "{{student_id}}"
  }
}
```

#### Yorum Ekleme

```json
{
  "review": {
    "content": "Harika bir kurs, çok şey öğrendim!",
    "rating": 5,
    "student_id": "{{student_id}}"
  }
}
```

## 📋 Test Checklist

- [ ] Rails server çalışıyor
- [ ] MongoDB çalışıyor
- [ ] Collection import edildi
- [ ] Environment variables ayarlandı
- [ ] Öğretmen oluşturuldu
- [ ] Öğrenci oluşturuldu
- [ ] Kurs oluşturuldu
- [ ] Kayıt işlemi yapıldı
- [ ] Yorum eklendi
- [ ] Tüm GET request'ler çalışıyor

## 🎯 Collection Özellikleri

### Otomatik Testler

Her request'te otomatik olarak çalışan testler:

- Status code kontrolü
- Response time kontrolü
- Content-Type kontrolü

### Environment Variables

- Dinamik ID'ler için değişkenler
- Base URL yapılandırması
- Kolay test senaryoları

### Organize Yapı

- Mantıklı klasör yapısı
- Açıklayıcı request isimleri
- Detaylı dokümantasyon

## 🔗 Faydalı Linkler

- [Postman Documentation](https://learning.postman.com/)
- [Rails API Guide](https://guides.rubyonrails.org/api_app.html)
- [Mongoid Documentation](https://docs.mongodb.com/mongoid/current/)

## 📞 Destek

Collection ile ilgili sorularınız için:

- GitHub Issues açabilirsiniz
- API dokümantasyonunu kontrol edebilirsiniz
- Test senaryolarını kullanabilirsiniz
