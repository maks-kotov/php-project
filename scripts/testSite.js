const changeThemeLink = document.querySelector('#changeThemeLink')

// при нажатии на 'сменить тему' будет происходить:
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


