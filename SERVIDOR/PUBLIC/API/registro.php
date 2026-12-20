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

$nombre = trim($datos['nombre'] ?? '');
$apellidos = trim($datos['apellidos'] ?? '');
$email = trim($datos['email'] ?? '');
$password = trim($datos['password'] ?? '');

if ($nombre === '' || $apellidos === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Nombre y apellidos son obligatorios.'
    ]);
    exit;
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

if (strlen($password) < 4) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'La contraseña debe tener al menos 4 caracteres.'
    ]);
    exit;
}

require_once __DIR__ . '/conexion.php';

try {
    $sqlExiste = "SELECT id_usuario FROM USUARIO WHERE email = :email LIMIT 1";
    $stmtExiste = $pdo->prepare($sqlExiste);
    $stmtExiste->execute(['email' => $email]);

    if ($stmtExiste->fetch()) {
        http_response_code(409);
        echo json_encode([
            'ok' => false,
            'mensaje' => 'Ya existe una cuenta registrada con ese correo.'
        ]);
        exit;
    }

    $nombreUsuario = $nombre . ' ' . $apellidos;
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);

    $sqlInsert = "INSERT INTO USUARIO (nombre_usuario, email, password_hash, rol)
                  VALUES (:nombre_usuario, :email, :password_hash, 'jugador')";
    $stmtInsert = $pdo->prepare($sqlInsert);
    $stmtInsert->execute([
        'nombre_usuario' => $nombreUsuario,
        'email' => $email,
        'password_hash' => $passwordHash
    ]);

    http_response_code(201);
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Usuario registrado correctamente para ' . $nombreUsuario . '.'
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al registrar el usuario en la base de datos.'
    ]);
}