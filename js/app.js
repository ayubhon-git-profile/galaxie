// ================================
// Universe X - Main JavaScript
// ================================

// ------------------------------
// Космические факты
// ------------------------------

const facts = [
    "Свет от Солнца достигает Земли примерно за 8 минут 20 секунд.",
    "В наблюдаемой Вселенной может существовать более двух триллионов галактик.",
    "Юпитер настолько массивен, что в нём поместились бы более 1300 планет размером с Землю.",
    "Самая горячая планета Солнечной системы — Венера, а не Меркурий.",
    "Сириус — самая яркая звезда ночного неба.",
    "Полный оборот Солнца вокруг центра Млечного Пути занимает около 230 миллионов лет.",
    "На Нептуне скорость ветра может превышать 2000 км/ч.",
    "Чёрные дыры искривляют пространство и время вокруг себя.",
    "Если бы Солнце исчезло прямо сейчас, Земля продолжала бы двигаться по орбите ещё около 8 минут.",
    "Возраст Вселенной оценивается примерно в 13,8 миллиарда лет."
];

let factIndex = 0;

function changeFact() {
    const factText = document.getElementById("factText");

    if (!factText) return;

    factText.style.opacity = "0";

    setTimeout(() => {
        factIndex = (factIndex + 1) % facts.length;
        factText.textContent = facts[factIndex];
        factText.style.opacity = "1";
    }, 500);
}

setInterval(changeFact, 7000);

// ------------------------------
// Создание мерцающих звёзд
// ------------------------------

function createStars() {

    const starsLayer = document.getElementById("stars");

    if (!starsLayer) return;

    for (let i = 0; i < 120; i++) {

        const star = document.createElement("div");

        star.className = "tiny-star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        const size = Math.random() * 3 + 1;
        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.animationDelay = (Math.random() * 5) + "s";
        star.style.animationDuration = (2 + Math.random() * 4) + "s";

        starsLayer.appendChild(star);
    }
}

createStars();

// ------------------------------
// Падающие метеоры
// ------------------------------

function createMeteor() {

    const meteor = document.createElement("div");
    meteor.className = "meteor";

    meteor.style.left = Math.random() * window.innerWidth + "px";
    meteor.style.top = "-50px";

    document.body.appendChild(meteor);

    setTimeout(() => {
        meteor.remove();
    }, 3000);
}

setInterval(createMeteor, 4000);

// ------------------------------
// Анимация появления элементов
// ------------------------------

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show-element");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".card, .planet-card, .star-card, .galaxy-card, .hole-card, .timeline-content, .constellation-card, .fact-card, .fact-box"
).forEach(element => {

    element.classList.add("hidden-element");
    observer.observe(element);

});

// ------------------------------
// Небольшой эффект движения Hero
// ------------------------------

document.addEventListener("mousemove", (e) => {

    const hero = document.querySelector(".hero-content");

    if (!hero) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    hero.style.transform =
        `translate(${x}px, ${y}px)`;
});

// ------------------------------
// Приветственное сообщение
// ------------------------------

window.addEventListener("load", () => {

    console.log("🚀 Universe X успешно загружен!");
});