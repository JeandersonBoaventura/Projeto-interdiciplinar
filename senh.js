document.addEventListener('DOMContentLoaded', () => {
    // Referências aos elementos
    const btnSendCode = document.getElementById('btn-send-code');
    const btnConfirmCode = document.getElementById('btn-confirm-code');
    const modalCode = document.getElementById('modal-code');
    const stepForgot = document.getElementById('step-forgot');
    const stepNewPassword = document.getElementById('step-new-password');

    // 1. Mostrar o Pop-up ao clicar em "RECEBER CÓDIGO"
    if (btnSendCode) {
        btnSendCode.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Aqui você faria a validação de nome e email antes de mostrar o modal.
            // Para a demonstração, apenas mostramos o modal.
            modalCode.classList.remove('hidden');
        });
    }

    // 2. Transição do Pop-up para a tela de Nova Senha
    if (btnConfirmCode) {
        btnConfirmCode.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Aqui você faria a validação do código de 4 dígitos.
            
            // Oculta o pop-up
            modalCode.classList.add('hidden');
            
            // Oculta a tela "Esqueceu a Senha"
            stepForgot.classList.add('hidden');
            
            // Mostra a tela "Cadastrar Nova Senha"
            stepNewPassword.classList.remove('hidden');
        });
    }
});