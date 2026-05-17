// app.js

// 1. kartımı html den bulup 'card' isimli bir değişkene atıyorum.
const card = document.querySelector('.card_container');
//2. tüm ekranı (body) seçiyoruz
const body = document.querySelector('body');

//3. farenin ekran üzerindeki hareketi
body.addEventListener('mousemove', (e) => {
    //Ekranın tam ortasını bulup, farenin konumuna göre açı hesaplıyorum
    let xAxis = (window.innerWidth / 2 - e.pageX) / 30;
    let yAxis = (window.innerHeight /2 - e.pageY) / 30;

    //hesapladığım bu açıları kartın css 'transform' özelliğine uyguluyorum.
    card.style.transform = 'rotateY(${xAxis}deg) rotateX(${yAxis}deg)';
});

// 4. fare ekranıdan dışarı çıkarsa (veya başka sekmeye geçilirse) kartı sıfırla
body.addEventListener('mouseleave' , () => {
    card.style.transition = 'all 0.5s ease';
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
});

// 5. fare tekrar ekrana girince gecikmeyi kaldır (hareket anında başlasın).
body.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
});