const statusDisplay = document.getElementById('robot-status');
    const lastUpdate = document.getElementById('last-update');
    const ledPanel = document.getElementById('led-panel');
    const logContent = document.getElementById('log-content');

    const labels = ["Home", "Sleep", "Mover", "Rampa 1", "Rampa 2", "Rampa 3"];
    let estadoAnteriorRampas = [false, false, false]; 
    let lastReceivedData = null;

    // Inicialização visual dos LEDs
    labels.forEach((label, index) => {
        const div = document.createElement('div');
        div.className = 'bit-led';
        div.id = `bit-${index}`;
        div.innerText = label;
        ledPanel.appendChild(div);
    });

    function updateUI(data) {
        statusDisplay.innerText = data.status_robo;
        lastUpdate.innerText = data.timestamp;

        if (data.raw_bits && Array.isArray(data.raw_bits)) {
            // --- LÓGICA DO HISTÓRICO DE RAMPAS ---
            // Índices: 3 (Rampa 1), 4 (Rampa 2), 5 (Rampa 3)
            const nomesRampas = ["Rampa 1", "Rampa 2", "Rampa 3"];
            
            [3, 4, 5].forEach((bitIndex, i) => {
                const estaAtivo = (data.raw_bits[bitIndex] === true || data.raw_bits[bitIndex] === 1);

                // Detecta borda de subida (estava desligado e agora ligou)
                if (estaAtivo && !estadoAnteriorRampas[i]) {
                    const agora = new Date().toLocaleTimeString();
                    
                    // Remove a mensagem inicial se existir
                    if(logContent.innerText.includes("Aguardando")) logContent.innerHTML = '';

                    const novaEntrada = document.createElement('div');
                    novaEntrada.style.marginBottom = "8px";
                    novaEntrada.style.borderBottom = "1px solid #334155";
                    novaEntrada.style.paddingBottom = "4px";
                    novaEntrada.innerHTML = `
                        <span style="color: #94a3b8;">[${agora}]</span> 
                        <span style="color: #22c55e; font-weight: bold;"> ↑ ATIVADA:</span> 
                        <span style="color: var(--text-main);">${nomesRampas[i]}</span>
                    `;
                    
                    logContent.prepend(novaEntrada);
                }
                estadoAnteriorRampas[i] = estaAtivo;
            });

            // --- ATUALIZAÇÃO DOS LEDS ---
            data.raw_bits.forEach((bit, index) => {
                const led = document.getElementById(`bit-${index}`);
                if (led) {
                    const active = (bit === true || bit === 1);
                    if (active) {
                        led.classList.add('bit-active');
                    } else {
                        led.classList.remove('bit-active');
                    }
                }
            });
        }
    }

    const connectSSE = () => {
        const eventSource = new EventSource('http://localhost:3001/events');

        eventSource.onopen = () => console.log("✅ [SSE] Conectado.");

        eventSource.onmessage = (event) => {
            try {
                lastReceivedData = JSON.parse(event.data);
            } catch (err) {
                console.error("❌ Erro no parse:", err);
            }
        };

        eventSource.onerror = () => {
            console.warn("⚠️ Reconectando...");
            eventSource.close();
            setTimeout(connectSSE, 2000);
        };
    };
    // --- LOOP DE ATUALIZAÇÃO E LOG (Executa a cada 1 segundo) ---
    setInterval(() => {
        console.group(`🕒 Update Check: ${new Date().toLocaleTimeString()}`);
        
        if (lastReceivedData) {
            // Mostra os dados exatos que estão no objeto agora
            console.log("Dados atuais do Robô:", lastReceivedData);
            console.log("Status:", lastReceivedData.status_robo);
            console.log("Bits Ativos:", lastReceivedData.raw_bits);

            // Atualiza a interface visual (HTML)
            updateUI(lastReceivedData);
        } else {
            console.log("⏳ Aguardando primeira mensagem do Node-RED...");
        }

        console.groupEnd();
    }, 1000);

    // Loop de atualização da interface
    setInterval(() => {
        if (lastReceivedData) {
            updateUI(lastReceivedData);
        }
    }, 1000);

    connectSSE();