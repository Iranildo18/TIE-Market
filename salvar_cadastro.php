
<?php
require_once "conexao.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nome = trim($_POST["nome"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $telefone = trim($_POST["telefone"] ?? "");
    $senha = $_POST["senha"] ?? "";
    $confirmarSenha = $_POST["confirmarSenha"] ?? "";

    if ($nome === "" || $email === "" || $senha === "") {
        die("Preencha os campos obrigatórios.");
    }

    if ($senha !== $confirmarSenha) {
        die("As senhas não são iguais.");
    }

    $senhaSegura = password_hash($senha, PASSWORD_DEFAULT);

    try {
        $sql = "INSERT INTO clientes (nome, email, telefone, senha)
                VALUES (:nome, :email, :telefone, :senha)";

        $comando = $conexao->prepare($sql);

        $comando->execute([
            ":nome" => $nome,
            ":email" => $email,
            ":telefone" => $telefone,
            ":senha" => $senhaSegura
        ]);

        header("Location: login.html?cadastro=sucesso");
        exit;

    } catch (PDOException $erro) {
        if ($erro->getCode() == "23000") {
            die("Este e-mail já está cadastrado.");
        }

        die("Erro ao realizar o cadastro.");
    }
}
?>
