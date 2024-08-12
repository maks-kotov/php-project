const buttonPlay = document.querySelector('#buttonPlay')
buttonPlay.addEventListener('click', function(event) {
    const footer = document.querySelector('#footer')
    const logoBlock = document.querySelector('#logo_block')
    const menuList = document.querySelector('#menuList')
    event.preventDefault()
    logoBlock.style.zIndex = '-1';
    for (const element of menuList.children) {
        if(element.textContent !== 'Выйти') {
            element.style.zIndex = '-1'
        }        
    }
    // logoBlock.style.zIndex = '-1'
    buttonPlay.classList.add('hide')
    footer.classList.add('hide')
})
