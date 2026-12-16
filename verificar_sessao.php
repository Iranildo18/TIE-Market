<?php
session_start();
header("Content-Type: application/json; charset=utf-8");

if (empty($_SESSION["id_usuario"]) || empty($_SESSION["tipo_usuario"])) {
    http_response_code(401);
    echo json_encode(["autenticado" => false]);
    exit;
}

echo json_encode([
    "autenticado" => true,
    "id" => $_SESSION["id_usuario"],
    "nome" => $_SESSION["nome_usuario"] ?? "",
    "email" => $_SESSION["email_usuario"] ?? "",
    "tipo" => $_SESSION["tipo_usuario"]
], JSON_UNESCAPED_UNICODE);
