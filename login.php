<?php
include 'db.php';

$username = $_POST['username'];
$password = $_POST['password'];

// Check by username OR email
$sql = "SELECT * FROM users WHERE username = '$username' OR email = '$username'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    
    if (password_verify($password, $row['password'])) {
        echo " Login successful! <a href='index.html'>Go to Home</a>";
    } else {
        echo " Incorrect password!";
    }
} else {
    echo " User not found!";
}
$conn->close();
?>

