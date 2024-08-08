<?php
require_once('connectDB.php');
$username = $_POST['username'];
$password = $_POST['password'];
$message = 'Вход...';
function redirect() {
    header('Refresh:2; url=../pages/test.html');
    exit;
}

if(empty($username) || empty($password)) {
    $message = 'Заполните все поля';
    echo"
        <div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
            $message
        </div>
        ";
}
else {
    $sql_request2 = "SELECT * FROM `users`
        WHERE `username` = '$username' AND `password` = '$password'";
    $result = $conn->query($sql_request2);
    if($result->num_rows > 0) {
        // while($row = $result->fetch_assoc()) {
        //     echo 'Добро пожаловать, ' . $row['username'] . '!';
        // }
        echo"
        <div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
            $message
        </div>
        ";
        redirect();
    }
    else {
        $message = 'Пользователь не найден'; 
        echo"
        <div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
            $message
        </div>
        ";
    }
}