<?php
declare(strict_types=1);

$dsn = 'mysql:host=localhost;dbname=rpg_manager;charset=utf8mb4';
$usuarioBd = 'root';
$passwordBd = '';

try {
    $pdo = new PDO($dsn, $usuarioBd, $passwordBd);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'No se pudo conectar con la base de datos.'
    ]);
    exit;
}