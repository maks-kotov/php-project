



// наведение на logo
const logo_block = document.querySelector('#logo_block')
const gamepadIcon = document.querySelector('#gamepadIcon')
logo_block.addEventListener('mouseover', function() {
    gamepadIcon.classList.add('rotation')
});
logo_block.addEventListener('mouseout', function() {
        gamepadIcon.classList.remove('rotation')
});
// наведение на logo конец

//убрать 
    const menuList = document.querySelector('#menuList')
    menuList.classList.add('hide')
    logo_block.style.flexGrow = '0'
    logo_block.style.padding = '30px 0'
//убрать 
