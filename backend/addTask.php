<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';

// Get JSON data from React
$data = json_decode(file_get_contents("php://input"), true);

// Check if data exists
if (!$data) {
    echo json_encode(["message" => "No data received"]);
    exit();
}

// Remove extra spaces
$title = trim($data['title']);

// Prevent empty task
if ($title == "") {
    echo json_encode(["message" => "Task cannot be empty"]);
    exit();
}

// Use status from React if provided, otherwise default to 'pending'
$status = isset($data['status']) ? $data['status'] : 'pending';

// Insert into database
$query = "INSERT INTO tasks (title, status) VALUES ('$title', '$status')";
$result = pg_query($conn, $query);

if ($result) {
    echo json_encode(["message" => "Task added successfully"]);
} else {
    echo json_encode(["message" => "Error adding task"]);
}
?>