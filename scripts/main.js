const myModal = document.querySelector('#myModal')

window.addEventListener('load', function() { // загрузка модального окна при запуске страницы
    myModal.classList.add('open')
})


const signInLink = document.querySelector('#signInLink') // link SIGN IN
const signUpLink = document.querySelector('#signUpLink') // link SIGN UP

function addClassActive() { // удаляет класс active со всех элементов страницы и добавляет этот класс элементу в контексте которого была вызвана 
    const hasActiveEls = document.querySelectorAll('.active')
    for (const el of hasActiveEls) {
        el.classList.remove('active')
    }
    this.classList.add('active')

} 

signInLink.addEventListener('click', addClassActive) // удаление и добавление класса active
signUpLink.addEventListener('click', addClassActive) // удаление и добавление класса active


const username = document.querySelector('#username') // инпут username
const password = document.querySelector('#password') // инпут password
const loginBtn = document.querySelector('#loginBtn') // кнопка login

loginBtn.addEventListener('click', function() {
    if(username.value === 'maks' && password.value == '12345') {
        console.log('cool');
    }
})
