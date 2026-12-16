document.addEventListener("DOMContentLoaded", () => {
    const botaoLimpar = document.getElementById("limpar-carrinho");
    const lista = document.getElementById("lista-carrinho");
    const totalElemento = document.getElementById("total-carrinho");

    if (!lista || !totalElemento) return;

    const moeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    function lerCarrinho() {
        try {
            const dados = JSON.parse(localStorage.getItem("carrinho") || "[]");
            if (!Array.isArray(dados)) {
                localStorage.removeItem("carrinho");
                return [];
            }

            return dados
                .filter(produto =>
                    produto &&
                    typeof produto.nome === "string" &&
                    produto.nome.trim() !== "" &&
                    Number.isFinite(Number(produto.preco))
                )
                .map(produto => ({
                    nome: produto.nome,
                    preco: Number(produto.preco)
                }));
        } catch {
            localStorage.removeItem("carrinho");
            return [];
        }
    }

    let carrinho = lerCarrinho();

    function renderizarCarrinho() {
        lista.replaceChildren();
        const agrupados = new Map();

        carrinho.forEach(produto => {
            const atual = agrupados.get(produto.nome) || {
                preco: produto.preco,
                quantidade: 0
            };
            atual.quantidade += 1;
            agrupados.set(produto.nome, atual);
        });

        if (agrupados.size === 0) {
            const vazio = document.createElement("p");
            vazio.textContent = "Seu carrinho está vazio.";
            lista.appendChild(vazio);
        }

        let total = 0;
        agrupados.forEach((dados, nome) => {
            const subtotal = dados.preco * dados.quantidade;
            total += subtotal;

            const item = document.createElement("div");
            item.className = "item-carrinho";

            const titulo = document.createElement("h3");
            titulo.textContent = nome;
            item.appendChild(titulo);

            const controles = document.createElement("div");
            controles.className = "controle-quantidade";

            const diminuir = document.createElement("button");
            diminuir.type = "button";
            diminuir.className = "button button-secondary";
            diminuir.dataset.acao = "diminuir";
            diminuir.dataset.nome = nome;
            diminuir.setAttribute("aria-label", `Diminuir ${nome}`);
            diminuir.textContent = "➖";

            const quantidade = document.createElement("span");
            quantidade.className = "quantidade";
            quantidade.textContent = dados.quantidade;

            const aumentar = document.createElement("button");
            aumentar.type = "button";
            aumentar.className = "button button-primary";
            aumentar.dataset.acao = "aumentar";
            aumentar.dataset.nome = nome;
            aumentar.setAttribute("aria-label", `Aumentar ${nome}`);
            aumentar.textContent = "➕";

            controles.append(diminuir, quantidade, aumentar);
            item.appendChild(controles);

            const precoUnitario = document.createElement("p");
            precoUnitario.textContent = `Valor Unitário: ${moeda.format(dados.preco)}`;
            item.appendChild(precoUnitario);

            const precoSubtotal = document.createElement("p");
            precoSubtotal.textContent = `Subtotal: ${moeda.format(subtotal)}`;
            item.appendChild(precoSubtotal);

            lista.appendChild(item);
        });

        totalElemento.textContent = moeda.format(total);
        if (botaoLimpar) botaoLimpar.disabled = carrinho.length === 0;
    }

    if (botaoLimpar) {
        botaoLimpar.addEventListener("click", () => {
            carrinho = [];
            localStorage.removeItem("carrinho");
            renderizarCarrinho();
        });
    }

    lista.addEventListener("click", evento => {
        const botao = evento.target.closest("button[data-acao]");
        if (!botao || !lista.contains(botao)) return;

        const indice = carrinho.findIndex(produto => produto.nome === botao.dataset.nome);
        if (indice === -1) return;

        if (botao.dataset.acao === "aumentar") {
            carrinho.push({ ...carrinho[indice] });
        } else if (botao.dataset.acao === "diminuir") {
            carrinho.splice(indice, 1);
        } else {
            return;
        }

        localStorage.setItem("carrinho", JSON.stringify(carrinho));
        renderizarCarrinho();
    });

    renderizarCarrinho();
});
