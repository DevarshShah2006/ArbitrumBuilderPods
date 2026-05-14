const coins = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
    { id: 'arbitrum', name: 'Arbitrum', symbol: 'ARB' },
    { id: 'solana', name: 'Solana', symbol: 'SOL' }
];

async function fetchPrices() {
    const pricesGrid = document.getElementById('pricesGrid');
    pricesGrid.innerHTML = '<div class="loading">Loading prices...</div>';

    try {
        const ids = coins.map(c => c.id).join(',');
        const response = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
        );
        const data = await response.json();

        pricesGrid.innerHTML = '';
        
        coins.forEach(coin => {
            const coinData = data[coin.id];
            if (coinData) {
                const card = createPriceCard(coin, coinData);
                pricesGrid.appendChild(card);
            }
        });
    } catch (error) {
        pricesGrid.innerHTML = '<div class="loading">Error loading prices. Please try again.</div>';
    }
}

function createPriceCard(coin, data) {
    const card = document.createElement('div');
    card.className = 'price-card';
    
    const change = data.usd_24h_change || 0;
    const isPositive = change >= 0;
    const arrow = isPositive ? '↑' : '↓';
    
    card.innerHTML = `
        <div class="coin-name">${coin.symbol}</div>
        <div class="coin-price">$${data.usd.toLocaleString()}</div>
        <div class="price-change ${isPositive ? 'positive' : 'negative'}">
            <span>${arrow}</span>
            <span>${Math.abs(change).toFixed(2)}%</span>
        </div>
    `;
    
    return card;
}

document.getElementById('refreshBtn').addEventListener('click', fetchPrices);

fetchPrices();
