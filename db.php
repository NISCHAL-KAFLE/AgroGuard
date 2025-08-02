
<?php
$host = "localhost";
$db = "farmer";
$user = "root";
$pass = "";
$dbname ="farmer";

// Create connection
$conn = new mysqli($host, $user, $pass, $db);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}
?>
