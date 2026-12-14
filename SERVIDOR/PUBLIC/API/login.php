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
$password = trim($datos['password'] ?? '');

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

if ($password === '') {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'La contraseña es obligatoria.'
    ]);
    exit;
}

$usuariosPrueba = [
    [
        'id' => 1,
        'nombre' => 'PlayerOne',
        'email' => 'player1@arcadians.com',
        'password' => '1234',
        'rol' => 'jugador'
    ],
    [
        'id' => 2,
        'nombre' => 'GameMaster',
        'email' => 'master@arcadians.com',
        'password' => 'admin',
        'rol' => 'master'
    ]
];

$usuarioEncontrado = null;

foreach ($usuariosPrueba as $usuario) {
    if ($usuario['email'] === $email && $usuario['password'] === $password) {
        $usuarioEncontrado = [
            'id' => $usuario['id'],
            'nombre' => $usuario['nombre'],
            'email' => $usuario['email'],
            'rol' => $usuario['rol']
        ];
        break;
    }
}

if ($usuarioEncontrado !== null) {
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Login correcto. Bienvenido, ' . $usuarioEncontrado['nombre'] . '.',
        'usuario' => $usuarioEncontrado
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Credenciales incorrectas.'
    ]);
}