<?php
require_once __DIR__ . "/conexao.php";

function voltarLogin(string $erro)
{
    header("Location: login.html?erro=" . urlencode($erro));
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: login.html");
    exit;
}

$email = strtolower(trim($_POST["email"] ?? ""));
$senha = $_POST["senha"] ?? "";
if ($email === "" || $senha === "") {
    voltarLogin("campos");
}

try {
    $consulta = $conexao->prepare(
        "SELECT u.id_usuario, u.email, u.senha_hash, u.tipo_usuario, c.id_cliente, c.nome
         FROM usuarios u
         LEFT JOIN clientes c ON c.id_usuario = u.id_usuario
         WHERE u.email = :email AND u.ativo = 1
         LIMIT 1"
    );
    $consulta->execute([":email" => $email]);
    $usuario = $consulta->fetch();
} catch (PDOException $erro) {
    error_log("Falha no login: " . $erro->getMessage());
    voltarLogin("banco");
}

if (!$usuario || !password_verify($senha, $usuario["senha_hash"])) {
    voltarLogin("credenciais");
}

session_start();
session_regenerate_id(true);
$_SESSION["id_usuario"] = (int) $usuario["id_usuario"];
$_SESSION["id_cliente"] = $usuario["id_cliente"] === null ? null : (int) $usuario["id_cliente"];
$_SESSION["nome_usuario"] = $usuario["nome"] ?: "Administrador";
$_SESSION["email_usuario"] = $usuario["email"];
$_SESSION["tipo_usuario"] = $usuario["tipo_usuario"];

// O Dashboard atual usa sessionStorage no navegador para controlar a interface.
$usuarioFrontend = json_encode(
    [
        "nome" => $_SESSION["nome_usuario"],
        "email" => $_SESSION["email_usuario"],
        "tipo" => $_SESSION["tipo_usuario"]
    ],
    JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT
);
$destino = $_SESSION["tipo_usuario"] === "admin" ? "pages/dashboard.html" : "produtos.html";
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="1;url=<?= htmlspecialchars($destino, ENT_QUOTES, 'UTF-8') ?>">
    <title>Entrando - TIE Market</title>
</head>
<body>
    <p>Login realizado. Redirecionando…</p>
    <script>
        sessionStorage.setItem("usuarioLogado", <?= json_encode($usuarioFrontend, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>);
        window.location.replace(<?= json_encode($destino, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>);
    </script>
</body>
</html>
