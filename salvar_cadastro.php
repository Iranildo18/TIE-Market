<?php
require_once __DIR__ . "/conexao.php";

function voltarCadastro(string $erro)
{
    header("Location: cadastro.html?erro=" . urlencode($erro));
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: cadastro.html");
    exit;
}

$nome = trim($_POST["nome"] ?? "");
$email = strtolower(trim($_POST["email"] ?? ""));
$telefone = trim($_POST["telefone"] ?? "");
$cpf = preg_replace("/\D+/", "", $_POST["cpf"] ?? "");
$nascimento = trim($_POST["data_nascimento"] ?? "");
$endereco = trim($_POST["endereco"] ?? "");
$senha = $_POST["senha"] ?? "";
$confirmarSenha = $_POST["confirmarSenha"] ?? "";

if ($nome === "" || $email === "" || $telefone === "" || $cpf === "" ||
    $nascimento === "" || $endereco === "" || $senha === "" || $confirmarSenha === "") {
    voltarCadastro("campos");
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    voltarCadastro("email");
}
if (strlen($cpf) !== 11) {
    voltarCadastro("cpf");
}
if (strlen($senha) < 6) {
    voltarCadastro("senha");
}
if ($senha !== $confirmarSenha) {
    voltarCadastro("confirmacao");
}
$data = DateTime::createFromFormat("!Y-m-d", $nascimento);
if (!$data || $data->format("Y-m-d") !== $nascimento) {
    voltarCadastro("nascimento");
}

try {
    $conexao->beginTransaction();
    $hash = password_hash($senha, PASSWORD_DEFAULT);
    $criarUsuario = $conexao->prepare(
        "INSERT INTO usuarios (email, senha_hash, tipo_usuario) VALUES (:email, :senha_hash, 'cliente')"
    );
    $criarUsuario->execute([":email" => $email, ":senha_hash" => $hash]);
    $idUsuario = (int) $conexao->lastInsertId();

    $criarCliente = $conexao->prepare(
        "INSERT INTO clientes (id_usuario, nome, cpf, telefone, data_nascimento, endereco)
         VALUES (:id_usuario, :nome, :cpf, :telefone, :data_nascimento, :endereco)"
    );
    $criarCliente->execute([
        ":id_usuario" => $idUsuario,
        ":nome" => $nome,
        ":cpf" => $cpf,
        ":telefone" => $telefone,
        ":data_nascimento" => $nascimento,
        ":endereco" => $endereco
    ]);
    $conexao->commit();
    header("Location: login.html?cadastro=sucesso");
    exit;
} catch (PDOException $erro) {
    if ($conexao->inTransaction()) {
        $conexao->rollBack();
    }
    error_log("Falha no cadastro: " . $erro->getMessage());
    if ($erro->getCode() === "23000") {
        voltarCadastro("duplicado");
    }
    voltarCadastro("banco");
}
