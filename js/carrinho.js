document.addEventListener("DOMContentLoaded", () => {
    const botoes =
        document.querySelectorAll(".adicionar-carrinho");

    function lerCarrinho() {
        try {
            const dados = JSON.parse(localStorage.getItem("carrinho") || "[]");
            if (!Array.isArray(dados)) return [];
            return dados.filter(produto =>
                produto && typeof produto.nome === "string" &&
                produto.nome.trim() !== "" && Number.isFinite(Number(produto.preco))
            ).map(produto => ({ nome: produto.nome, preco: Number(produto.preco) }));
        } catch {
            localStorage.removeItem("carrinho");
            return [];
        }
    }

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            const nome = botao.dataset.nome?.trim();
            const preco = Number(botao.dataset.preco);
            if (!nome || !Number.isFinite(preco)) return;

            const carrinho = lerCarrinho();

            carrinho.push({
                nome,
                preco
            });

            localStorage.setItem(
                "carrinho",
                JSON.stringify(carrinho)
            );

            const contador =
                document.getElementById(
                    "contador-carrinho"
                );

            if(contador){

                contador.textContent =
                    `(${carrinho.length})`;

            }

            const toast = document.getElementById("toast");
            if (toast) {
                toast.textContent = `${nome} foi adicionado ao carrinho!`;
                toast.classList.add("mostrar");
                setTimeout(() => toast.classList.remove("mostrar"), 3000);
            }
        });
    });
});
