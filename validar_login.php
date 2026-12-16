
<?php

require_once "conexao.php";

// Verifica se o formulário foi enviado
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $email = trim($_POST["email"] ?? "");
    $senha = $_POST["senha"] ?? "";

    // Verifica se os campos foram preenchidos
    if ($email === "" || $senha === "") {
        die("Preencha o e-mail e a senha.");
    }

    try {

        // Busca o cliente pelo e-mail
        $sql = "SELECT * FROM clientes WHERE email = :email";

        $comando = $conexao->prepare($sql);

        $comando->execute([
            ":email" => $email
        ]);

        $cliente = $comando->fetch(PDO::FETCH_ASSOC);

        // Verifica se o cliente existe e se a senha está correta
        if ($cliente && password_verify($senha, $cliente["senha"])) {

            session_start();

            $_SESSION["id_cliente"] = $cliente["id_cliente"];
            $_SESSION["nome_cliente"] = $cliente["nome"];

            header("Location: index.html");
            exit;

        } else {

            die("E-mail ou senha incorretos.");

        }

    } catch (PDOException $erro) {

        die("Erro ao realizar o login.");

    }

}
?>
