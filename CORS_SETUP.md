# CORS Ayarları

## ✅ Yapılan Değişiklikler

### Rails API - CORS Aktif Edildi

`config/initializers/cors.rb` dosyasında CORS aktif edildi:

```ruby
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins "*"  # Allow all origins for development

    resource "*",
      headers: :any,
      methods: [:get, :post, :put, :patch, :delete, :options, :head]
  end
end
```

## 🔧 Gerekli Adımlar

### 1. rack-cors Gem'ini Yükleyin

Eğer `rack-cors` gem'i yüklü değilse:

```bash
# Gemfile'a ekleyin (eğer yoksa)
gem 'rack-cors'

# Sonra yükleyin
bundle install
```

### 2. Rails Server'ı Yeniden Başlatın

CORS ayarları değiştiği için Rails server'ı yeniden başlatmanız gerekiyor:

```bash
# Server'ı durdurun (Ctrl+C)
# Sonra tekrar başlatın
rails server
```

## ✅ Test

CORS ayarlarından sonra:

1. Frontend `http://localhost:8000` adresinde çalışmalı
2. Rails API `http://localhost:3000` adresinde çalışmalı
3. Frontend'den API'ye istekler başarılı olmalı
4. Teachers yüklenmeli

## 🧪 Testleri Tekrar Çalıştırın

```bash
npm run cypress:run
```


