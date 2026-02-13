# 🍕 LezzetSepeti - Modern Yemek Sipariş Platformu

<div align="center">

![LezzetSepeti Logo](https://img.shields.io/badge/LezzetSepeti-Premium-orange?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Ultra-modern, profesyonel yemek sipariş platformu**

[Demo] · [Özellikler](#-özellikler) · [Kurulum](#-kurulum) · [Ekran Görüntüleri](#-ekran-görüntüleri)

</div>

---

## 📖 Proje Hakkında

LezzetSepeti, modern web teknolojileri kullanılarak sıfırdan geliştirilen tam fonksiyonel bir yemek sipariş platformudur. **Glassmorphism**, **gradient tasarımlar** ve **ileri seviye CSS animasyonları** ile 2024'ün en güncel tasarım trendlerini kullanır.

### ✨ Neden LezzetSepeti?

- 🎨 **Premium Tasarım**: Glassmorphism, gradient text, 3D card effects
- ⚡ **Performans**: GPU-accelerated animations, optimized CSS
- 📱 **Responsive**: Mobil, tablet ve masaüstü uyumlu
- 🎭 **Micro-interactions**: Her detayda özenli animasyonlar
- 💎 **Modern CSS**: Advanced techniques (backdrop-filter, mask-composite)
- 🚀 **SEO Ready**: Semantic HTML5, meta tags

---

## 🎯 Özellikler

### 🎨 Tasarım Özellikleri

#### Glassmorphism (Cam Efekti)
```css
background: rgba(255, 255, 255, 0.95);
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
```
- Header navigation
- Search boxes
- Modal overlays

#### Gradient Text & Backgrounds
```css
background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```
- Logo text
- Category icons
- Hero sections

#### Advanced Animations
- 💫 Shine button effect (sweep animation)
- 🔄 Icon rotation on hover
- 🎈 3D card lifts
- 🌊 Ripple effects
- 📜 Scroll reveal animations

### 🛠️ Teknik Özellikler

- **Vanilla JavaScript**: Framework'siz, saf JavaScript (657 satır)
- **Modern CSS**: CSS Grid, Flexbox, Custom Properties
- **Design System**: Tutarlı spacing, typography, color scales
- **Accessibility**: Semantic HTML, ARIA, keyboard navigation
- **Performance**: Lazy loading, GPU acceleration

### 📄 Sayfalar

| Sayfa | Açıklama | Özellikler |
|-------|----------|-----------|
| `index.html` | Ana sayfa | Hero, kategoriler, restoranlar, nasıl çalışır |
| `restaurants.html` | Restoran listesi | Filtreleme, arama, sıralama |
| `restaurant-detail.html` | Restoran detay | Menü, kategoriler, sepete ekleme |
| `cart.html` | Sepet | Miktar kontrolü, toplam hesaplama |
| `login.html` | Giriş | Form validation, loading states |
| `register.html` | Kayıt | Çoklu alan validation |
| `orders.html` | Siparişler | Sipariş geçmişi, durum filtreleme |

### 🎮 JavaScript Özellikleri

```javascript
// Sepet Yönetimi
- Ürün ekleme/çıkarma
- Miktar güncelleme
- Otomatik toplam hesaplama
- Toast bildirimleri

// Form Validasyonu
- Email format kontrolü
- Şifre güçlü kontrolü
- Gerçek zamanlı feedback

// Filtreler & Arama
- Restoran filtreleme
- Kategori filtreleme
- Debounced search

// Animasyonlar
- Scroll reveal
- Ripple effects
- Smooth transitions
```

---

## 🚀 Kurulum

### Gereksinimler

- Modern web tarayıcı (Chrome, Firefox, Safari, Edge)
- Local server (opsiyonel, Live Server extension)

### Hızlı Başlangıç

1. **Repository'yi klonlayın**
```bash
git clone https://github.com/KULLANICI-ADINIZ/lezzetsepeti.git
cd lezzetsepeti
```

2. **Dosyaları açın**
```bash
# Doğrudan tarayıcıda açın
index.html

# Veya Live Server kullanın (VS Code)
# Live Server extension yükleyin
# index.html'e sağ tıklayıp "Open with Live Server" seçin
```

3. **Keyfini çıkarın!** 🎉

---

## 📁 Proje Yapısı

```
lezzetsepeti/
│
├── index.html              # Ana sayfa
├── restaurants.html        # Restoran listesi
├── restaurant-detail.html  # Restoran detay
├── cart.html              # Sepet
├── login.html             # Giriş
├── register.html          # Kayıt
├── orders.html            # Siparişler
│
├── style.css              # Ana stil dosyası (1900+ satır)
├── main.js                # JavaScript functionality (657 satır)
│
└── README.md              # Bu dosya
```

---

## 🎨 Renk Paleti

```css
/* Primary Orange Gradient */
--primary-500: #f97316
--primary-600: #ea580c
--gradient-primary: linear-gradient(135deg, #f97316 0%, #ea580c 100%)

/* Grays */
--gray-50: #f9fafb
--gray-900: #111827

/* Status Colors */
--success: #10b981
--warning: #f59e0b
--danger: #ef4444
--info: #3b82f6
```

---

## 💻 Teknolojiler

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Advanced features (Grid, Flexbox, Custom Properties, Gradients, Backdrop Filter)
- **JavaScript ES6+**: Vanilla JS, no frameworks

### CSS Teknikleri
- ✅ Glassmorphism
- ✅ Gradient text & backgrounds
- ✅ Multi-layer shadows
- ✅ CSS animations & transitions
- ✅ Transform compositions
- ✅ Backdrop filters
- ✅ Mask composite (gradient borders)
- ✅ CSS custom properties (variables)

### JavaScript Özellikleri
- ✅ ES6+ syntax
- ✅ DOM manipulation
- ✅ Event handling
- ✅ Form validation
- ✅ Local storage (ready)
- ✅ Intersection Observer API
- ✅ Dynamic content creation

---

## 📸 Ekran Görüntüleri

### Ana Sayfa - Hero Section
![Hero Section](screenshot-hero.png)
*Gradient background, glassmorphism search box, modern typography*

### Kategori Kartları
![Categories](screenshot-categories.png)
*Hover'da dönen ikonlar, gradient effects, 3D lifts*

### Restoran Kartları
![Restaurants](screenshot-restaurants.png)
*Gradient borders, image zoom + rotation, layered shadows*

---

## 🎓 Ne Öğrendim?

Bu projeyi geliştirirken:

### CSS
- ✅ Advanced CSS selectors ve pseudo-elements
- ✅ CSS Grid ve Flexbox mastery
- ✅ Custom properties ile design system oluşturma
- ✅ Glassmorphism implementation
- ✅ Gradient techniques (text, backgrounds, borders)
- ✅ Transform ve animation compositions
- ✅ Mask-composite ile border gradients
- ✅ Backdrop-filter kullanımı

### JavaScript
- ✅ DOM manipulation best practices
- ✅ Event delegation
- ✅ Form validation patterns
- ✅ Animation state management
- ✅ Intersection Observer API
- ✅ Debouncing techniques
- ✅ Dynamic element creation

### Design
- ✅ Modern UI/UX principles
- ✅ Micro-interactions
- ✅ Visual hierarchy
- ✅ Color theory ve psychology
- ✅ Typography scales
- ✅ Spacing systems
- ✅ Responsive design patterns

---

## 🔮 Gelecek Güncellemeler

- [ ] Backend entegrasyonu (Node.js/Express)
- [ ] Database (MongoDB/PostgreSQL)
- [ ] Gerçek ödeme sistemi entegrasyonu
- [ ] Kullanıcı kimlik doğrulama (JWT)
- [ ] Google Maps API entegrasyonu
- [ ] Gerçek zamanlı sipariş takibi
- [ ] Push notifications
- [ ] Email bildirimleri
- [ ] Admin panel
- [ ] Restoran yönetim paneli

---

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyorum! Lütfen şu adımları takip edin:

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

---

## 📝 Lisans

Bu proje [MIT License](LICENSE) altında lisanslanmıştır.

---

## 👤 Geliştirici

**[Adınız]**

- GitHub: [@kullanici-adiniz](https://github.com/kullanici-adiniz)
- LinkedIn: [linkedin.com/in/profiliniz](https://linkedin.com/in/profiliniz)
- Email: email@example.com

---

## 🙏 Teşekkürler

- Font Awesome ikonları için
- Google Fonts için
- Tüm açık kaynak topluluğuna

---

## 📊 Proje İstatistikleri

```
📄 HTML Dosyaları: 7
🎨 CSS Satırları: 1900+
⚡ JavaScript Satırları: 657
🎯 Özellikler: 30+
🎨 Animasyonlar: 15+
⏱️ Geliştirme Süresi: [X] saat
```

---

<div align="center">

### ⭐ Beğendin mi? Yıldız ver!

**LezzetSepeti ile yapıldı ❤️**

[⬆ Yukarı Çık](#-lezzetsepeti---modern-yemek-sipariş-platformu)

</div>
