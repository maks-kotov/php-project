<!DOCTYPE html>
    <html lang="ru">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Переход...</title>
        <link rel="stylesheet" href="../styles/style.css">
        <link rel="icon" href="../images/tree.ico">
    </head>
    <div id="preloader" class="preloader preloader-hide"> <!--PRELOADER-->
        <div class="preloader__loader">
            <div class="loadingio-spinner-rolling-2by998twmg8">
                <div class="ldio-yzaezf3dcmj">
                    <div></div>
                </div>
            </div>
            <span class="preloader__percents">
                <span id="percents">0</span>%
            </span>
        </div>
    </div>

<?php
    require_once('connectDB.php');
    $username = $_POST['username'];
    $password = $_POST['password'];
    $message = 'Вход...';

    function generateText($text) {
        return "
            <div id='phpText' style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -400%); font-weight: 700; font-size: 20px; font-family: Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif;'>
                $text
            </div>
            ";
    }
    function redirect() {
        header('Refresh: 2.4; url=../pages/test.html');
        // exit;
    }

    if(empty($username) || empty($password)) {
        $message = 'Заполните все поля';
        echo generateText($message);
    }
    else {
        $sql_request2 = "SELECT * FROM `users`
            WHERE `username` = '$username' AND `password` = '$password'";
        $result = $conn->query($sql_request2);
        if($result->num_rows > 0) {
            
            echo generateText($message);
            redirect();
        }
        else {
            $message = 'Пользователь не найден'; 
            echo generateText($message);
        }
    }
?>




    
    <body>
        <script src="../scripts/preloader.js"></script>
    </body>
    </html>


