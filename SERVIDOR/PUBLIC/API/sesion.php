<?php
declare(strict_types=1);

session_start();
header('Content-Type: application/json; charset=utf-8');

if (!isset($_SESSION['usuario'])) {
    http_response_code(401);
    echo json_encode([
        'ok' => false,
        'autenticado' => false,
        'mensaje' => 'No hay sesión activa.'
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'autenticado' => true,
    'usuario' => $_SESSION['usuario']
]);