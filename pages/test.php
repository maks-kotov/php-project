<!DOCTYPE html>
<html lang="en">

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
    <span id="hello" class="hello">Привет</span>
    
    
    <div id="container" class="container hide">
    
        <?php
            require_once('../blocks/menu.php')
        ?>
        
        <div id="numOfQuestionSpanFull">вопрос номер <span id="numOfQuestion" class="numOfQuestion">1</span></div>
    <div class="test" id="test">
        
        

            <div class="test__container">
                <div class="test__question-block">
                    <span id="title" class="test__question">мой любимый жанр музыки</span>
                </div>
                
    
                <div class="test__buttons">
                    <a id="button1" href="#" class="button test__button hvr-shutter-in-vertical purple-theme">phonk</a>
                    <a id="button2" href="#" class="button test__button hvr-shutter-in-vertical purple-theme">detroit</a>
                    <a id="button3" href="#" class="button test__button hvr-shutter-in-vertical purple-theme">trap</a>
                </div>
            </div>

            <img src="../images/салют2 готовый.gif" alt="salut" class="test_gif2 gif">
            <!-- <img src="../images/morgenshtren.gif" alt="morg" class="test__gif3 gif"> -->
            <div class="author-block" id="author">
                <span>author:</span>
                <img src="../images/mason.jpg" alt="author" width="240px" height="135px">
            </div>
        </div>

        <?php
                require_once('../blocks/aboutMe.php')
        ?>
    
        <?php
            // require_once('../blocks/footer.php')
        ?>

    </div>




    <script src="https://kit.fontawesome.com/49f929a7dc.js" crossorigin="anonymous"></script>
    <script src="../scripts/test.js"></script>
    <script src="../scripts/testSite.js"></script>
</body>

</html>