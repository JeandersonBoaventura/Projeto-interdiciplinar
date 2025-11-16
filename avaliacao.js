// =============================================
// 1. VARIÁVEL GLOBAL
// =============================================
let currentStatusElement = null; // <td> que foi clicado


// =============================================
// 2. ABRIR MODAL PRINCIPAL
// =============================================
function openModal(employeeName) {
    const modal = document.getElementById("responseModal");
    document.getElementById("modalEmployeeName").textContent = employeeName;
    modal.style.display = "flex";
    closeActionModal();
}


// =============================================
// 3. FECHAR MODAL PRINCIPAL
// =============================================
function closeModal() {
    const modal = document.getElementById("responseModal");
    modal.style.display = "none";
    closeActionModal();
}


// =============================================
// 4. ABRIR SUB-MODAL (APROVAR / RECUSAR)
// =============================================
function openActionModal(event) {
    event.stopPropagation();

    currentStatusElement = event.target;
    const actionModal = document.getElementById("actionModal");
    const content = actionModal.querySelector(".action-modal-content");

    const rect = currentStatusElement.getBoundingClientRect();

    content.style.left = `${rect.left + rect.width / 2}px`;
    content.style.top = `${rect.bottom + 8}px`;
    content.style.transform = "translateX(-50%)";

    actionModal.style.display = "flex";
}


// =============================================
// 5. FECHAR SUB-MODAL
// =============================================
function closeActionModal() {
    const actionModal = document.getElementById("actionModal");
    actionModal.style.display = "none";
    currentStatusElement = null;
}


// =============================================
// 6. APLICAR AÇÃO (APROVAR / RECUSAR)
// =============================================
function selectAction(action) {
    if (!currentStatusElement) return;

    currentStatusElement.classList.remove(
        "status-pendente",
        "status-aprovado",
        "status-recusado"
    );

    currentStatusElement.style.textDecoration = "none";

    if (action === "APROVAR") {
        currentStatusElement.textContent = "APROVADO";
        currentStatusElement.classList.add("status-aprovado");
    } else {
        currentStatusElement.textContent = "RECUSADO";
        currentStatusElement.classList.add("status-recusado");
    }

    closeActionModal();
}


// =============================================
// 7. FECHAR SUB-MODAL AO CLICAR FORA
// =============================================
document.addEventListener("click", function (event) {
    const actionModal = document.getElementById("actionModal");
    const content = actionModal.querySelector(".action-modal-content");

    const clickedInside = content.contains(event.target);
    const clickedStatus = event.target.classList.contains("status-pendente");

    if (!clickedInside && !clickedStatus) {
        closeActionModal();
    }
});
