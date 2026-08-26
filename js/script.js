// Aguarda o carregamento completo do documento HTML
document.addEventListener('DOMContentLoaded', () => {
    
    // Captura o elemento do formulário pelo ID
    const formAtendimento = document.getElementById('form-atendimento');

    // Escuta o evento de envio (submit) do formulário
    if (formAtendimento) {
        formAtendimento.addEventListener('submit', (event) => {
            // Impede a página de recarregar
            event.preventDefault();

            // Pega os valores preenchidos nos campos
            const nomeInput = document.getElementById('nome').value.trim();
            const mensagemInput = document.getElementById('mensagem').value.trim();

            // Validação simples
            if (mensagemInput === '') {
                alert('Por favor, preencha o campo de mensagem.');
                return;
            }

            // Define o nome de exibição caso o usuário não preencha o nome (opcional)
            const nomeExibicao = nomeInput !== '' ? nomeInput : 'Cidadão(ã)';

            // Exibe mensagem de sucesso
            alert(`Obrigado pelo contato, ${nomeExibicao}!\nSua mensagem foi registrada com sucesso no sistema.`);

            // Limpa os campos do formulário
            formAtendimento.reset();
        });
    }
});