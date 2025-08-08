// Elementos do DOM
const bitcoinPriceEl = document.getElementById('bitcoin-price');
const bitcoinChangeEl = document.getElementById('bitcoin-change');
const ethereumPriceEl = document.getElementById('ethereum-price');
const ethereumChangeEl = document.getElementById('ethereum-change');
const lastUpdatedEl = document.getElementById('last-updated');

// URL da API CoinGecko para buscar preços e variação 24h
const API_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&ids=bitcoin,ethereum&price_change_percentage=24h';
const UPDATE_INTERVAL = 10000; // 15 segundos

// Função para formatar números como moeda brasileira (BRL)
const formatCurrency = (value) => {
    if (typeof value !== 'number') return 'N/A';
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Função para criar o display de variação percentual
const createChangeDisplay = (change) => {
    if (typeof change !== 'number') return '<span>--</span>';

    const isPositive = change >= 0;
    const colorClass = isPositive ? 'text-green-400' : 'text-red-500';
    const icon = isPositive
        ? `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 inline-block" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clip-rule="evenodd" /></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 inline-block" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>`;

    const formattedChange = `${isPositive ? '+' : ''}${change.toFixed(2)}%`;

    return `<div class="flex justify-end items-center space-x-1 ${colorClass}">${icon}<span>${formattedChange}</span></div>`;
};

// Função principal para buscar e exibir os dados
async function fetchPrices() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Erro na API: ${response.statusText}`);

        const data = await response.json();

        // Encontra os dados de cada moeda no array retornado
        const bitcoinData = data.find(coin => coin.id === 'bitcoin');
        const ethereumData = data.find(coin => coin.id === 'ethereum');

        // Atualiza o HTML com os novos dados
        if (bitcoinData) {
            bitcoinPriceEl.textContent = formatCurrency(bitcoinData.current_price);
            bitcoinChangeEl.innerHTML = createChangeDisplay(bitcoinData.price_change_percentage_24h);
        }
        if (ethereumData) {
            ethereumPriceEl.textContent = formatCurrency(ethereumData.current_price);
            ethereumChangeEl.innerHTML = createChangeDisplay(ethereumData.price_change_percentage_24h);
        }

        // Atualiza o horário da última verificação
        const now = new Date();
        lastUpdatedEl.textContent = `Última atualização: ${now.toLocaleTimeString('pt-BR')}`;

    } catch (error) {
        console.error("Falha ao buscar os preços:", error);
        lastUpdatedEl.textContent = "Erro ao carregar dados. Tentando novamente...";
        bitcoinPriceEl.textContent = 'Erro';
        ethereumPriceEl.textContent = 'Erro';
    }
}

// Executa a função ao carregar a página e a cada 15 segundos
fetchPrices();
setInterval(fetchPrices, UPDATE_INTERVAL);