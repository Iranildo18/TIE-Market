document.addEventListener("DOMContentLoaded", () => {
    const resumoPedido = document.getElementById("resumo-pedido");
    const totalFinal = document.getElementById("total-final");
    const botaoConfirmar = document.getElementById("confirmar-pedido");
    const mensagemConfirmacao = document.getElementById("mensagem-confirmacao");
    let carrinho = [];

    const mostrarMensagem = (texto, tipo = "erro") => {
        mensagemConfirmacao.textContent = texto;
        mensagemConfirmacao.className = `mensagem-confirmacao mensagem-confirmacao--${tipo}`;
        mensagemConfirmacao.hidden = false;
    };

    try {
        carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
        if (!Array.isArray(carrinho)) carrinho = [];
    } catch {
        carrinho = [];
    }

    const agrupados = new Map();
    carrinho.forEach(produto => {
        if (!produto || typeof produto.nome !== "string" || !Number.isFinite(Number(produto.preco))) return;
        const nome = produto.nome;
        if (!agrupados.has(nome)) {
            agrupados.set(nome, { nome, preco: Number(produto.preco), quantidade: 0 });
        }
        agrupados.get(nome).quantidade += 1;
    });

    const itens = Array.from(agrupados.values());
    const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

    if (itens.length === 0) {
        const vazio = document.createElement("p");
        vazio.textContent = "Seu carrinho está vazio.";
        resumoPedido.appendChild(vazio);
        botaoConfirmar.disabled = true;
        botaoConfirmar.textContent = "Carrinho Vazio";
    } else {
        itens.forEach(item => {
            const linha = document.createElement("p");
            linha.textContent = `${item.nome} (${item.quantidade}x) — ${moeda.format(item.preco * item.quantidade)}`;
            resumoPedido.appendChild(linha);
        });
    }
    totalFinal.textContent = moeda.format(total);

    botaoConfirmar.addEventListener("click", () => {
        const nome = document.getElementById("nome").value.trim();
        const endereco = document.getElementById("endereco").value.trim();
        const pagamento = document.getElementById("pagamento").value;

        if (itens.length === 0) {
            mostrarMensagem("Adicione produtos ao carrinho antes de finalizar.");
            return;
        }
        if (!nome || !endereco || !pagamento) {
            mostrarMensagem("Preencha todos os campos antes de finalizar.");
            return;
        }

        let usuario = null;
        try {
            usuario = JSON.parse(sessionStorage.getItem("usuarioLogado") || "null");
        } catch {
            usuario = null;
        }
        if (!usuario?.email) {
            mostrarMensagem("Entre na sua conta antes de concluir a compra.");
            window.setTimeout(() => {
                window.location.href = "../login.html";
            }, 1500);
            return;
        }

        const chavePedidos = `pedidosTemporarios_${encodeURIComponent(usuario.email.toLowerCase())}`;
        let pedidos = [];
        try {
            pedidos = JSON.parse(localStorage.getItem(chavePedidos) || "[]");
            if (!Array.isArray(pedidos)) pedidos = [];
        } catch {
            pedidos = [];
        }

        const pedido = {
            numero: `#${String(pedidos.length + 1).padStart(3, "0")}`,
            data: new Date().toLocaleDateString("pt-BR"),
            nome,
            endereco,
            pagamento,
            total,
            status: "Recebido",
            itens
        };

        pedidos.push(pedido);
        localStorage.setItem(chavePedidos, JSON.stringify(pedidos));
        localStorage.removeItem("carrinho");

        mostrarMensagem("Pedido confirmado", "sucesso");
        botaoConfirmar.disabled = true;

        window.setTimeout(() => {
            window.location.href = "historico.html?compra=sucesso";
        }, 1500);
    });
});
