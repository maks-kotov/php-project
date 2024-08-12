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
            
            <div class="aboutMe hide hide-block" id="aboutMeBlock">
                <div class="aboutMe-background" id="aboutMeBackground">
                    по ночам я плачу, что выбрал профессию программист, ведь всю жизнь хотел быть <i>садоводом</i> <br> <br>
                    однажды когда мне было 15 лет я узнал про профессию программист и меня так скажем <i>'понесло не в ту степь'</i>.  я думал что буду рубить бабки со своего ноутбука лёжа на шизлонге перед морем, но реальность оказалась суровей. <br>
                    первым языком я начал изучать язык java, и только через 2 месяца узнал, что он не для сайтов :D <br><br>
                    потом я начал учить html, у меня начало получаться, но меня брало такое ощущение, что бабки я получу ещё не скоро.
                    в конце концов прошло полгода, я научился только верстать и тут мне говорят, что ещё нужен js если не хочешь оставаться верстальщиком. моя радость, что я выучил вёрстку угасла в тот же миг
                    <br><br>
                    я стал гуглить что такое js, мне сказали, что это язык программирования с динамической типизацией, но для меня это было равносильно тому, что мне открыто сказали, что я долбоёб. 
                    затем я уже начал учить js, и опять же отдаляясь от своей мечты всё дальше. <br><br> кода всё больше, дрочки всё больше, а моя мечта в тот момент для меня превратилась в невыполнимую. сначала я учил переменные, затем типы данных, узнал, что в js вместо int используют number, примерно понял, что такое динамическая типизация, потом прошёл несколько курсов, сделал свой гениальный проект с заметками и калькулятором: <br>
                    <img src="../images/заметки.jpg" alt="заметки" class="aboutMe__img">
                    <br>
                    тогда уже возомнил себя крутым веб разработчиком, но сравнив свой дезигн с другими понял, что всё ещё далёк от своей цели (впрочем как и сейчас) <br>
                    начал учить бутсрап для прокачки дизайна своих сайтов, учил его месяц, в итоге он мне ни разу не пригодился нах
                    <br><br>
                    потом прошёл курс на 502 урока по js и начал делать этот сайт. щас я здесь <br>
                    всем пока, с вами был я - масон, до новых встреч, удачи 
                </div>
            </div>
        </div>
    
        <?php
            require_once('../blocks/footer.php')
        ?>

    </div>




    <script src="https://kit.fontawesome.com/49f929a7dc.js" crossorigin="anonymous"></script>
    <script src="../scripts/test.js"></script>
    <script src="../scripts/testSite.js"></script>
</body>

</html>