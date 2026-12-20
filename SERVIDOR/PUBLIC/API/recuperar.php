<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Método no permitido.'
    ]);
    exit;
}

$entrada = file_get_contents('php://input');
$datos = json_decode($entrada, true);

$email = trim($datos['email'] ?? '');

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

require_once __DIR__ . '/conexion.php';

try {
    $sql = "SELECT id_usuario FROM USUARIO WHERE email = :email LIMIT 1";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['email' => $email]);

    if ($stmt->fetch()) {
        echo json_encode([
            'ok' => true,
            'mensaje' => 'Se ha enviado un enlace de recuperación a ' . $email . '.'
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            'ok' => false,
            'mensaje' => 'No existe ninguna cuenta asociada a ese correo.'
        ]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al comprobar el correo en la base de datos.'
    ]);
}