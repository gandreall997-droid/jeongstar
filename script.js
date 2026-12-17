
let coins = 0;

const clickButton = document.getElementById("clickButton");
const mainImage = document.getElementById("mainImage");
const coinCount = document.getElementById("coinCount");
const shopButton = document.getElementById("shopButton");
const shop = document.getElementById("shop-item")
// 클릭 이벤트


// 상점 요소
const shopModal = document.getElementById("shopModal");
const closeShop = document.getElementById("closeShop");
const shopCoinCount = document.getElementById("shopCoinCount");

const upgradePrices = {
    sword: [200, 500, 1000, 4000, 20000],
};

let owndeUpgrades = {
    sword: 1,
};

// 상점 열기
shopButton.addEventListener("click", function () {
    shopModal.style.display = "flex";
    updateShop();
});

// 상점 닫기
closeShop.addEventListener("click", function () {
    shopModal.style.display = "none";
});

// 구매 기능
document.querySelectorAll(".buy-btn").forEach(button => {

    button.addEventListener("click", function () {

        const item = button.dataset.upgrade
        const upgradeLevel = owndeUpgrades[item]
        const price = upgradePrices[item][upgradeLevel - 1]
        if (upgradeLevel === upgradePrices[item].length + 1) {
            alert("만렙입니다.");
        } else {

            const selected = owndeUpgrades[item];

            if (coins < price) {
                alert("코인이 부족합니다! 🪙");
                return;
            }

            coins -= price;

            owndeUpgrades[item] += 1;

            coinCount.textContent = coins;

            updateShop();
            alert("구매 성공! 🎉");
        };
    });
});

// 상점 업데이트
function updateShop() {

    coinCount.textContent = `🪙 ${coins} 코인`;
    shopCoinCount.textContent = coins

    document.querySelectorAll(".buy-btn").forEach(button => {


        const item = button.dataset.upgrade;
        const upgradeLevel = owndeUpgrades[item];

        button.textContent = `업그레이드(현재:${upgradeLevel}렙)`;
    });

    document.querySelectorAll(".upgrade-price").forEach(h3 => {

        const item = h3.dataset.upgrade;
        const upgradeLevel = owndeUpgrades[item];
        const price = upgradePrices[item][upgradeLevel - 1];
        if (upgradeLevel === upgradePrices[item].length + 1) {
            h3.textContent = `만렙입니다.`;
        } else {
            h3.textContent = `가격 : ${price}코인`;
        }
    });
};

function slice() {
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

    slash.style.rotate = Math.random()*360 + "deg";

    document.body.appendChild(slash);

    setTimeout(() => {
        slash.remove();
    }, 350);
        // 랜덤 코인 지급
    const reward = Math.floor(Math.random() * 10) + 1;

    coins += reward;
    coinCount.textContent = `🪙 ${coins} 코인`;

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

};

clickButton.addEventListener("click", function () {
    for (let i = 0; i < owndeUpgrades["sword"]; i++) {
        slice()
    }
}); 
