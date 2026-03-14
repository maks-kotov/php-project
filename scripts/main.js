// при нажатии на 'сменить тему' будет происходить:
const changeThemeLink = document.querySelector('#changeThemeLink')
let currentColor = 0;

changeThemeLink.addEventListener('click', function (event) {
  event.preventDefault()
  const body = document.body
  const menuBackground = document.getElementById('menu')
  const buttons = document.getElementsByClassName('test__button') // кнопки
  const menuItems = document.getElementsByClassName('list__item') // элементы меню
  const footerLinks = document.getElementsByClassName('footer-link') // ссылки футера
  const aboutMeBackground = document.querySelector('#aboutMeBackground') //фон об авторе

  function changeTheme(body, menuBackground, menuItems, buttons, footerLinks, classRemove, classAdd, color) {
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
    aboutMeBackground.style.backgroundColor = color
    body.style.backgroundColor = color
    menuBackground.style.backgroundColor = color
  }

  if (String(currentColor)[String(currentColor).length - 1] === '0') {
    changeTheme(body, menuBackground, menuItems, buttons, footerLinks, 'black-theme', 'blue-theme', '#16246d')
  }
  else if (String(currentColor)[String(currentColor).length - 1] === '1') {
    changeTheme(body, menuBackground, menuItems, buttons, footerLinks, 'blue-theme', 'purple-theme', 'rebeccapurple')
  }
  else if (String(currentColor)[String(currentColor).length - 1] === '2') {
    changeTheme(body, menuBackground, menuItems, buttons, footerLinks, 'purple-theme', 'black-theme', '#000')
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
turnOnTrack.addEventListener('click', function (event) {
  const morgen = document.querySelector('.test__gif3')
  event.preventDefault()
  iconForward.classList.remove('hide')
  if (turnOnTrack.classList.contains('pause')) {
    sound.play()
    turnOnTrack.textContent = `вырубить тречок`
    morgen.style.bottom = '140px'
  }
  else {
    sound.pause()
    turnOnTrack.textContent = `врубить тречок`
    morgen.style.bottom = '800px'
  }
  turnOnTrack.classList.toggle('pause')
})
iconForward.addEventListener('click', function () {
  numOfTrack++
  if (numOfTrack === 5) {
    numOfTrack = 0;
  }
  sound.src = arrOfTracks[numOfTrack];
  sound.play()
})
// конец скрипта 'включить тркчок'
// об авторе
const aboutMe = document.querySelector('#aboutMe')
const numOfQuestionSpanFull = document.querySelector('#numOfQuestionSpanFull')
const aboutMeBlock = document.querySelector('#aboutMeBlock')
aboutMe.addEventListener('click', function (event) {
  event.preventDefault()
  aboutMe.style.display = 'none' // сразу после нажатия кнопка пропадает
  const fakeAboutMe = document.createElement('a') // неактивная кнопка на месте старой
  fakeAboutMe.text = 'об авторе'
  fakeAboutMe.classList.add('footer-link')
  fakeAboutMe.style.cursor = 'default'
  aboutMe.insertAdjacentElement('afterend', fakeAboutMe)
  const buttons = document.getElementsByClassName('test__button')
  const title = document.querySelector('#title')
  setTimeout(() => {
    fakeAboutMe.style.display = 'none'
    aboutMe.style.display = 'inline' // через секунду возвращается
    //сделано для того, чтобы нельзя было нажать кнопку в момент движения aboutMeBlock
  }, 1000);

  if (numOfQuestionSpanFull !== null) {
    numOfQuestionSpanFull.classList.toggle('hide')
  }
  if (title !== null) {
    title.classList.toggle('hide') //title - текст каждогоо вопроса (объявлена в test.js)
  }

  for (const button of buttons) {
    button.classList.toggle('hide')
  }
  /////////////////////////////////////////// начинается пизда
  if (aboutMeBlock.classList.contains('hide-block')) { // если элемент скрыт
    aboutMeBlock.classList.toggle('hide')
  }
  else { // если элемент виден
    setTimeout(() => {
      aboutMeBlock.classList.toggle('hide')
    }, 1000);

  }

  setTimeout(() => {
    aboutMeBlock.classList.toggle('hide-block')
  }, 10);

})
// об авторе конец скрипта
// наведение на logo
// const logo_block = document.querySelector('#logo_block')
// const gamepadIcon = document.querySelector('#gamepadIcon')
// logo_block.addEventListener('mouseover', function() {
//     gamepadIcon.classList.add('rotation')
// });
// logo_block.addEventListener('mouseout', function() {
//         gamepadIcon.classList.remove('rotation')
// });
// наведение на logo конец
// logo_block.classList.add('hide')
// const menuList = document.querySelector('#menuList')
// menuList.style.flexDirection = 'column'