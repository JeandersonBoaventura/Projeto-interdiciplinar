function mostrarMensagem(texto, cor) {
    const msg = document.getElementById("mensagem");
    msg.style.color = cor;
    msg.textContent = texto;

    // Remove a mensagem depois de 3 segundos
    setTimeout(() => {
        msg.textContent = "";
    }, 2000);
}

document.querySelector(".enviar").onclick = function () {
    mostrarMensagem("Pedido enviado!", "green");
}

document.querySelector(".cancelar").onclick = function () {
    mostrarMensagem("Pedido cancelado!", "red");
}