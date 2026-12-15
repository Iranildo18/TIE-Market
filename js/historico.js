window.onload = function() {

    const pedidos = [

        {
            numero: "#001",
            data: "20/11/2026",
            total: "R$ 150,00",
            status: "Entregue"
        },

        {
            numero: "#002",
            data: "22/11/2026",
            total: "R$ 89,90",
            status: "Em transporte"
        },

        {
            numero: "#003",
            data: "24/11/2026",
            total: "R$ 45,50",
            status: "Processando"
        }

    ];

    const tabela = document.getElementById("historicoBody");

    pedidos.forEach(pedido => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${pedido.numero}</td>
            <td>${pedido.data}</td>
            <td>${pedido.total}</td>
            <td>${pedido.status}</td>
        `;

        tabela.appendChild(linha);

    });

};