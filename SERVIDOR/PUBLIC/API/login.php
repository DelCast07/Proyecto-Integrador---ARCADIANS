<?php
declare(strict_types=1);

session_start();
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
$password = trim($datos['password'] ?? '');

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

if ($password === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'La contraseña es obligatoria.'
    ]);
    exit;
}

require_once __DIR__ . '/conexion.php';

try {
    $sql = "SELECT id_usuario, nombre_usuario, email, password_hash, rol
            FROM USUARIO
            WHERE email = :email
            LIMIT 1";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['email' => $email]);
    $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$usuario || !password_verify($password, $usuario['password_hash'])) {
        http_response_code(401);
        echo json_encode([
            'ok' => false,
            'mensaje' => 'Credenciales incorrectas.'
        ]);
        exit;
    }

    session_regenerate_id(true);

    $datosSesion = [
        'id_usuario' => (int) $usuario['id_usuario'],
        'nombre_usuario' => $usuario['nombre_usuario'],
        'email' => $usuario['email'],
        'rol' => $usuario['rol']
    ];

    $_SESSION['usuario'] = $datosSesion;

    echo json_encode([
        'ok' => true,
        'mensaje' => 'Login correcto. Bienvenido, ' . $datosSesion['nombre_usuario'] . '.',
        'usuario' => $datosSesion
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al consultar el usuario en el servidor.'
    ]);
}