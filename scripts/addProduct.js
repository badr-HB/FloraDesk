import { cross, greaterParent } from './CreateAddPOPUP.js'

const add = document.getElementById('ajoute')

add.addEventListener('click', () => {
    greaterParent.classList.remove('hidden')
})

cross.addEventListener('click', () => {
    greaterParent.classList.add('hidden')
})
