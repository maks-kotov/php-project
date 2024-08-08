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
            menuItem.classList.add('green-theme')
        }
        for (const button of buttons) {
            button.classList.add('green-theme')
        }
        for (const footerLink of footerLinks) {
            footerLink.style.color = '#2e7d32'
        }
    }
    currentColor++;
})