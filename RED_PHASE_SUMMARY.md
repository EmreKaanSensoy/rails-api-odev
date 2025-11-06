# Red Phase - %100 Başarısız Testler

## ✅ Durum

Tüm testler **frontend varmış gibi** yazıldı ancak frontend olmadığı için **%100 başarısız** olacak.

## 🥒 Cucumber Testleri

### Test Senaryosu
- **Feature:** `features/create_course.feature`
- **Step Definitions:** `features/step_definitions/course_steps.js`

### Başarısızlık Nedenleri

1. **Given: I am on the courses page**
   - Frontend `http://localhost:8000/index.html` adresinde bekleniyor
   - Frontend sunulmadığı için `axios.get()` başarısız olur
   - **Hata:** `ECONNREFUSED` veya `HTTP 404/500`

2. **When: I click the "Create Course" button**
   - Sayfa yüklenmediği için button bulunamaz
   - **Hata:** `Button "Create Course" not found`

3. **When: I fill in the course form**
   - Form elementleri bulunamaz
   - **Hata:** `Course title input not found`

4. **When: I submit the course form**
   - Form bulunamaz
   - **Hata:** `Course form not found`

5. **Then: I should see a success message**
   - Success message elementi bulunamaz
   - **Hata:** `Success message element not found`

6. **Then: the course should appear in the courses list**
   - Courses list veya course bulunamaz
   - **Hata:** `Course "..." not found in list`

### Çalıştırma
```bash
npm run cucumber
```

**Beklenen Çıktı:**
```
4 scenarios (4 failed)
30 steps (8 failed, 22 skipped)
```

## 🌲 Cypress Testleri

### Test Senaryosu
- **Test Dosyası:** `cypress/e2e/create_course.cy.js`
- **5 test case**

### Başarısızlık Nedenleri

1. **beforeEach hook**
   - `cy.visit('http://localhost:8000/index.html')` - Frontend yok
   - **Hata:** `ECONNREFUSED 127.0.0.1:8000`

2. **Tüm test case'ler**
   - `cy.get('#courses-page')` - Sayfa yüklenmediği için element bulunamaz
   - **Hata:** `Timed out retrying: Expected to find element: #courses-page`

### Çalıştırma
```bash
npm run cypress:run
```

**Beklenen Çıktı:**
```
Tests: 5
Passing: 0
Failing: 5
```

## 📊 Özet

| Test Framework | Senaryo Sayısı | Başarısız | Başarı Oranı |
|---------------|----------------|-----------|--------------|
| Cucumber      | 4              | 4         | 0% (100% fail) |
| Cypress       | 5              | 5         | 0% (100% fail) |
| **TOPLAM**    | **9**          | **9**     | **0%** ✅ |

## 🎯 Sonraki Adımlar (Green Phase)

1. **Frontend'i Sun:**
   ```bash
   cd frontend
   python -m http.server 8000
   ```

2. **Testleri Tekrar Çalıştır:**
   - Testler geçmeli (Green phase)

3. **Refactor:**
   - Kodu iyileştir
   - Testler hala geçmeli

## 📝 Notlar

- Testler frontend **varmış gibi** yazıldı
- Frontend **olmadığı** için %100 başarısız
- Bu, TDD yaklaşımının **Red** aşamasıdır
- Red → Green → Refactor döngüsü

