<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbNM = "magang";

$conn = new mysqli($host, $user, $pass, $dbNM);

if ($conn->connect_error) {
    die("Connection Shutdown");
} else {
    // echo "Connection Success";
}
?>