<?php
require_once('connectDB.php');
$username = $_POST['username'];
$password = $_POST['password'];

if(empty($username) || empty($password)) {
    echo 'Заполните все поля';
}
else {
    $sql_request2 = "SELECT * FROM `users`
        WHERE `username` = '$username' AND `password` = '$password'";
    $result = $conn->query($sql_request2);
    if($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            echo 'Добро пожаловать, ' . $row['username'] . '!';
        }
    }
    else {
        echo 'Пользователь не найден'; 
    }
}