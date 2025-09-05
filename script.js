document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const messageList = document.getElementById('message-list');
    const chatMain = document.querySelector('.chat-main');

    // Conecta ao servidor WebSocket na porta 3000
    const ws = new WebSocket('ws://localhost:3000');

    // Função para adicionar uma mensagem à interface
    const addMessage = (text, sender) => {
        const li = document.createElement('li');
        li.classList.add('message', sender);
        
        // Substitui quebras de linha por <br> para formatação
        const formattedText = text.replace(/\n/g, '<br>');
        li.innerHTML = `<div class="message-bubble">${formattedText}</div>`;
        
        messageList.appendChild(li);
        
        // Rolagem automática para o final da conversa
        chatMain.scrollTop = chatMain.scrollHeight;
    };

    // Evento de conexão
    ws.onopen = () => {
        console.log('Conectado ao servidor WebSocket');
    };

    // Evento de recebimento de mensagem do servidor
    ws.onmessage = (event) => {
        addMessage(event.data, 'bot');
    };

    // Evento de erro
    ws.onerror = (error) => {
        console.error('Erro no WebSocket:', error);
        addMessage('Erro de conexão. Tente novamente mais tarde.', 'bot');
    };

    // Evento de fechamento
    ws.onclose = () => {
        console.log('Conexão WebSocket fechada');
        addMessage('A conexão foi encerrada. Recarregue a página para reconectar.', 'bot');
    };

    // Lógica para enviar mensagens
    const handleSendMessage = () => {
        const messageText = userInput.value.trim();
        if (messageText === '') return;

        addMessage(messageText, 'user');
        ws.send(messageText); // Envia a mensagem para o servidor via WebSocket
        userInput.value = '';
    };

    sendBtn.addEventListener('click', handleSendMessage);
    
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
});