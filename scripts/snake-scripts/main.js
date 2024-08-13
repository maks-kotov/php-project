// const buttonPlay = document.querySelector('#buttonPlay')
// кнопка играть
// buttonPlay.addEventListener('click', function(event) {
//     const footer = document.querySelector('#footer')
//     const logoBlock = document.querySelector('#logo_block')
//     const menuList = document.querySelector('#menuList')
//     event.preventDefault()
//     logoBlock.style.zIndex = '-1';
//     for (const element of menuList.children) {
//         if(element.textContent !== 'Выйти') {
//             element.style.zIndex = '-1'
//         }        
//     }
//     buttonPlay.classList.add('hide')
//     footer.classList.add('hide')
// })
// кнопка играть конец
// snake
let field = document.createElement('div')
document.body.appendChild(field)
field.classList.add('field')

for(let i = 0; i < 100; i++) {
    let exel = document.createElement('div')
    field.appendChild(exel)
    exel.classList.add('exel')
}
let exels = document.getElementsByClassName('exel')
let x = 0,
    y = 11
for(let i = 0; i < exels.length; i++) {
    if(x % 11 === 0) {
        x = 1;
        y--;
    }
    exels[i].setAttribute('posX', x)
    exels[i].setAttribute('posY', y)
    x++
}

function generateSnake() {
    let posX = Math.round(Math.random() * (10 - 3) + 3)
    let posY = Math.round(Math.random() * (10 - 1) + 1)
    return [posX, posY]
}
let cordinates = generateSnake()
let snakeBody = [
    document.querySelector(`[posX = "${cordinates[0]}"][posY = "${cordinates[1]}"]`),
    document.querySelector(`[posX = "${cordinates[0] - 1}"][posY = "${cordinates[1]}"]`),
    document.querySelector(`[posX = "${cordinates[0] - 2}"][posY = "${cordinates[1]}"]`)
]

for(let i = 0; i < snakeBody.length; i++) {
    snakeBody[i].classList.add('snakeBody')
}
snakeBody[0].classList.add('head')

let mouse;
function createMouse() {
    function generateMouse() {
        let posX = Math.round(Math.random() * (10 - 3) + 3)
        let posY = Math.round(Math.random() * (10 - 1) + 1)
        return [posX, posY]
    }
    let mouseCordinates = generateMouse()
    mouse = document.querySelector(`[posX = "${mouseCordinates[0]}"][posY = "${mouseCordinates[1]}"]`)

    while(mouse.classList.contains('snakeBody')) {
        let mouseCordinates = generateMouse()
        mouse = document.querySelector(`[posX = "${mouseCordinates[0]}"][posY = "${mouseCordinates[1]}"]`)
    }

    mouse.classList.add('mouse')
}
createMouse()

let direction = 'right'
let steps = false

let input = document.createElement('input')
document.body.appendChild(input)
input.style.cssText = `
    margin: auto;
    margin-top: 40px;
    font-size: 30px;
    display: block;
`
let score = 0
input.value = `Ваши очки: ${score}`
function move() {
    const snakeCordinations = [snakeBody[0].getAttribute('posX'), snakeBody[0].getAttribute('posY')]
    snakeBody[0].classList.remove('head')
    snakeBody[snakeBody.length - 1].classList.remove('snakeBody')
    snakeBody.pop()

    if(direction == 'right') {
        if(snakeCordinations[0] < 10) {
            snakeBody.unshift(document.querySelector(`[posX = "${+snakeCordinations[0] + 1}"][posY = "${snakeCordinations[1]}"]`))
        } else {
            snakeBody.unshift(document.querySelector(`[posX = "1"][posY = "${snakeCordinations[1]}"]`))
        }
    }
    else if(direction == 'left') {
        if(snakeCordinations[0] > 1) {
            snakeBody.unshift(document.querySelector(`[posX = "${+snakeCordinations[0] - 1}"][posY = "${snakeCordinations[1]}"]`))
        } else {
            snakeBody.unshift(document.querySelector(`[posX = "10"][posY = "${snakeCordinations[1]}"]`))
        }
    }
    else if(direction == 'up') {
        if(snakeCordinations[1] < 10) {
            snakeBody.unshift(document.querySelector(`[posX = "${snakeCordinations[0]}"][posY = "${+snakeCordinations[1] + 1}"]`))
        } else {
            snakeBody.unshift(document.querySelector(`[posX = "${snakeCordinations[0]}"][posY = "1"]`))
        }
    }
    else if(direction == 'down') {
        if(snakeCordinations[1] > 1) {
            snakeBody.unshift(document.querySelector(`[posX = "${snakeCordinations[0]}"][posY = "${snakeCordinations[1] - 1}"]`))
        } else {
            snakeBody.unshift(document.querySelector(`[posX = "${snakeCordinations[0]}"][posY = "10"]`))
        }
    }

    if(snakeBody[0].getAttribute('posX') == mouse.getAttribute('posX') && 
    snakeBody[0].getAttribute('posY') == mouse.getAttribute('posY')) {
        mouse.classList.remove('mouse')
        let a = snakeBody[snakeBody.length - 1].getAttribute('posX')
        let b = snakeBody[snakeBody.length - 1].getAttribute('posY')
        snakeBody.push(document.querySelector(`[posX = "${a}"][posY = "${b}"]`))
        createMouse()
        score++
        input.value = `Ваши очки: ${score}`
    }

    if(snakeBody[0].classList.contains('snakeBody')) {
        setTimeout(() => {
            alert(`Игра окончена, кол-во очков: ${score}`)
        }, 200);
        clearInterval(interval)
        snakeBody[0].style.background = 'url(../images/snake-images/кот-орёт.jpg) center no-repeat'
        snakeBody[0].style.backgroundSize = 'cover'
    }

    snakeBody[0].classList.add('head')
    for(let i = 0; i < snakeBody.length; i++) {
        snakeBody[i].classList.add('snakeBody')
    }
    steps = true
} 
let interval = setInterval(move, 300)

window.addEventListener('keydown', function(event) {
    if(steps === true) {
        if(event.keyCode == 37 && direction !== 'right') {
            direction = 'left'
            steps = false
        }
        else if(event.keyCode == 38 && direction !== 'down') {
            direction = 'up'
            steps = false
        }
        else if(event.keyCode == 39 && direction !== 'left') {
            direction = 'right'
            steps = false
        }
        else if(event.keyCode == 40 && direction !== 'up') {
            direction = 'down'
            steps = false
        }
    }
})
//snake enddddddddddddddddddddddddddddddd