// загрузка модального окна при запуске страницы
const myModal = document.querySelector('#myModal')

window.addEventListener('load', function() { 
    myModal.classList.add('open')
})
// загрузка модального окна при запуске страницы END

//=========================================================================================
//==========================работа с SIGN UP и SIGN IN=====================================
//=========================================================================================
const signInLink = document.querySelector('#signInLink') 
const signUpLink = document.querySelector('#signUpLink') 
const myForm = document.querySelector('#myForm')
const username = document.querySelector('#username') // инпут username
const password = document.querySelector('#password') // инпут password
const repeatPassword = document.querySelector('#repeatPassword')
const email = document.querySelector('#email')
const loginBtn = document.querySelector('#loginBtn') // кнопка login

function addClassActive() {  
    const hasActiveEls = document.querySelectorAll('.active')
    for (const el of hasActiveEls) {
        el.classList.remove('active')
    }
    this.classList.add('active')

} 
function addAdditionalElements() {
    const additionalInputs = document.getElementsByClassName('additionalInput')
    const keepMe = document.getElementById('keepMe');
    if(signUpLink.classList.contains('active')) {
        
        for (const input of additionalInputs) {
            input.classList.remove('hide');
        }
        keepMe.classList.add('hide');
    }
    else {
        for (const input of additionalInputs) {
            input.classList.add('hide');
        }
        keepMe.classList.remove('hide');
    }
}
function removeTextInput() {
    username.value = ''
    password.value = ''
    repeatPassword.value = ''
    email.value = ''
}
signInLink.addEventListener('click', addClassActive)  // при нажатии add .active
signUpLink.addEventListener('click', addClassActive) 
signInLink.addEventListener('click', addAdditionalElements) // добавить inputs и keepme
signUpLink.addEventListener('click', addAdditionalElements) 
signInLink.addEventListener('click', removeTextInput) // очистить inputs.value 
signUpLink.addEventListener('click', removeTextInput)
signInLink.addEventListener('click', function() { // поменять адрес формы
        myForm.action = '../server/login.php'; 
}) 
signUpLink.addEventListener('click', function() {
    myForm.action = '../server/register.php';
})
//=========================================================================================
//==========================работа с SIGN UP и SIGN IN  END================================
//=========================================================================================