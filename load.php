<?php
$file = fopen("tasks.txt", "r");

while(!feof($file)) {
    echo fgets($file) . "<br>";
}

fclose($file);
?>