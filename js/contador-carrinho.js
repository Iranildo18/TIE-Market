document.addEventListener(
    "DOMContentLoaded",
    () => {

        const contador =
            document.getElementById(
                "contador-carrinho"
            );

        if(!contador) return;

        let carrinho = [];
        try {
            const dados = JSON.parse(localStorage.getItem("carrinho") || "[]");
            if (Array.isArray(dados)) {
                carrinho = dados.filter(produto =>
                    produto && typeof produto.nome === "string" &&
                    produto.nome.trim() !== "" && Number.isFinite(Number(produto.preco))
                );
            } else {
                localStorage.removeItem("carrinho");
            }
        } catch {
            localStorage.removeItem("carrinho");
        }

        contador.textContent =
            `(${carrinho.length})`;

    }
);
