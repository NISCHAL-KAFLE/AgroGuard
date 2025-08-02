<?php
include 'db.php';

// Get form data
$fullname = $_POST['fullname'];
$email = $_POST['email'];
$password = $_POST['password'];
$confirmPassword = $_POST['confirmPassword'];

// Check if passwords match
if ($password !== $confirmPassword) {
    die(" Passwords do not match!");
}

// Hash the password securely
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Insert into database
$sql = "INSERT INTO users (username, email, password) VALUES ('$fullname', '$email', '$hashedPassword')";

if ($conn->query($sql) === TRUE) {
    echo " Registration successful! <a href='login.html'>Login here</a>";
} else {
    echo " Error: " . $conn->error;
}

$conn->close();
?>
