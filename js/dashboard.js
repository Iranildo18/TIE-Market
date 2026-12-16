document.addEventListener("DOMContentLoaded", async () => {
    const resposta = await fetch("../verificar_sessao.php", {
        credentials: "same-origin"
    }).catch(() => null);
    const sessao = resposta?.ok ? await resposta.json().catch(() => null) : null;

    if (!sessao?.autenticado || sessao.tipo !== "admin") {
        sessionStorage.removeItem("usuarioLogado");
        window.location.replace("../login.html");
        return;
    }

    sessionStorage.setItem("usuarioLogado", JSON.stringify(sessao));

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
