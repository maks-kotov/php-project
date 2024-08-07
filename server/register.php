<?php
require_once('connectDB.php');

$username = $_POST['username'];
$password = $_POST['password'];
$repeatPassword = $_POST['repeatPassword'];
$email = $_POST['email'];



if(empty($username) || empty($password) || empty($repeatPassword) || empty($email)) {
    echo('Заполните все поля');
}
else {
    if($password != $repeatPassword) {
        echo 'Пароли не совпадают';
    }
    else {
        $sql_request = "INSERT INTO `users` (username, password, email)
            VALUES ('$username', '$password', '$email')";

        if($conn->query($sql_request) === TRUE) {
            echo 'Успешная регистрация';
        }
        else {
            echo 'Ошибка: ' . $conn->error;
        }
        
    }
}






