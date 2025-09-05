const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Cria o cliente
const client = new Client();

// Mostra o QR Code no terminal
client.on('qr', (qr) => {
  qrcode.generate(qr, { small: true });
});

// Confirma quando estiver pronto
client.on('ready', () => {
  console.log('✅ Cliente pronto!');
});

// Responde a qualquer mensagem recebida
client.on('message', (message) => {
  console.log(`📨 Mensagem recebida: ${message.body}`);
  message.reply('Olá! Esta é uma resposta automática 👋');
});

// Inicializa o cliente
client.initialize();