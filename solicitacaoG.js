// Variável global para rastrear o elemento PENDENTE que foi clicado
let currentStatusElement = null;

// Função para abrir o Modal Principal (Frame 7)
function openModal(employeeName) {
    const responseModal = document.getElementById('responseModal');
    if (responseModal) {
        responseModal.style.display = 'flex';
        document.getElementById('modalEmployeeName').textContent = employeeName;
    }
}

// Função para fechar o Modal Principal (Frame 7)
function closeModal() {
    const responseModal = document.getElementById('responseModal');
    if (responseModal) {
        responseModal.style.display = 'none';
        closeActionModal(); 
    }
}

// Função para abrir o Sub-Modal de Ação (Frame 10)
function openActionModal(event) {
    event.stopPropagation(); 
    
    currentStatusElement = event.target;
    const actionModal = document.getElementById('actionModal');
    
    if (actionModal) {
        // Define a posição do sub-modal (Frame 10)
        const rect = currentStatusElement.getBoundingClientRect();
        
        // Centraliza horizontalmente e posiciona logo abaixo
        actionModal.style.left = `${rect.left + rect.width / 2}px`;
        actionModal.style.top = `${rect.bottom + 10}px`;
        actionModal.style.transform = 'translateX(-50%)'; 
        actionModal.style.display = 'flex';
    }
}

// Função para fechar o Sub-Modal de Ação (Frame 10)
function closeActionModal() {
    const actionModal = document.getElementById('actionModal');
    if (actionModal) {
        actionModal.style.display = 'none';
        currentStatusElement = null;
    }
}

// Função para simular a ação de Aprovar/Recusar
function selectAction(action) {
    if (currentStatusElement) {
        currentStatusElement.classList.remove('status-pendente', 'status-aprovado', 'status-recusado');

        if (action === 'APROVAR') {
            currentStatusElement.textContent = 'APROVADO';
            currentStatusElement.classList.add('status-aprovado');
            currentStatusElement.style.textDecoration = 'none';
        } else if (action === 'RECUSAR') {
            currentStatusElement.textContent = 'RECUSADO';
            currentStatusElement.classList.add('status-recusado');
            currentStatusElement.style.textDecoration = 'none';
        }
    }
    closeActionModal();
}

// Event Listener para fechar o Sub-Modal ao clicar fora dele
document.addEventListener('click', function(event) {
    const actionModal = document.getElementById('actionModal');
    if (actionModal) {
        const isClickInsideModal = actionModal.contains(event.target);
        // Garante que o clique no próprio status "PENDENTE" não feche o modal imediatamente
        const isStatusClick = event.target.classList.contains('status-pendente'); 

        if (!isClickInsideModal && !isStatusClick) {
            closeActionModal();
        }
    }
});