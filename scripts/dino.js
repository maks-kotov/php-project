const logoBlock = document.querySelector('#logo_block')
    const menuList = document.querySelector('#menuList')
    logoBlock.style.zIndex = '-1';
    for (const element of menuList.children) {
        if(element.textContent !== 'Выйти') {
            element.style.zIndex = '-1'
        }        
    }
    
const dino = document.querySelector('#dino')
const cactus = document.querySelector('#cactus')
document.addEventListener('keydown', function(event) {
    jump()
})
function jump() {
    if(!dino.classList.contains('jump')) {
        dino.classList.add('jump')
    }
    setTimeout(() => {
        dino.classList.remove('jump')
    }, 300);
}
// let countLoses = 0;
// let isAlive = setInterval(() => {
//     let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue('top'))
//     let cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue('left'))
//     if(cactusLeft < 50 && cactusLeft > 0 && dinoTop >= 140) {
//         console.log(countLoses);
//     }
// }, 10);