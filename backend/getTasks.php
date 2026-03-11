<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'db.php';

// Fetch all tasks ordered by ID ascending (oldest first)
$query = "SELECT * FROM tasks ORDER BY id ASC";
$result = pg_query($conn, $query);

$tasks = [];
while($row = pg_fetch_assoc($result)) {
    $tasks[] = $row;
}

echo json_encode($tasks);
?>