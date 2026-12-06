import { cross, greaterParent, btnerror1, submitBtn, editbtn,errorname,errorScientifiquename,quantityerror,priceerror,categoryerror,expositionerror,wateringerror} from './CreateAddPOPUP.js'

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
    form.nom.classList.remove('hidden')
    form.nomscientifique.classList.remove('hidden')
    watering.classList.remove('hidden')
    exposition.classList.remove('hidden')
    errorname.textContent = ''
    errorScientifiquename.textContent = ''
    quantityerror.textContent = ''
    priceerror.textContent = ''
    categoryerror.textContent = ''
    expositionerror.textContent = ''
    wateringerror.textContent = ''
})
