const buttons = document.querySelectorAll('.test__button') // получил кнопки
const numOfQuestionSpan = document.querySelector('#numOfQuestion') // номер вопроса
const title = document.querySelector('#title')
const button1 = document.querySelector('#button1')
const button2 = document.querySelector('#button2')
const button3 = document.querySelector('#button3')
const hello = document.querySelector('#hello')
const fullSpan = document.querySelector('#numOfQuestionSpanFull')
const author = document.querySelector('#author')

// hello.style.opacity = '1'

// setTimeout(() => {
    // hello.style.opacity = '0'
// }, 2000);

// setTimeout(() => {
    // hello.style.opacity = '1'
    // hello.textContent = "Пройди тест 'насколько ты меня знаешь'"
// }, 3500);

// setTimeout(() => {
    // hello.style.opacity = '0'
        // document.querySelector('#container').classList.remove('hide')
// }, 5500);

// setTimeout(() => {
    // hello.style.display = 'none'
        // document.querySelector('#container').classList.add('show')
    // document.querySelector('.test__question').style.marginTop = '0'
// }, 7500); 


const myClick = new Audio()
myClick.src = '../audio/click.mp3'

let answers = [] // будет массив объектов

let countOfCorrectlyAnswers = 0 // тут будет кол-во правильно отвеченных вопросов


for(let i = 0; i < buttons.length; i++) {
    
    buttons[i].addEventListener('click', function() {

        this.blur() // снимает фокус при нажатии
        myClick.play()

// запись ответа в массив answers
        let answer = {}
        let questionNum =  +numOfQuestionSpan.textContent
        answer.numOfQuestion = questionNum
        answer.answerValue = this.textContent
        answers.push(answer)


// замена .textContent и numOfQuestion
    if(answer.numOfQuestion === 1) {
        changeContent('Мои любимые исполнители', 'dekma, dmtboy, scarlxrd', 'rizza, Scally Milano, uglystephan', 'якоръ, dmtboy, stuff', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 2) {
        changeContent('Какой мой любимый цвет?', 'чёрный', 'жёлтый', 'белый', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 3) {
        changeContent('Что я больше предпочту поделать', 'сидеть дома в компе', 'гулять с друзьями', 'не знаю', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 4) {
        changeContent('Как ты думаешь, сколько времени у меня ушло на этот сайт?', '14 дней', '30 дней', '60 дней', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 5) {
        changeContent('Моя любимая игра', 'wormix', 'dota', 'mobile legends', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 6) {
        changeContent('С какого года я делаю музыку?', 'с 2022', 'с 2021', 'с 2023', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 7) {
        changeContent('С какого года делаю сайты?', 'с 2021', 'с 2022', 'с 2023', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 8) {
        changeContent('Что я люблю больше', 'мультики', 'фильмы', 'сериаллы', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 9) {
        changeContent('Какой у меня телефон?', 'iphone 6', 'xiaomi note 10', 'iphone 7', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 10) {
        changeContent('Какой у меня комп?', 'acer', 'asus', 'mac', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 11) {
        changeContent('В каком я классе?', 'ни в каком', '10', '11', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 12) {
        changeContent('На каком я курсе?', '1', '2', '3', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 13) {
        changeContent('В каком жанре я делаю треки?', 'detroit', 'flint', 'detroit && flint', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 14) {
        changeContent('И последний вопрос, какие мои самые нелюбимые артисты?', 'instasamka', 'toxi$ && obladaet', 'они все хуесосы', 
        questionNum + 1)
    }
    if(answer.numOfQuestion === 15) {
            fullSpan.style.display = 'none'

            author.style.bottom = '10%'
            setTimeout(() => {
                author.style.left = '60%'
            }, 1000);

        checkCorrectlessOfAnswer(answers[0].answerValue, 'detroit')
        checkCorrectlessOfAnswer(answers[1].answerValue, 'rizza, Scally Milano, uglystephan')
        checkCorrectlessOfAnswer(answers[2].answerValue, 'жёлтый')
        checkCorrectlessOfAnswer(answers[3].answerValue, 'сидеть дома в компе')
        checkCorrectlessOfAnswer(answers[4].answerValue, '60 дней')
        checkCorrectlessOfAnswer(answers[5].answerValue, 'mobile legends')
        checkCorrectlessOfAnswer(answers[6].answerValue, 'с 2021')
        checkCorrectlessOfAnswer(answers[7].answerValue, 'с 2022')
        checkCorrectlessOfAnswer(answers[8].answerValue, 'мультики')
        checkCorrectlessOfAnswer(answers[9].answerValue, 'iphone 7')
        checkCorrectlessOfAnswer(answers[10].answerValue, 'acer')
        checkCorrectlessOfAnswer(answers[11].answerValue, 'ни в каком')
        checkCorrectlessOfAnswer(answers[12].answerValue, '2')
        checkCorrectlessOfAnswer(answers[13].answerValue, 'detroit && flint')
        checkCorrectlessOfAnswer(answers[14].answerValue, 'они все хуесосы')
        if(+countOfCorrectlyAnswers.toFixed(0) !== 99) {
            changeContent(`Поздравляю, вы знаете меня на ${countOfCorrectlyAnswers.toFixed(0)}%`, '', '', '', questionNum)
        }
        else {
        changeContent(`Поздравляю, вы знаете меня на 100%`, '', '', '', questionNum + 1)
        }
        
            for (const button of buttons) {
                button.style.display = 'none'
            }
        
    }
    })
}

function changeContent(titleText, button1Text, button2Text, button3Text, numOfQuestionSpanText) {
    title.style.opacity = '0'
    setTimeout(() => {
        title.textContent = titleText
        title.style.opacity = '1'
    }, 500);

    button1.style.opacity = '0'
    setTimeout(() => {
        button1.textContent = button1Text
        button1.style.opacity = '1'
    }, 500);

    button2.style.opacity = '0'
    setTimeout(() => {
        button2.textContent = button2Text
        button2.style.opacity = '1'
    }, 500);
    
    
    button3.style.opacity = '0'
    setTimeout(() => {
        button3.textContent = button3Text
        button3.style.opacity = '1'
    }, 500);

    numOfQuestionSpan.style.opacity = '0'
    setTimeout(() => {
        numOfQuestionSpan.textContent = numOfQuestionSpanText
        numOfQuestionSpan.style.opacity = '1'
    }, 500);
}
function checkCorrectlessOfAnswer(answerValue, answer) {
    if(answerValue === answer) {
        countOfCorrectlyAnswers = countOfCorrectlyAnswers + 6.6
    }
}



