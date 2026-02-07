<?php
include "../index.php";

$query = "SELECT * FROM notes";
$data  = mysqli_query($conn, $query);

$mainData = [];

while ($row = mysqli_fetch_assoc($data)) {
    array_push($mainData, $row);
}

echo json_encode($mainData);

?>