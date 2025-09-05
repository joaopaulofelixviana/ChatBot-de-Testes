const express = require('express');
const path = require('path');
const WebSocket = require('ws');
const http = require('http');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// A mágica acontece aqui!
// Serve todos os arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// --- Lógica do ChatBot ---
function botReply(msg) {
    msg = msg.trim().toLowerCase();
    switch (msg) {
        case '1':
            return 'Perfil: Nome: João, Cargo: Estagiario, Status: Online';
        case '2':
            return 'Ajuda: Envie "1" para ver perfil, "3" para sair';
        case '3':
            return 'Atendimento encerrado. Até mais!';
        default:
            return 'Olá! Escolha uma opção:\n1 Ver perfil\n2 Ajuda\n3 Sair';
    }
}

// --- Funções de Teste ---
// (Pode ser removida para não interferir nas interações manuais)
async function runTests(ws) {
    // ... (seu código de teste aqui)
}

// --- Gerenciamento da Conexão WebSocket ---
wss.on('connection', ws => {
    console.log('Cliente conectado');
    ws.send('Olá! Escolha uma opção:\n1 Ver perfil\n2 Ajuda\n3 Sair');

    ws.on('message', message => {
        const texto = message.toString();
        console.log('Recebido:', texto);
        const resposta = botReply(texto);
        ws.send(resposta);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});