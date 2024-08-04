<?php
require_once('connectDB.php');

$username = $_POST['username'];
$password = $_POST['password'];
$repeatPassword = $_POST['repeatPassword'];
$email = $_POST['email'];

echo 'имя: ' . $username . '<br>';
echo 'пароль: ' . $password . '<br>';
echo 'повтор пароля: ' . $repeatPassword . '<br>';
echo 'электронная почта: ' . $email . '<br>';