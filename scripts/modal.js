//MODAL START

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

signInLink.addEventListener('click', addClassActive) 
signUpLink.addEventListener('click', addClassActive) 
signInLink.addEventListener('click', addAdditionalElements) 
signUpLink.addEventListener('click', addAdditionalElements) 

//=========================================================================================
//==========================работа с SIGN UP и SIGN IN  END================================
//=========================================================================================

const username = document.querySelector('#username') // инпут username
const password = document.querySelector('#password') // инпут password
const loginBtn = document.querySelector('#loginBtn') // кнопка login
const preloader = document.querySelector('#preloader') // preloader
const percents = document.querySelector('#percents') // проценты на preloader


//при клике на кнопку закрывается modal, происходит загрузка и разворачивается контент
loginBtn.addEventListener('click', function() {
    //если активна кнопка 'SIGN IN', корректны значения username и password, то код сработает
    if(
    signInLink.classList.contains('active') && 
    username.value === 'maks' && 
    password.value == '12345') {
        
        myModal.classList.remove('open') // если пароль и логин есть в базе данных, закрываем окно и приступаем к тесту
        myModal.classList.add('hide')


        preloader.classList.remove('preloader-hide') // началась загрузка
        let perc = 0 

        // этот код срабатывает 100 раз сразу после закрытия modal
        let load = setInterval(() => { 
            percents.textContent = perc // каждые 20мс значение % увеличивается на 1
            perc++ 
            if(perc >= 100) { // при достижении 100 - останавливается 
                clearInterval(load) 
            }
        }, 20);
        
        setTimeout(() => { // этот код срабатывает через 2 секунды после закрытия modal
            
        preloader.classList.add('preloader-hide')
        }, 2000);

        setTimeout(() => { // этот код срабатывает через 5 секунд после закрытия modal
            
        window.open('./test.html', '_parent')
        }, 2000);
    }
})




// MODAL END



