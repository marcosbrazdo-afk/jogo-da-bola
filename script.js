let coins = parseInt(localStorage.getItem('totalCoins')) || 0;
let historyList = JSON.parse(localStorage.getItem('coinHistory')) || [];

const scoreDisplay = document.getElementById('scoreDisplay');

function updateWalletDisplay() {
    if (scoreDisplay) {
        scoreDisplay.innerText = coins;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateWalletDisplay();
});

function grantAdReward() {
    const randomCoins = Math.floor(Math.random() * 100) + 1;
    coins += randomCoins;
    localStorage.setItem('totalCoins', coins);
    updateWalletDisplay();

    historyList.unshift({
        type: 'Anúncio',
        amount: `+${randomCoins}`,
        date: new Date().toLocaleString('pt-BR')
    });
    localStorage.setItem('coinHistory', JSON.stringify(historyList));

    renderHistory();
    alert(`Você ganhou +${randomCoins} moedas!`);
}

function showRewardedAd() {
    console.log("Simulando exibição de anúncio premiado...");
    grantAdReward();
}

function toggleHistory() {
    const modal = document.getElementById('historyModal');
    if (modal) {
        if (modal.style.display === 'none' || modal.style.display === '') {
            renderHistory();
            modal.style.display = 'block';
        } else {
            modal.style.display = 'none';
        }
    }
}

function renderHistory() {
    const container = document.getElementById('historyList');
    if (!container) return;
    
    container.innerHTML = historyList.map(item => `
        <div style="border-bottom: 1px solid #333; padding: 5px 0; display: flex; justify-content: space-between;">
            <span>${item.type} (${item.date})</span>
            <span style="color: #ADFF2F;">${item.amount}</span>
        </div>
    `).join('');
}

window.showRewardedAd = showRewardedAd;
window.toggleHistory = toggleHistory;
```