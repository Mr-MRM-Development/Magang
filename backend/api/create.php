<?php 

include "../index.php";

try {
    $username = $_GET["username"];
    $category = $_GET["category"];
    $note     = $_GET["note"];
    $query    = "INSERT INTO notes (username, category, note) VALUES ('$username', '$category', '$note')";
    mysqli_query($conn, $query);

    echo "Data successfull to insert";
} catch (\Throwable $th) {
    echo $th;
}

?>