<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Método no permitido.'
    ]);
    exit;
}

$entrada = file_get_contents('php://input');
$datos = json_decode($entrada, true);

$email = trim($datos['email'] ?? '');
$nuevaPassword = trim($datos['nuevaPassword'] ?? '');

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

if (strlen($nuevaPassword) < 4) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'La nueva contraseña debe tener al menos 4 caracteres.'
    ]);
    exit;
}

$emailsRegistrados = [
    'player1@arcadians.com',
    'master@arcadians.com'
];

if (in_array($email, $emailsRegistrados, true)) {
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Contraseña restablecida correctamente para ' . $email . '.'
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'No existe ninguna cuenta asociada a ese correo.'
    ]);
}