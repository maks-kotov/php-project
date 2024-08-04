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
const signInLink = document.querySelector('#signInLink') // link SIGN IN
const signUpLink = document.querySelector('#signUpLink') // link SIGN UP

function addClassActive() { // удаляет класс active со всех элементов страницы и добавляет этот класс элементу в контексте которого была вызвана 
    const hasActiveEls = document.querySelectorAll('.active')
    for (const el of hasActiveEls) {
        el.classList.remove('active')
    }
    this.classList.add('active')

} 
function addAdditionalInputs() {
    const additionalInputs = document.getElementsByClassName('additionalInput')

    if(signUpLink.classList.contains('active')) {
        
        for (const input of additionalInputs) {
            input.classList.remove('hide');
        }
        
    }
    else {
        for (const input of additionalInputs) {
            input.classList.add('hide');
        }
    }
}

signInLink.addEventListener('click', addClassActive) // удаление и добавление класса active
signUpLink.addEventListener('click', addClassActive) // удаление и добавление класса active
signInLink.addEventListener('click', addAdditionalInputs) // удаление и добавление класса active
signUpLink.addEventListener('click', addAdditionalInputs) // удаление и добавление класса active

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



