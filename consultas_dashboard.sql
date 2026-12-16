-- Total de clientes
SELECT COUNT(*) AS total_clientes
FROM clientes;

-- Total de produtos
SELECT COUNT(*) AS total_produtos
FROM produtos;

-- Total de categorias
SELECT COUNT(*) AS total_categorias
FROM categorias;

-- Total de pedidos
SELECT COUNT(*) AS total_pedidos
FROM pedidos;

-- Faturamento com base nos itens dos pedidos
SELECT
    COALESCE(SUM(ip.preco_unitario * ip.quantidade), 0) AS faturamento_total
FROM itens_pedido ip;

-- Produto mais vendido e quantidade vendida
SELECT
    pr.id_produto,
    pr.nome AS produto,
    SUM(ip.quantidade) AS unidades_vendidas
FROM itens_pedido ip
INNER JOIN produtos pr
    ON pr.id_produto = ip.id_produto
GROUP BY pr.id_produto, pr.nome
ORDER BY unidades_vendidas DESC
LIMIT 1;

-- Produtos em destaque por unidades vendidas
SELECT
    pr.id_produto,
    pr.nome AS produto,
    cat.nome AS categoria,
    SUM(ip.quantidade) AS unidades_vendidas
FROM itens_pedido ip
INNER JOIN produtos pr
    ON pr.id_produto = ip.id_produto
LEFT JOIN categorias cat
    ON cat.id_categoria = pr.id_categoria
GROUP BY pr.id_produto, pr.nome, cat.nome
ORDER BY unidades_vendidas DESC
LIMIT 5;

-- Pedidos com nome do cliente
SELECT
    c.id_cliente,
    c.nome,
    p.id_pedido,
    p.data_pedido,
    p.status
FROM pedidos p
INNER JOIN clientes c
    ON c.id_cliente = p.id_cliente
ORDER BY p.data_pedido DESC;

-- Quantidade de pedidos por cliente, incluindo quem ainda não comprou
SELECT
    c.id_cliente,
    c.nome,
    COUNT(p.id_pedido) AS total_pedidos
FROM clientes c
LEFT JOIN pedidos p
    ON p.id_cliente = c.id_cliente
GROUP BY c.id_cliente, c.nome
ORDER BY total_pedidos DESC;