
# 🤖 Robot Monitor - Real Time Dashboard

Este projeto é um painel de monitoramento em tempo real para um robô industrial ou educacional. A interface exibe o status operacional, o estado individual de bits de controle (LEDs virtuais) e mantém um histórico automático de ativação de rampas através de detecção de borda de subida.
# 🚀 Funcionalidades
Monitoramento em Tempo Real: Conexão via SSE (Server-Sent Events) para recebimento de dados contínuos.

Painel de LEDs: Visualização intuitiva de 6 estados principais: Home, Sleep, Mover, Rampa 1, Rampa 2 e Rampa 3.

Histórico de Rampas: Sistema inteligente que registra o momento exato em que uma rampa é ativada, ignorando o estado contínuo para evitar duplicatas no log.

Feedback Visual: Animações de pulso para indicar que o sistema está online e cores dinâmicas para estados de erro ou sucesso.

Limpeza de Log: Função rápida para limpar o histórico de eventos diretamente na interface.
# 🛠️ Tecnologias Utilizadas
Frontend: HTML5, CSS3 (Modern Variables & Flexbox/Grid).

Lógica: JavaScript (Vanilla JS).

Comunicação: SSE (Server-Sent Events) na porta 3001.

Backend Sugerido: Node-RED ou Servidor Node.js enviando eventos para /events.
# 🧠 Lógica de Detecção (Rampas)
script utiliza uma variável de estado anterior (estadoAnteriorRampas) para comparar o bit atual com o anterior. O log de histórico só é disparado quando o bit muda de false para true (borda de subida), garantindo que cada ativação física gere apenas uma entrada no console visual.
