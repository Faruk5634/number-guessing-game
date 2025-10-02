// 1. HTML elemanlarını seç
const input = document.getElementById("guess-input");
const button = document.getElementById("check-btn");
const message = document.getElementById("message");
const newGameBtn = document.getElementById("new-game-btn");

newGameBtn.addEventListener("click", function() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    message.textContent = "The new game has started! Let's Guess?";
    input.value = "";
});


// 2. Bilgisayarın tutacağı rastgele sayı
let secretNumber = Math.floor(Math.random() * 100) + 1;

// 3. Tahmin alıp sayı ile karşılaştıran fonksiyon
function checkGuess() {
    let guess = Number(input.value); // input'u sayıya çevir

    if (guess === secretNumber) {
        message.textContent = "🎉 Congratulations, you guessed right!";
    } else if (guess < secretNumber) {
        message.textContent = "⬆ Enter a larger number!";
    } else if (guess > secretNumber) {
        message.textContent = "⬇ Enter a smaller number!";
    }

    input.value = ""; // input'u temizle
}

// 4. Butona tıklandığında tahmini kontrol et
button.addEventListener("click", checkGuess);


