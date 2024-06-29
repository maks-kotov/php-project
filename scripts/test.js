const buttons = document.querySelectorAll('.test__button') // получил кнопки
const numOfQuestionSpan = document.querySelector('#numOfQuestion') // номер вопроса
const title = document.querySelector('#title')
const button1 = document.querySelector('#button1')
const button2 = document.querySelector('#button2')
const button3 = document.querySelector('#button3')

const myClick = new Audio()
myClick.src = '../audio/click.mp3'
const mySong = new Audio()
mySong.src = '../audio/slajidi.mp3'

    // mySong.play()


let answers = [] // будет массив объектов
for(let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function() {

        this.blur() // снимает фокус при нажатии
        myClick.play()

// запись ответа в массив answers start
        let answer = {}
        let questionNum =  +numOfQuestionSpan.textContent
        answer.numOfQuestion = questionNum
        answer.answerValue = this.textContent
        answers.push(answer)


// замена .textContent и numOfQuestion start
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
        changeContent('Поздравляю, вы знаете меня на undefined%', '', '', '', 
        questionNum + 1)
    }


    })
}

function changeContent(titleText, button1Text, button2Text, button3Text, numOfQuestionSpanText) {
    title.textContent = titleText
    button1.textContent = button1Text
    button2.textContent = button2Text
    button3.textContent = button3Text
    numOfQuestionSpan.textContent = numOfQuestionSpanText
}
