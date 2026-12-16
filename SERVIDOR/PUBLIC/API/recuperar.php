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

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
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
        'mensaje' => 'Se ha enviado un enlace de recuperación a ' . $email . '.'
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'No existe ninguna cuenta asociada a ese correo.'
    ]);
}