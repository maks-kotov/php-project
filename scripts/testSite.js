// при нажатии на 'сменить тему' будет происходить:
const changeThemeLink = document.querySelector('#changeThemeLink')

let currentColor = 0; 
changeThemeLink.addEventListener('click', function() {
    const menuItems = document.getElementsByClassName('list__item') // элементы меню
    const buttons = document.getElementsByClassName('test__button') // кнопки
    const footerLinks = document.getElementsByClassName('footer-link') // ссылки футера
    function changeTheme(menuItems, buttons, footerLinks, classRemove, classAdd, color) {
        for (const menuItem of menuItems) {
            menuItem.classList.remove(classRemove)
            menuItem.classList.add(classAdd)
        }
        for (const button of buttons) {
            button.classList.remove(classRemove)
            button.classList.add(classAdd)
        }
        for (const footerLink of footerLinks) {
            footerLink.style.color = color
        }
    }
    
    if(String(currentColor)[String(currentColor).length - 1] === '0') {
        changeTheme(menuItems, buttons, footerLinks, 'purple-theme', 'blue-theme', '#16246d')
    }
    else if(String(currentColor)[String(currentColor).length - 1] === '1') {
        changeTheme(menuItems, buttons, footerLinks, 'blue-theme', 'black-theme', '#000')
    }
    else if(String(currentColor)[String(currentColor).length - 1] === '2') {
        changeTheme(menuItems, buttons, footerLinks, 'black-theme', 'purple-theme', 'rebeccapurple')
        currentColor += 7
    }
    currentColor++;
})
// конец скрипта 'сменить тему'

//включить тречок:
const turnOnTrack = document.querySelector('#turnOnTrack')
const iconForward = document.querySelector('#iconForward')
const sound = new Audio()
let numOfTrack = 0;
const arrOfTracks = [
    '../audio/tracks/1долбоёб.mp3',
    '../audio/tracks/2легенда.mp3',
    '../audio/tracks/3проебался на хате.mp3',
    '../audio/tracks/4щас-будет-разьёб.mp3',
    '../audio/tracks/5орехто хмэль.mp3',

]
sound.src = arrOfTracks[numOfTrack];
iconForward.addEventListener('click', function() {
    numOfTrack++
    if(numOfTrack === 5) {
        numOfTrack = 0;
    }
    sound.src = arrOfTracks[numOfTrack];
    sound.play()
})


turnOnTrack.addEventListener('click', function() {
    iconForward.classList.remove('hide')
    if(turnOnTrack.classList.contains('pause')) {
        sound.play()
        turnOnTrack.textContent = `вырубить тречок`
    }
    else {
        sound.pause()
        turnOnTrack.textContent = `врубить тречок`
    }
    turnOnTrack.classList.toggle('pause')
})
