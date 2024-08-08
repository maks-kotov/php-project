const preloader = document.querySelector('#preloader') // preloader
const percents = document.querySelector('#percents') // проценты на preloader
const phpText = document.querySelector('#phpText') // текст echo php

        if(phpText.textContent.trim() === 'Вход...') {
        preloader.classList.remove('preloader-hide') // началась загрузка
                let perc = 0 
        
                // этот код срабатывает 100 раз сразу после закрытия modal
                let load = setInterval(() => { 
                    percents.textContent = perc // каждые 20мс значение % увеличивается на 1
                    perc++ 
                    if(perc >= 100) { // при достижении 100 - останавливается 
                        clearInterval(load) 
                    }
                }, 20);
                
                setTimeout(() => { // этот код срабатывает через 2 секунды после закрытия modal
                    
                preloader.classList.add('preloader-hide')
                }, 2000);
        }
    
    