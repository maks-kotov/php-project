const buttonPlay = document.querySelector('#buttonPlay')
const menu = document.querySelector('#menu')
const footer = document.querySelector('#footer')
buttonPlay.addEventListener('click', function(event) {
    console.log('asdasa');
    
    event.preventDefault()
    buttonPlay.classList.add('hide')
    menu.classList.add('hide')
    footer.classList.add('hide')
})
