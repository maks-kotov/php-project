const changeThemeLink = document.querySelector('#changeThemeLink')

// при нажатии на 'сменить тему' будет происходить:
let currentColor = 0;
changeThemeLink.addEventListener('click', function() {
    const menuItems = document.getElementsByClassName('list__item') // элементы меню
    const buttons = document.getElementsByClassName('test__button') // кнопки
    const footerLinks = document.getElementsByClassName('footer-link') // ссылки футера

    //если последний символ переменной равен 0, то цвет будет зелёным
    if(String(currentColor)[String(currentColor).length - 1] === '0') {
        for (const menuItem of menuItems) {
            menuItem.classList.remove('purple-theme')
            menuItem.classList.add('blue-theme')
        }
        for (const button of buttons) {
            button.classList.remove('purple-theme')
            button.classList.add('blue-theme')
        }
        for (const footerLink of footerLinks) {
            footerLink.style.color = '#16246d'
        }
    }
    else if(String(currentColor)[String(currentColor).length - 1] === '1') {
        for (const menuItem of menuItems) {
            menuItem.classList.remove('blue-theme')
            menuItem.classList.add('black-theme')
        }
        for (const button of buttons) {
            button.classList.remove('blue-theme')
            button.classList.add('black-theme')
        }
        for (const footerLink of footerLinks) {
            footerLink.style.color = '#000'
        }
    }
    else if(String(currentColor)[String(currentColor).length - 1] === '2') {
        for (const menuItem of menuItems) {
            menuItem.classList.remove('black-theme')
            menuItem.classList.add('purple-theme')
        }
        for (const button of buttons) {
            button.classList.remove('black-theme')
            button.classList.add('purple-theme')
        }
        for (const footerLink of footerLinks) {
            footerLink.style.color = 'rebeccapurple'
        }
        currentColor += 7
    }
        console.log(currentColor);
        
    
    currentColor++;
})