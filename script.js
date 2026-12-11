const products = [
    {
        name: "Pink Dream",
        description: "Нежный браслет в розовых оттенках",
        price: 1200,
        image: "images/pink-dream.jpg"
    },
    {
        name: "Pearl Love",
        description: "Элегантный браслет с жемчужными деталями",
        price: 1500,
        image: "images/pearl-love.jpg"
    },
    {
        name: "Golden Hour",
        description: "Браслет с золотистыми деталями",
        price: 1800,
        image: "images/golden-hour.jpg"
    },
    {
        name: "Cherry Love",
        description: "Браслет с вишнёвыми бусинами",
        price: 1350,
        image: "images/cherry-love.jpg"
    }
];

const telegramUsername = "YOUR_USERNAME";

const catalog = document.getElementById("products");

products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";

    const message = encodeURIComponent(
        `Здравствуйте! Хочу заказать ${product.name}.`
    );

    card.innerHTML = `
        <img
            class="product-image"
            src="${product.image}"
            alt="${product.name}"
        >

        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="price">
            ${product.price.toLocaleString("ru-RU")} ₽
        </div>

        <a
            class="buy-button"
            href="https://t.me/${telegramUsername}?text=${message}"
            target="_blank"
            rel="noopener noreferrer"
        >
            Купить в Telegram
        </a>
    `;

    const photo = card.querySelector("img");

    photo.addEventListener("error", () => {
        photo.replaceWith(
            Object.assign(document.createElement("div"), {
                className: "product-image image-placeholder",
                textContent: "♡"
            })
        );
    });

    catalog.appendChild(card);
});