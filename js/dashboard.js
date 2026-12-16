document.addEventListener("DOMContentLoaded", async () => {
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

    const catalogo = await carregarCatalogo();
    const pedidos = carregarPedidosTemporarios();
    const usuarios = carregarUsuarios();

    const produtosVendidos = new Map();
    pedidos.forEach(pedido => {
        (pedido.itens || []).forEach(item => {
            const nome = String(item.nome || "Produto");
            const atual = produtosVendidos.get(nome) || {
                produto: nome,
                categoria: catalogo.categoriasPorProduto.get(nome) || "Outros",
                unidades: 0
            };
            atual.unidades += Math.max(0, Number(item.quantidade) || 0);
            produtosVendidos.set(nome, atual);
        });
    });

    const destaques = Array.from(produtosVendidos.values())
        .sort((a, b) => b.unidades - a.unidades)
        .slice(0, 5);
    const totalVendas = pedidos.reduce((soma, pedido) => soma + (Number(pedido.total) || 0), 0);
    const produtoDestaque = destaques[0]?.produto || "Sem vendas";

    const formatoMoeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    document.getElementById("totalVendas").textContent =
        formatoMoeda.format(totalVendas);

    document.getElementById("totalPedidos").textContent =
        pedidos.length;

    document.getElementById("totalClientes").textContent =
        usuarios.length;

    document.getElementById("produtoDestaque").textContent =
        produtoDestaque;

    document.getElementById("totalProdutos").textContent =
        catalogo.totalProdutos;

    document.getElementById("totalCategorias").textContent =
        catalogo.totalCategorias;

    document.getElementById("ultimaAtualizacao").textContent =
        "Última atualização: " +
        new Date().toLocaleString("pt-BR");

    const corpoTabela =
        document.getElementById("tabelaProdutosDestaque");

    if (destaques.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");
        celula.colSpan = 3;
        celula.textContent = "Ainda não há compras registradas neste navegador.";
        linha.appendChild(celula);
        corpoTabela.appendChild(linha);
    }

    destaques.forEach(item => {
        const linha = document.createElement("tr");

        [item.produto, item.categoria, item.unidades].forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        corpoTabela.appendChild(linha);
    });
});

function carregarPedidosTemporarios() {
    const pedidos = [];
    Object.keys(localStorage)
        .filter(chave => chave.startsWith("pedidosTemporarios_"))
        .forEach(chave => {
            try {
                const lista = JSON.parse(localStorage.getItem(chave) || "[]");
                if (Array.isArray(lista)) pedidos.push(...lista);
            } catch {
                localStorage.removeItem(chave);
            }
        });
    return pedidos;
}

function carregarUsuarios() {
    try {
        const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
        if (Array.isArray(usuarios)) return usuarios;
    } catch {
        localStorage.removeItem("usuarios");
    }
    try {
        const usuario = JSON.parse(localStorage.getItem("usuario") || "null");
        return usuario ? [usuario] : [];
    } catch {
        return [];
    }
}

async function carregarCatalogo() {
    try {
        const resposta = await fetch("../produtos.html");
        if (!resposta.ok) throw new Error("Não foi possível carregar o catálogo.");
        const documento = new DOMParser().parseFromString(await resposta.text(), "text/html");
        const cartoes = Array.from(documento.querySelectorAll(".product-card[data-categoria]"));
        const categoriasPorProduto = new Map();
        const categorias = new Set();

        cartoes.forEach(cartao => {
            const nome = cartao.querySelector("h3")?.textContent.trim();
            const categoria = cartao.dataset.categoria;
            if (nome && categoria) {
                categoriasPorProduto.set(nome, categoria.charAt(0).toUpperCase() + categoria.slice(1));
                categorias.add(categoria);
            }
        });

        return {
            totalProdutos: cartoes.length,
            totalCategorias: categorias.size,
            categoriasPorProduto
        };
    } catch {
        return { totalProdutos: 0, totalCategorias: 0, categoriasPorProduto: new Map() };
    }
}
