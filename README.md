# Galata Yılbaşı Pazarı

Galata Yılbaşı Pazarı, yılbaşı temalı ürünlerin listelenebildiği, kategori bazlı filtrelenebildiği, ürün detaylarının görüntülenebildiği ve kullanıcıların ürünleri sepete ekleyerek sepet/ödeme akışını deneyimleyebildiği statik bir e-ticaret web sitesi projesidir.

Proje; HTML, CSS ve Vanilla JavaScript kullanılarak geliştirilmiştir. 

---

## İçindekiler

- [Proje Hakkında](#proje-hakkında)
- [Projenin Amacı](#projenin-amacı)
- [Kullanılan Teknolojiler](#kullanılan-teknolojiler)
- [Öne Çıkan Özellikler](#öne-çıkan-özellikler)
- [Sayfalar](#sayfalar)
- [Dosya Yapısı](#dosya-yapısı)
- [Dosyaların Görevleri](#dosyaların-görevleri)
- [CSS Dosyaları](#css-dosyaları)
- [JavaScript Yapısı](#javascript-yapısı)
- [Sepet ve LocalStorage Mantığı](#sepet-ve-localstorage-mantığı)
- [Kategori ve Ürün Detay Mantığı](#kategori-ve-ürün-detay-mantığı)
- [Proje Nasıl Çalıştırılır?](#proje-nasıl-çalıştırılır)
- [Önemli Notlar](#önemli-notlar)
- [Geliştirilebilir Özellikler](#geliştirilebilir-özellikler)
- [Genel Değerlendirme](#genel-değerlendirme)

---

## Proje Hakkında

Bu proje, yılbaşı dönemine özel ürünlerin sergilendiği modern ve kullanıcı dostu bir e-ticaret sitesi olarak tasarlanmıştır. Kullanıcılar ana sayfadan ürün kategorilerine ulaşabilir, ürünleri kategoriye göre inceleyebilir, ürün detay sayfasında ürün bilgilerini görüntüleyebilir ve ürünleri sepete ekleyebilir. Proje, gerçek bir e-ticaret sitesindeki temel kullanıcı akışlarını simüle eder:

- Ürün kategorilerini görüntüleme
- Ürün listeleme
- Ürün detayına gitme
- Sepete ürün ekleme
- Sepet panelini açma/kapatma
- Sepet sayfasında ürünleri yönetme
- Ödeme sayfasında sipariş özetini görüntüleme

Backend kullanılmadığı için sepet verileri tarayıcının `localStorage` alanında tutulmaktadır.

---

## Projenin Amacı

Bu projenin temel amacı, HTML, CSS ve JavaScript kullanılarak gerçek bir e-ticaret sitesine benzeyen çok sayfalı bir web sitesi geliştirmektir. Proje kapsamında özellikle şu konular uygulanmıştır:

- Çok sayfalı web sitesi yapısı
- Dinamik ürün listeleme
- URL parametresi ile kategori filtreleme
- URL parametresi ile ürün detayını bulma
- JavaScript ile DOM manipülasyonu
- Sepet sistemi oluşturma
- `localStorage` kullanarak veriyi sayfalar arasında koruma
- CSS değişkenleri ile tema yönetimi
- Kullanıcı etkileşimleri ve buton olayları

---

## Kullanılan Teknolojiler

| Teknoloji | Açıklama |
| --------- | -------- |
| HTML5 | Sayfa iskeletlerinin oluşturulması |
| CSS3 | Tasarım, layout, renkler, grid/flex yapıları |
| JavaScript | Dinamik ürün listeleme, sepet, detay sayfası ve ödeme akışı |
| LocalStorage | Sepet verilerinin tarayıcıda saklanması |
| Font Awesome | İkon kullanımı |
| Google Fonts | Yazı tipi kullanımı |

---

## Öne Çıkan Özellikler

### Dinamik Ürün Listeleme

Ürünler doğrudan HTML içine tek tek yazılmamıştır. Bunun yerine `data.js` dosyasında ürün bilgileri tutulmuş, `shop.js` dosyası ile ürün kartları dinamik olarak oluşturulmuştur. Bu sayede yeni bir ürün eklemek için sadece `data.js` dosyasına yeni bir ürün objesi eklemek yeterlidir.

### Kategoriye Göre Filtreleme

Ürünler kategoriye göre listelenebilir. Örnek URL yapısı:

```text
products.html?category=christmas-decorations
```

Bu yapı sayesinde kullanıcı farklı kategorilere tıkladığında ürünler ilgili kategoriye göre filtrelenir. Kullanılan kategoriler:

- Tüm Ürünler
- Yılbaşı Süsleri
- El Sanatları
- Giysi ve Aksesuar
- Oyuncaklar

### Ürün Detay Sayfası

Her ürün kartı, ilgili ürünün detay sayfasına yönlendirilir. Örnek URL yapısı:

```text
product-detail.html?id=2
```

Bu yapı sayesinde `product-detail.js` dosyası URL içindeki `id` değerini okur ve `products` dizisindeki ilgili ürünü bulur. Ürün detay sayfasında şu bilgiler gösterilir:

- Ürün görseli
- Ürün adı
- Stok kodu
- Ürün fiyatı
- Eski fiyat bilgisi varsa indirimli görünüm
- Ürün açıklaması
- Adet artırma/azaltma alanı
- Sepete ekleme butonu
- Ürün bilgi alanları
- Benzer ürünler

### Benzer Ürünler Alanı

Ürün detay sayfasında, görüntülenen ürünle aynı kategoriye ait diğer ürünler “Benzer Ürünler” bölümünde gösterilir. Bu yapı sayesinde kullanıcı tek bir ürünü incelerken aynı kategorideki farklı ürünlere de hızlıca ulaşabilir.

### Sepet Paneli

Sayfanın sağ tarafından açılan dinamik bir sepet paneli bulunmaktadır. Sepet panelinde:

- Sepete eklenen ürünler listelenir
- Ürün adedi artırılıp azaltılabilir
- Ürün sepetten kaldırılabilir
- Tahmini toplam fiyat görüntülenir
- Ödeme sayfasına geçilebilir
- Sepet sayfasına gidilebilir

### Sepet Sayfası

`cart.html` sayfasında kullanıcı sepetindeki ürünleri daha geniş bir alanda görüntüleyebilir. Bu sayfada:

- Sepet ürünleri listelenir
- Ürün adetleri değiştirilebilir
- Ürünler silinebilir
- Ara toplam ve toplam fiyat hesaplanır
- Promosyon kodu alanı açılıp kapatılabilir
- Not ekleme alanı açılıp kapatılabilir
- Ödeme sayfasına geçilebilir

### Ödeme Sayfası

`checkout.html` sayfası ödeme sürecini simüle eden bir sayfadır. Bu sayfada:

- Sipariş özeti görüntülenir
- Ürün görseli, adı, stok kodu ve miktarı listelenir
- Ara toplam ve toplam fiyat gösterilir
- Online ödeme kabul edilemediğine dair bilgilendirme mesajı yer alır

Bu sayfa gerçek ödeme işlemi yapmaz, yalnızca e-ticaret akışını görsel olarak tamamlar.

### Chat Widget

Projede tüm sayfalarda sağ alt köşede yer alan bir sohbet butonu bulunmaktadır. Kullanıcı butona tıkladığında sohbet kutusu açılır, kapatma butonu ile tekrar gizlenebilir.

### FAQ Sayfası

SSS sayfasında tab ve accordion yapısı kullanılmıştır. Kullanıcı:

- Farklı SSS kategorileri arasında geçiş yapabilir
- Sorulara tıklayarak cevapları açıp kapatabilir

### İletişim Sayfası

İletişim sayfasında kullanıcıların mesaj gönderebileceği bir form tasarlanmıştır. Form alanları:

- Ad
- Soyad
- Firma adı
- E-posta
- Telefon
- Mesaj

---

## Sayfalar

| Sayfa | Açıklama |
| ----- | -------- |
| `index.html` | Ana sayfa |
| `pages/products.html` | Ürün listeleme sayfası |
| `pages/product-detail.html` | Ürün detay sayfası |
| `pages/cart.html` | Sepet sayfası |
| `pages/checkout.html` | Ödeme sayfası |
| `pages/faq.html` | Sıkça sorulan sorular sayfası |
| `pages/contact.html` | İletişim sayfası |

---

## Dosya Yapısı

Projenin genel dosya yapısı aşağıdaki gibidir:

```text
christmas-market/
│
├── index.html
│
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   └── products/
│   │       ├── christmas-decorations/
│   │       ├── clothing-and-accessories/
│   │       ├── handcraft/
│   │       └── toys/
│   │
│   └── videos/
│       └── hero-video.mp4
│
├── css/
│   ├── variables.css
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── cart.js
│   ├── cart-page.js
│   ├── checkout.js
│   ├── data.js
│   ├── product-detail.js
│   └── shop.js
│
└── pages/
    ├── cart.html
    ├── checkout.html
    ├── contact.html
    ├── faq.html
    ├── product-detail.html
    └── products.html
```

---

## Dosyaların Görevleri

### `index.html`

Projenin ana sayfasıdır. Bu sayfada:

- Header / navbar
- Hero video alanı
- Ürün kategori kartları
- Satıcı çağrı alanı
- Pazar hakkında bilgi alanı
- Footer
- Chat widget
- Sepet paneli

yer almaktadır.

### `products.html`

Ürünlerin listelendiği sayfadır. Bu sayfada ürünler statik olarak HTML içine yazılmaz. `shop.js` dosyası, `data.js` içindeki ürünleri okuyarak ürün kartlarını dinamik şekilde oluşturur. Kategori filtreleme işlemi de bu sayfada yapılır. Örnek kullanım:

```text
products.html?category=toys
```

### `product-detail.html`

Ürün detay sayfasıdır. Bu sayfa URL’den gelen ürün `id` değerine göre ilgili ürünün bilgilerini gösterir. Örnek kullanım:

```text
product-detail.html?id=3
```

Bu sayfada:

- Ürün bilgisi
- Ürün görseli
- Fiyat
- Adet seçimi
- Sepete ekleme
- Ürün bilgi accordion alanı
- Benzer ürünler

bulunur.

### `cart.html`

Sepet sayfasıdır. Kullanıcının sepete eklediği ürünler bu sayfada detaylı şekilde görüntülenir. Kullanıcı ürün adetlerini artırabilir, azaltabilir veya ürünü sepetten kaldırabilir. Ayrıca promosyon kodu ve sipariş notu alanları açılıp kapatılabilir şekilde tasarlanmıştır.

### `checkout.html`

Ödeme sayfasıdır. Bu sayfa sepet verilerini okuyarak sipariş özetini gösterir. Gerçek ödeme sistemi bulunmamaktadır. Kullanıcıya online ödeme kabul edilemediğine dair bilgilendirme mesajı gösterilir.

### `faq.html`

Sıkça sorulan sorular sayfasıdır. Tab yapısı ve accordion yapısı kullanılmıştır. Kullanıcılar farklı soru kategorileri arasında geçiş yapabilir.

### `contact.html`

İletişim sayfasıdır. Kullanıcıların iletişim formu üzerinden bilgi girebileceği bir yapı oluşturulmuştur.

---

## CSS Dosyaları

### `variables.css`

Projedeki temel renk, yazı tipi, spacing ve z-index değerleri bu dosyada tutulur. Bu dosya sayesinde projenin tasarım dili tek merkezden yönetilir.

---

### `style.css`

Projedeki tüm sayfaların ana stil dosyasıdır. Bu dosyada:

- Navbar stilleri
- Hero section stilleri
- Kategori kartları
- Ürün kartları
- Sepet paneli
- Ürün detay sayfası
- Sepet sayfası
- Ödeme sayfası
- SSS sayfası
- İletişim sayfası
- Footer
- Chat widget

gibi tüm görsel alanların CSS kodları yer alır.

---

## JavaScript Yapısı

Projede JavaScript dosyaları görevlerine göre ayrılmıştır.

### `data.js`

Ürün ve kategori verilerinin tutulduğu dosyadır. Bu dosyada:

- Kategori bilgileri
- Ürün isimleri
- Ürün fiyatları
- Eski fiyat bilgileri
- Ürün görselleri
- Hover görselleri
- Ürün rozetleri
- Kategori slug bilgileri

yer alır. Örnek ürün yapısı:

```js
{
  id: 1,
  name: "Kırmızı Yılbaşı Süs Topları",
  category: "Yılbaşı Süsleri",
  categorySlug: "christmas-decorations",
  price: 135,
  oldPrice: 150,
  image: "../assets/images/products/christmas-decorations/product-christmas-baubles.avif",
  hoverImage: "../assets/images/products/christmas-decorations/product-christmas-baubles-hover.avif",
  badge: "İndirim",
  isDiscount: true,
  isBestSeller: false,
  inStock: true
}
```

### `shop.js`

Ürün listeleme sayfasını yönetir. Görevleri:

- URL’deki kategori bilgisini okumak
- Kategoriye göre ürünleri filtrelemek
- Ürün kartlarını dinamik olarak oluşturmak
- Ürün görseli ve başlığı üzerinden detay sayfasına yönlendirmek
- Ürün kartındaki “Sepete Ekle” butonunu dinlemek

### `product-detail.js`

Ürün detay sayfasını yönetir. Görevleri:

- URL’den ürün `id` değerini okumak
- İlgili ürünü `products` dizisinde bulmak
- Ürün detay bilgilerini HTML’e yazdırmak
- Adet artırma/azaltma işlemlerini yönetmek
- Ürünü seçilen adetle sepete eklemek
- Aynı kategoriden benzer ürünleri listelemek
- Önceki / ileri ürün bağlantılarını ayarlamak
- Ürün bilgi accordion yapısını çalıştırmak

### `cart.js`

Genel sepet sistemini yönetir. Bu dosya, sepet panelinin çalışmasından sorumludur. Görevleri:

- Sepet panelini açmak/kapatmak
- Ürünleri sepete eklemek
- Ürün adetlerini artırmak/azaltmak
- Ürünleri sepetten kaldırmak
- Sepet toplamını hesaplamak
- Navbar sepet sayısını güncellemek
- Sepet verilerini `localStorage` içine kaydetmek

### `cart-page.js`

Sepet sayfasını yönetir. Görevleri:

- `localStorage` içindeki sepet verisini okumak
- Sepet sayfasındaki ürünleri listelemek
- Ürün adetlerini değiştirmek
- Ürünleri silmek
- Ara toplam ve toplam fiyatı güncellemek
- Promosyon kodu alanını açıp kapatmak
- Sipariş notu alanını açıp kapatmak

### `checkout.js`

Ödeme sayfasındaki sipariş özetini yönetir. Görevleri:

- Sepet verisini `localStorage` üzerinden okumak
- Sipariş özetindeki ürünleri göstermek
- Ürün adetlerini göstermek
- Ara toplam ve toplam fiyatı hesaplamak
- Sepet boşsa bilgilendirme mesajı göstermek

### `app.js`

Genel site davranışlarını yönetir. Görevleri:

- Header scroll davranışı
- Hero video parallax etkisi
- Chat widget açma/kapatma
- FAQ tab sistemi
- FAQ accordion sistemi

---

## Sepet ve LocalStorage Mantığı

Projede backend kullanılmadığı için sepet verileri tarayıcının `localStorage` alanında saklanır. Kullanıcı bir ürünü sepete eklediğinde ürün bilgileri şu mantıkla kaydedilir:

```js
localStorage.setItem("cart", JSON.stringify(cart));
```

Sayfa yenilense bile sepet verisi kaybolmaz. Çünkü sayfa tekrar açıldığında sepet verisi şu şekilde okunur:

```js
JSON.parse(localStorage.getItem("cart")) || [];
```

Bu yapı sayesinde:

- Ürün listeleme sayfasında sepete eklenen ürünler
- Ürün detay sayfasında sepete eklenen ürünler
- Sepet sayfasında görüntülenen ürünler
- Ödeme sayfasında gösterilen sipariş özeti

aynı veriyi kullanır.

---

## Kategori ve Ürün Detay Mantığı

### Kategori Filtreleme

Kategori filtreleme URL parametresi ile yapılır. Örnek:

```text
products.html?category=handcraft
```

`shop.js` dosyası bu değeri okur:

```js
const urlParams = new URLSearchParams(window.location.search);
const selectedCategorySlug = urlParams.get("category");
```

Daha sonra ürünler kategori slug değerine göre filtrelenir.

### Ürün Detayını Bulma

Ürün detay sayfasında URL’den ürün id değeri alınır. Örnek:

```text
product-detail.html?id=2
```

`product-detail.js` dosyası bu id değerini okur:

```js
const selectedProductId = Number(urlParams.get("id"));
```

Sonra `products` dizisi içinde ilgili ürünü bulur:

```js
const selectedProduct = products.find((product) => {
  return product.id === selectedProductId;
});
```

Bu sayede her ürün için ayrı ayrı HTML sayfası yazmaya gerek kalmadan tek bir detay sayfası dinamik olarak kullanılabilir.

---

## Proje Nasıl Çalıştırılır?

Projeyi çalıştırmak için herhangi bir kurulum işlemi gerekmez. Çünkü proje statik HTML, CSS ve JavaScript dosyalarından oluşur.

### 1. Projeyi İndir

Projeyi bilgisayarınıza indirin veya GitHub üzerinden klonlayın:

```bash
git clone <repo-linki>
```

### 2. Proje Klasörüne Gir

```bash
cd christmas-market
```

### 3. Çalıştır

Projeyi çalıştırmak için `index.html` dosyasını tarayıcıda açabilirsiniz. Ancak daha sağlıklı bir geliştirme deneyimi için Visual Studio Code üzerinde **Live Server** eklentisi ile çalıştırılması önerilir.

### Live Server ile Çalıştırma

1. Projeyi VS Code ile aç.
2. `index.html` dosyasına sağ tıkla.
3. `Open with Live Server` seçeneğine tıkla.
4. Site tarayıcıda açılacaktır.

---

## Önemli Notlar

- Projede backend bulunmamaktadır.
- Ödeme işlemi gerçek değildir, yalnızca arayüz olarak tasarlanmıştır.
- Sepet verileri `localStorage` içinde tutulur.
- Ürün verileri `data.js` dosyasında statik olarak yer alır.
- Sayfalar arası veri aktarımı URL parametreleri ve `localStorage` ile sağlanır.

---

## Geliştirilebilir Özellikler

Proje ileride şu özelliklerle geliştirilebilir:

- Gerçek kullanıcı girişi sistemi
- Backend bağlantısı
- Veritabanı kullanımı
- Gerçek ödeme sistemi entegrasyonu
- Ürün arama özelliği
- Favorilere ekleme sistemi
- Kullanıcı yorumları
- Sipariş geçmişi
- Admin paneli
- Stok yönetimi
- Responsive tasarımın daha da geliştirilmesi
- Promosyon kodu doğrulama sistemi
- Kargo ücreti hesaplama sistemi

---

## Genel Değerlendirme

Galata Yılbaşı Pazarı projesi, temel frontend teknolojileri kullanılarak geliştirilmiş kapsamlı bir e-ticaret arayüzüdür.

Proje kapsamında HTML ile çok sayfalı yapı kurulmuş, CSS ile modern ve tutarlı bir tasarım oluşturulmuş, JavaScript ile ürün listeleme, ürün detay görüntüleme, sepet yönetimi, sepet sayfası ve ödeme özeti gibi dinamik işlemler gerçekleştirilmiştir.

Bu proje özellikle DOM manipülasyonu, URL parametreleri, `localStorage` kullanımı ve sayfalar arası veri akışı konularını öğrenmek ve uygulamak için güçlü bir örnek niteliğindedir.