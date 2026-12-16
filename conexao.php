<?php
// Configure estas variáveis no servidor. Para XAMPP local, o padrão costuma
// ser localhost/root/sem senha; ajuste TIE_DB_PASSWORD se seu MySQL tiver senha.
$servidor = getenv("TIE_DB_HOST") ?: "localhost";
$banco = getenv("TIE_DB_NAME") ?: "tie_market";
$usuario = getenv("TIE_DB_USER") ?: "root";
$senha = getenv("TIE_DB_PASSWORD");
if ($senha === false) {
    $senha = "";
}

try {
    $conexao = new PDO(
        "mysql:host={$servidor};dbname={$banco};charset=utf8mb4",
        $usuario,
        $senha,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch (PDOException $erro) {
    error_log("Falha na conexão com o MySQL: " . $erro->getMessage());
    http_response_code(500);
    exit("Não foi possível conectar ao banco. Confira a configuração do MySQL.");
}
