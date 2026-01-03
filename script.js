const input = document.getElementById("cardNumber");
const brandImage = document.getElementById("cardBrand");
const message = document.getElementById("message");

input.addEventListener("input", () => {
    const value = input.value.replace(/\D/g, "");
    input.value = value.replace(/(.{4})/g, "$1 ").trim();

    const brand = detectBrand(value);
    updateUI(brand);
});

function detectBrand(number) {
    return CARD_BRANDS.find(brand => 
        brand.regex.test(number)
    );
}

function updateUI(card) {
    if (!card) {
        brandImage.src = "assets/brands/default.png";
        message.textContent = "";
        return;
    }
    brandImage.style.opacity = card ? 1 : 0.3;
    brandImage.src = card.image;
    message.textContent = card.message;
}