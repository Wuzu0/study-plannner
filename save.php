<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $task = $_POST["task"];

    $file = fopen("tasks.txt", "a");
    fwrite($file, $task . "\n");
    fclose($file);

    echo "Task saved!";

}
?>
