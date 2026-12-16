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

$nombre = trim($datos['nombre'] ?? '');
$apellidos = trim($datos['apellidos'] ?? '');
$email = trim($datos['email'] ?? '');
$password = trim($datos['password'] ?? '');

if ($nombre === '' || $apellidos === '') {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Nombre y apellidos son obligatorios.'
    ]);
    exit;
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

if (strlen($password) < 4) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'La contraseña debe tener al menos 4 caracteres.'
    ]);
    exit;
}

$emailsExistentes = [
    'player1@arcadians.com',
    'master@arcadians.com'
];

if (in_array($email, $emailsExistentes, true)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Ya existe una cuenta registrada con ese correo.'
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'mensaje' => 'Registro simulado correcto para ' . $nombre . ' ' . $apellidos . '.'
]);