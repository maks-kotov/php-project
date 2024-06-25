//MODAL START (конец на 65 строке)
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


        function makeDiv(textContent) {
            let div = document.createElement('div')
            div.textContent = textContent
            div.style.position = 'absolute'
            div.style.top = '50%'
            div.style.left = '50%'
            div.style.transform = 'translate(-50%, -50%)'
            div.style.fontSize = '20px'
            div.id = 'keepLoginPassword'
            document.body.appendChild(div)
        }
        
        setTimeout(() => { // этот код срабатывает через 3 секунды после закрытия modal
            makeDiv('логин и пароль внесены в базу данных')
        }, 3000);

        setTimeout(() => { // этот код срабатывает через 5 секунд после закрытия modal
            
        window.open('./test.html', '_parent')
        }, 4000);
    }
})




// MODAL END

// АНИМАЦИИ И МУЗОН

