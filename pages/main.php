<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport"
        content="width=device-width, initial-scale=1.0">
    <title>test</title>
    <link rel="stylesheet" href="../styles/hover.css">
    <link rel="stylesheet" href="../styles/style.css">
    <link rel="stylesheet" href="../styles/fontawesome.css">
    <link rel="icon" href="../images/tree.ico">
</head>

<body>
<nav class="menu" id="menu">
    <div class="menu__logo hide" id="logo_block">
        <a href="main.php" class="logo__link">
            <img id="gamepadIcon" src="../icons/gamepad-svgrepo-com.svg" alt="gamepad" class="icon-gamepad">
            <div class="menu__logo-block">
                <span class="menu__logo-text">сайт максона</span>
                <span class="menu__logo-text2">игры для дегенератов</span>
            </div>
        </a>
    </div>

    <ul id="menuList" class="menu__list">
        <a href="test.php" class="list__item black-theme"><li>тест</li></a>    
        <a href="snake.php" class="list__item black-theme"><li >змейка</li></a>
        <a href="dino.php" class="list__item black-theme"><li >динозаврик</li></a>
        <a href="index.php" id="exit" class="list__item black-theme"><li >Выйти</li></a>
    </ul>
</nav>
        
        
        

            
                
    
                
            

        <?php
                require_once('../blocks/aboutMe.php')
        ?>
    
        <?php
            require_once('../blocks/footer.php')
        ?>

    </div>

    <script src="https://kit.fontawesome.com/49f929a7dc.js" crossorigin="anonymous"></script>
    <script src="../scripts/main.js"></script>
</body>

</html>