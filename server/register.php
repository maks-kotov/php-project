<?php
require_once('connectDB.php');

$username = $_POST['username'];
$password = $_POST['password'];
$repeatPassword = $_POST['repeatPassword'];
$email = $_POST['email'];
$message = '<span style="color: green">Регистрация успешно завершена.</span><p>Переход на страницу аутентификации...</p>';
function redirect() {
    header('Refresh:2; url=../pages/modal.html');
    exit;
}

if(empty($username) || empty($password) || empty($repeatPassword) || empty($email)) {
    $message = 'Заполните все поля';
    echo "
        <div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
            $message
        </div>
        "; 
}
else {
    if($password != $repeatPassword) {
        $message = 'Пароли не совпадают';
        echo "
        <div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
            $message
        </div>
        ";
    }
    else {
        echo "
        <div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
            $message
        </div>
        ";
        $sql_request = "INSERT INTO `users` (username, password, email)
            VALUES ('$username', '$password', '$email')";
        if($conn->query($sql_request) === TRUE) {
            redirect();
        }
        else {
            echo 'Ошибка: ' . $conn->error;
        }
        
    }
}
?>







