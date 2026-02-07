<?php 

include "../index.php";

try {
    $id       = $_GET["id"];
    $query    = "DELETE FROM notes WHERE id=$id";
    mysqli_query($conn, $query);

    echo "Data successfull to delete";
} catch (\Throwable $th) {
    echo $th;
}

?>