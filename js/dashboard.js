document.addEventListener("DOMContentLoaded", () => {
    const botaoSair = document.getElementById("btnSair");
    botaoSair?.addEventListener("click", (evento) => {
        evento.preventDefault();
        sessionStorage.removeItem("usuarioLogado");
        window.location.replace("../login.html");
    });

    let usuario = null;
    try {
        usuario = JSON.parse(sessionStorage.getItem("usuarioLogado") || "null");
    } catch {
        usuario = null;
    }

    if (usuario?.tipo !== "admin") {
        window.location.replace("../login.html");
        return;
    }

    const dadosDemonstracao = {
        totalVendas: 38.89,
        totalPedidos: 1,
        totalClientes: 1,
        produtoDestaque: "Coca-Cola 2L",
        totalProdutos: 30,
        totalCategorias: 6,
        produtosDestaque: [
            { produto: "Coca-Cola 2L", categoria: "Bebidas", unidades: 120 },
            { produto: "Arroz 5kg", categoria: "Alimentos", unidades: 95 },
            { produto: "Leite", categoria: "Laticínios", unidades: 80 },
            { produto: "Shampoo", categoria: "Higiene", unidades: 60 }
        ]
    };

    const formatoMoeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    document.getElementById("totalVendas").textContent =
        formatoMoeda.format(dadosDemonstracao.totalVendas);

    document.getElementById("totalPedidos").textContent =
        dadosDemonstracao.totalPedidos;

    document.getElementById("totalClientes").textContent =
        dadosDemonstracao.totalClientes;

    document.getElementById("produtoDestaque").textContent =
        dadosDemonstracao.produtoDestaque;

    document.getElementById("totalProdutos").textContent =
        dadosDemonstracao.totalProdutos;

    document.getElementById("totalCategorias").textContent =
        dadosDemonstracao.totalCategorias;

    document.getElementById("ultimaAtualizacao").textContent =
        "Última atualização: " +
        new Date().toLocaleString("pt-BR");

    const corpoTabela =
        document.getElementById("tabelaProdutosDestaque");

    dadosDemonstracao.produtosDestaque.forEach(item => {
        const linha = document.createElement("tr");

        [item.produto, item.categoria, item.unidades].forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        corpoTabela.appendChild(linha);
    });
});
