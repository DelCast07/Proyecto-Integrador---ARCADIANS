<?php
declare(strict_types=1);

require_once __DIR__ . '/conexion.php';

$usuarios = [
    ['Diego Jordá García', 'ejemplo1gm@gmail.com', 'gm'],
    ['Pablo Del castillo Martinez', 'ejemplo2gm@gmail.com', 'gm'],
    ['Roberto cantó Pedrera', 'ejemplo3gm@gmail.com', 'gm'],
    ['Guillermo Jimenez Medina', 'ejemplo1@gmail.com', 'jugador'],
    ['Diego Librado López', 'ejemplo2@gmail.com', 'jugador']
];

$sql = "INSERT IGNORE INTO USUARIO (nombre_usuario, email, password_hash, rol)
        VALUES (:nombre_usuario, :email, :password_hash, :rol)";
$stmt = $pdo->prepare($sql);

$hash = password_hash('1234', PASSWORD_DEFAULT);

foreach ($usuarios as $usuario) {
    $stmt->execute([
        'nombre_usuario' => $usuario[0],
        'email' => $usuario[1],
        'password_hash' => $hash,
        'rol' => $usuario[2]
    ]);
}

echo 'Usuarios insertados correctamente.';