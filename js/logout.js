document.addEventListener("click", (evento) => {
    const link = evento.target.closest("a");
    if (!link || link.textContent.trim().toLowerCase() !== "sair") return;

    evento.preventDefault();
    // Os pedidos ficam guardados para o administrador consultar neste navegador.
    localStorage.removeItem("carrinho");
    sessionStorage.removeItem("usuarioLogado");
    window.location.href = link.href;
});
