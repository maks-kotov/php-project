const buttons = document.querySelectorAll('.test__button') // получил кнопки
const numOfQuestionSpan = document.querySelector('#numOfQuestion') // номер вопроса
const title = document.querySelector('#title')
const button1 = document.querySelector('#button1')
const button2 = document.querySelector('#button2')
const button3 = document.querySelector('#button3')

let answers = [] // будет массив объектов
for(let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function() {

// запись ответа в массив answers start
        let answer = {}
        let questionNum =  +numOfQuestionSpan.textContent
        answer.numOfQuestion = questionNum
        answer.answerValue = this.textContent
        answers.push(answer)


// замена .textContent и numOfQuestion start

    changeContent('Что самое главное в треке?', 'басы', 'мелодия', 'читка', 
    questionNum + 1)

    console.log(answers);

    
    })
}

function changeContent(titleText, button1Text, button2Text, button3Text, numOfQuestionSpanText) {
    title.textContent = titleText
    button1.textContent = button1Text
    button2.textContent = button2Text
    button3.textContent = button3Text
    numOfQuestionSpan.textContent = numOfQuestionSpanText
}
