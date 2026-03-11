<?php

$conn = pg_connect("host=localhost dbname=task_manager user=postgres password=612");

if(!$conn){
    echo "Connection Failed";
}

?>