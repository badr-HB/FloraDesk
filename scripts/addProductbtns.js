import { cross, greaterParent, btnerror1, submitBtn, editbtn } from './CreateAddPOPUP.js'

const add = document.getElementById('ajoute')

add.addEventListener('click', () => {
    greaterParent.classList.remove('hidden')
    submitBtn.classList.remove('hidden')
})

cross.addEventListener('click', () => {
    const form = document.getElementById('plantForm')
    const watering = document.getElementById('water')
    const exposition = document.getElementById('exposition')
    greaterParent.classList.add('hidden')
    btnerror1.textContent = ''
    submitBtn.classList.add('hidden')
    editbtn.classList.add('hidden')
    form.nom.disabled = false
    form.nomscientifique.disabled = false
    watering.classList.remove('hidden')
    exposition.classList.remove('hidden')
})
