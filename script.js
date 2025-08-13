
var models = [
    {
        name: "Anadolu Üniversitesi",
        image: "img/anadolu.png",
        link: "https://www.anadolu.edu.tr/"
    },
    {
        name: "Atatürk Üniversitesi",
        image: "img/atatürk.png",
        link: "https://www.atauni.edu.tr/"
    },
    {
        name: "Boğaziçi Üniversitesi",
        image: "img/bogazici.png",
        link: "https://bogazici.edu.tr/"
    },
    {
        name: "Ege Üniversitesi",
        image: "img/ege.png",
        link: "https://ege.edu.tr/"
    },
    {
        name: "Fırat Üniversitesi",
        image: "img/firat.png",
        link: "https://www.firat.edu.tr/tr"
    },
    {
        name: "Gazi Üniversitesi",
        image: "img/gazi.png",
        link: "https://gazi.edu.tr/"
    },
    {
        name: "İTÜ",
        image: "img/itü.png",
        link: "https://www.itu.edu.tr/"
    },
    {
        name: "Marmara Üniversitesi",
        image: "img/marmara.png",
        link: "https://www.marmara.edu.tr/"
    },
    {
        name: "ODTÜ",
        image: "img/odtü.png",
        link: "https://www.metu.edu.tr/tr"
    },
    {
        name: "Yıldız Teknik Üniversitesi",
        image: "img/ytü.png",
        link: "https://www.yildiz.edu.tr/"
    }
];

var index = 0;
var slideCount = models.length;

function showSlide(i) {
    index = (i + slideCount) % slideCount;
    document.querySelector(".card-title").textContent = models[index].name;
    document.querySelector(".card-img-top").src = models[index].image;
    document.querySelector(".card-link").href = models[index].link;
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelector(".fa-arrow-circle-left").addEventListener("click", function () {
        showSlide(index - 1);
    });

    document.querySelector(".fa-arrow-circle-right").addEventListener("click", function () {
        showSlide(index + 1);
    });

    // otomatik geçiş
    setInterval(function () {
        showSlide(index + 1);
    }, 3000);

    // ilk slayt
    showSlide(index);
});
