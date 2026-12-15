window.onload = function() {

    const resumoPedido =
    document.getElementById("resumo-pedido");

    const totalFinal =
    document.getElementById("total-final");

    const produtos = [

        {
            nome: "Coca-Cola 2L",
            quantidade: 2,
            preco: 10.99
        },

        {
            nome: "Arroz 5kg",
            quantidade: 1,
            preco: 29.90
        }

    ];

    let total = 0;

    produtos.forEach(produto => {

        total += produto.preco * produto.quantidade;

        resumoPedido.innerHTML += `
            <p>
                ${produto.nome}
                (${produto.quantidade}x)
                - R$ ${(produto.preco * produto.quantidade).toFixed(2)}
            </p>
        `;

    });

    totalFinal.textContent =
    "R$ " + total.toFixed(2);

};

document
.getElementById("confirmar-pedido")
.addEventListener("click", function() {

    const nome =
    document.getElementById("nome").value.trim();

    const endereco =
    document.getElementById("endereco").value.trim();

    const pagamento =
    document.getElementById("pagamento").value;

    if (
        nome === "" ||
        endereco === "" ||
        pagamento === ""
    ) {

        alert(
            "Preencha todos os campos antes de finalizar."
        );

        return;
    }

    alert(
        " Pedido confirmado com sucesso!"
    );

});