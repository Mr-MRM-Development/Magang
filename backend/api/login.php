<?php
include "../index.php";

$username = $_GET["username"];
$password = $_GET["password"];

try {
    
    $query  = "SELECT * FROM users WHERE username='$username'";
    $result = mysqli_query($conn, $query);
    $data   = mysqli_fetch_assoc($result);
    if ($password === $data["password"]) {
        echo json_encode([
            "status" => "success"
        ]);
    } else {
        echo json_encode([
            "status" => "failed",
            "message" => "Username Or Password Incorrect!"
        ]);
    }
    
} catch (\Throwable $th) {
    echo json_encode([
        "status" => "failed",
        "message" => "$th"
    ]);
}

?>