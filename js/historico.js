document.addEventListener("DOMContentLoaded", () => {
    const tabela = document.getElementById("historicoBody");
    let usuario = null;
    try {
        usuario = JSON.parse(sessionStorage.getItem("usuarioLogado") || "null");
    } catch {
        usuario = null;
    }

    let pedidos = [];
    if (usuario?.email) {
        const chave = `pedidosTemporarios_${encodeURIComponent(usuario.email.toLowerCase())}`;
        try {
            pedidos = JSON.parse(localStorage.getItem(chave) || "[]");
            if (!Array.isArray(pedidos)) pedidos = [];
        } catch {
            pedidos = [];
        }
    }

    if (pedidos.length === 0) {
        const linhaVazia = document.createElement("tr");
        const celulaVazia = document.createElement("td");
        celulaVazia.colSpan = 5;
        celulaVazia.textContent = usuario?.email
            ? "Você ainda não tem compras registradas neste navegador."
            : "Entre na sua conta para consultar suas compras.";
        linhaVazia.appendChild(celulaVazia);
        tabela.appendChild(linhaVazia);
        return;
    }

    const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
    pedidos.slice().reverse().forEach(pedido => {
        const linha = document.createElement("tr");
        const itens = (pedido.itens || []).map(item => `${item.nome} (${item.quantidade}x)`).join(", ");
        [pedido.numero, pedido.data, itens, moeda.format(Number(pedido.total) || 0), pedido.status].forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });
        tabela.appendChild(linha);
    });
});
