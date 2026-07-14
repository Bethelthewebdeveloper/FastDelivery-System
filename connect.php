<?php
$host = "localhost";
$username = "root"; 
$password = ""; 
$dbname = "fastdelivery_db";

$conn = mysqli_connect($host, $username, $password, $dbname);

if (!$conn) {
    die("Database Connection Broken: " . mysqli_connect_error());
}

// TEMPORARY TESTING MESSAGE
// echo "Connection Successful! Your PHP script is connected to the MySQL Console Database.";
// ?>