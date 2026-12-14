-- Total de clientes

SELECT COUNT(*) AS total_clientes
FROM clientes;

-- Total de produtos

SELECT COUNT(*) AS total_produtos
FROM produtos;

-- Total de pedidos

SELECT COUNT(*) AS total_pedidos
FROM pedidos;

SELECT
c.nome,
p.id_pedido,
p.status
FROM pedidos p
INNER JOIN clientes c
ON p.id_cliente = c.id_cliente;

SELECT
SUM(preco_unitario * quantidade) AS faturamento_total
FROM itens_pedido;

SELECT
c.nome,
COUNT(p.id_pedido) AS total_pedidos
FROM clientes c
INNER JOIN pedidos p
ON c.id_cliente = p.id_cliente
GROUP BY c.nome;

-- DASHBOARD TIE MARKET

-- Total de clientes
SELECT COUNT(*) AS total_clientes
FROM clientes;

-- Total de produtos
SELECT COUNT(*) AS total_produtos
FROM produtos;

-- Total de pedidos
SELECT COUNT(*) AS total_pedidos
FROM pedidos;

-- Faturamento total
SELECT SUM(preco_unitario * quantidade) AS faturamento_total
FROM itens_pedido;

-- Relatório de pedidos por cliente

SELECT
c.nome,
p.id_pedido,
p.data_pedido,
p.status
FROM pedidos p
INNER JOIN clientes c
ON p.id_cliente = c.id_cliente;