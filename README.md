LM Cripto Tracker
Um painel web simples, moderno e responsivo para monitorizar os preços em tempo real do Bitcoin (BTC) e do Ethereum (ETH) em Reais (BRL). A aplicação também exibe a variação percentual das últimas 24 horas, indicando valorização ou desvalorização.

!(https://i.imgur.com/7gT8gA5.png)

✨ Funcionalidades
Preços em Tempo Real: Os valores do Bitcoin e do Ethereum são atualizados automaticamente a cada 15 segundos.

Variação 24h: Exibe a percentagem de valorização (a verde) ou desvalorização (a vermelho) das últimas 24 horas.

Ícones Indicativos: Setas para cima e para baixo mostram visualmente a tendência do preço.

Design Responsivo: Interface otimizada para uma visualização perfeita em desktops, tablets e telemóveis.

Interface Moderna: Construído com Tailwind CSS para um visual limpo e agradável.

🛠️ Tecnologias Utilizadas
HTML5: Estrutura base da página.

Tailwind CSS: Framework CSS para estilização rápida e responsiva.

JavaScript (Vanilla): Para a lógica da aplicação, incluindo as chamadas à API e a manipulação do DOM.

API da CoinGecko: Fonte dos dados de preços e variação das criptomoedas.

🚀 Como Utilizar
Esta é uma aplicação front-end autónoma. Não requer instalação ou dependências complexas.

Faça o download do ficheiro index.html.

Abra o ficheiro index.html em qualquer navegador web moderno (como Chrome, Firefox, Safari ou Edge).

E pronto! A aplicação começará a buscar e a exibir os dados imediatamente.

📄 API
Este projeto utiliza a API pública e gratuita da CoinGecko para obter os dados das criptomoedas. O endpoint específico utilizado é:

https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&ids=bitcoin,ethereum&price_change_percentage=24h