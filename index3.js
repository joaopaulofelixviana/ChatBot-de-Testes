const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot pronto!');
});

client.on('message', async message => {
    const text = message.body.trim();

    // Respostas baseadas no menu
    let resposta;

    switch (text) {
        case '1':
            resposta = 'Perfil:\n- Nome: João\n- Cargo: Suporte\n- Status: Online';
            break;
        case '2':
            resposta = 'Ajuda:\n- Envie "1" para ver seu perfil\n- Envie "0" para sair';
            break;
        case '0':
            resposta = 'Encerrando o atendimento. Até logo!';
            break;
        default:
            resposta = 'Olá! Escolha uma opção:\n1 Ver perfil\n2 Ajuda\n0 Sair';
    }

    await message.reply(resposta);
});

client.initialize();
