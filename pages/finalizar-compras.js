document.addEventListener("DOMContentLoaded", () => {
    const resumo = document.getElementById("resumo-pedido");
    const totalFinal = document.getElementById("total-final");
    const botaoConfirmar = document.getElementById("confirmar-pedido");

    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    let total = 0;

    carrinho.forEach((produto) => {
        total += produto.preco;

        resumo.innerHTML += `
            <p>${produto.nome} - R$ ${produto.preco.toFixed(2)}</p>
        `;
    });

    totalFinal.textContent = "R$ " + total.toFixed(2);

    if (carrinho.length === 0) {
        resumo.innerHTML = "<p>Seu carrinho está vazio.</p>";
        totalFinal.textContent = "R$ 0,00";

        if (botaoConfirmar) {
            botaoConfirmar.disabled = true;
            botaoConfirmar.textContent = "Carrinho Vazio";
            botaoConfirmar.style.opacity = "0.5";
            botaoConfirmar.style.cursor = "not-allowed";
        }
    }

    if (botaoConfirmar) {
        botaoConfirmar.addEventListener("click", () => {
            if (carrinho.length === 0) {
                alert("Adicione produtos ao carrinho antes de finalizar a compra.");
                return;
            }

            const nome = document.getElementById("nome").value.trim();
            const endereco = document.getElementById("endereco").value.trim();
            const pagamento = document.getElementById("pagamento").value;

            if (nome === "" || endereco === "") {
                alert("Preencha todos os campos.");
                return;
            }

            const pedido = { nome, endereco, pagamento, total };

            localStorage.setItem("ultimoPedido", JSON.stringify(pedido));
            localStorage.removeItem("carrinho");
            window.location.href = "pedido-sucesso.html";
        });
    }
});