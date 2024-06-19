const body = document.querySelector('body')
const modal = document.querySelector('.modal')

window.addEventListener('load', function() {

    body.classList.add('modal-open')
    body.style.overflow = 'hidden'
    body.style.paddingRight = '0px'

    modal.classList.add('show')
    modal.removeAttribute('aria-hidden')
    modal.setAttribute('aria-modal', 'true')
    modal.setAttribute('role', 'dialog')
    modal.style.display = 'block'
})