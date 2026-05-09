let left = document.querySelectorAll(".rock").length;

// Перехід до потрібного блоку
function goTo(block) {
    document.querySelector(block).scrollIntoView({ behavior: "smooth" });
}

// Збір каменів у міні грі
function takeRock(rock) {
    rock.style.display = "none";
    left = left - 1;
    document.querySelector(".rock-count").textContent = left;

    if (left == 0) {
        document.querySelector(".game-message").textContent = "Марія: Дякую за допомогу! Тепер колонія має достатньо каменів для виробки заліза.";
    }
}
