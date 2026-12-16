
let coins = 0;

const clickButton = document.getElementById("clickButton");
const mainImage = document.getElementById("mainImage");
const coinCount = document.getElementById("coinCount");
const shopButton = document.getElementById("shopButton");

// 클릭 이벤트

clickButton.addEventListener("click", function () {

    // 랜덤 코인 지급
    const reward = Math.floor(Math.random() * 10) + 1;

    coins += reward;
    coinCount.textContent = `🪙 ${coins} 코인`;

    // 이미지 흔들림
    mainImage.classList.remove("shake");
    void mainImage.offsetWidth;
    mainImage.classList.add("shake");

    // 빨간색 빛 효과
    mainImage.classList.add("main-hit");

    setTimeout(() => {
        mainImage.classList.remove("main-hit");
    }, 350);

    // 칼날 효과 생성
    const slash = document.createElement("div");
    slash.className = "slash-effect";

    // 이미지 위치에 칼날 표시
    const rect = mainImage.getBoundingClientRect();

    slash.style.left =
        (rect.left + rect.width / 2 - 80) + "px";

    slash.style.top =
        (rect.top + rect.height / 2) + "px";

    document.body.appendChild(slash);

    setTimeout(() => {
        slash.remove();
    }, 350);

    // 코인 팝업
    const popup = document.createElement("div");

    popup.textContent = `+${reward} 코인`;
    popup.className = "coin-popup";

    popup.style.left = Math.random() * 80 + 10 + "%";
    popup.style.top = Math.random() * 70 + 15 + "%";

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.remove();
    }, 1000);

});

// 상점 버튼
shopButton.addEventListener("click", () => {
    alert("🛒 상점 준비 중입니다!");
});
