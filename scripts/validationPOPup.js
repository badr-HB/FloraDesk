import { btnerror, errorname, errorScientifiquename, categoryerror, expositionerror, wateringerror, quantityerror, priceerror } from "./CreateAddPOPUP.js"

const container = document.getElementById('container')
const btnSubmitForm = document.getElementById('submit')
let countId = 121
btnSubmitForm.addEventListener('click', (event) => {
    event.preventDefault()
    try {
        const form = document.getElementById('plantForm');
        const nom = form.nom.value.trim()
        const scientifiquenom = form.nomscientifique.value.trim()
        const quantity = Number(form.quantity.value)
        const price = Number(form.prix.value)
        const watering = document.getElementById('water')
        const exposition = document.getElementById('exposition')
        const category = document.getElementById('category')


        if (/^[A-Za-z]+ ?[A-Za-z]*$/.test(nom) && nom.length >= 4) {
            errorname.textContent = ''
        }
        else {
            errorname.textContent = 'Minimum 4 caractères, sans chiffres ni caractères spéciaux'
        }
        // 
        if (/^[A-Za-z]+ ?[A-Za-z]*$/.test(scientifiquenom) && scientifiquenom.length >= 4) {
            errorScientifiquename.textContent = ''
        }
        else {
            errorScientifiquename.textContent = 'Minimum 4 caractères, sans chiffres ni caractères spéciaux'
        }
        // 
        if (quantity > 0) {
            quantityerror.textContent = ''
        }
        else {
            quantityerror.textContent = 'nombre doit etre superrieur que 0'
        }
        // 
        if (price >= 0) {
            priceerror.textContent = ''
        }
        else {
            priceerror.textContent = 'nombre doit etre superrieur que 0'
        }
        // 
        if (category.value != "") {
            categoryerror.textContent = ''
        }
        else {
            categoryerror.textContent = 'choisi une choix'
        }
        // 
        if (exposition.value != '') {
            expositionerror.textContent = ''
        }
        else {
            expositionerror.textContent = 'choisi une choix'
        }
        // 
        if (watering.value != "") {
            wateringerror.textContent = ''
        }
        else {
            wateringerror.textContent = 'choisi une choix'
        }
        // 


        if ((/^[A-Za-z]+ ?[A-Za-z]*$/.test(nom) && nom.length >= 4) && (/^[A-Za-z]+ ?[A-Za-z]*$/.test(scientifiquenom) && scientifiquenom.length >= 4) && quantity > 0 && price >= 0 && watering.value != "" && exposition.value != "" && category.value != "") {

            const searchFordouble = plantsData.find((plant) => {
                if (plant.name == nom) {
                    return true
                }
                else if (plant.scientificName == scientifiquenom) {
                    return true
                }
            })

            if (!searchFordouble) {
                plantsData.push({
                    id: `plt-${countId}`,
                    name: nom,
                    scientificName: scientifiquenom,
                    category: category.value,
                    exposition: exposition.value,
                    watering: watering.value,
                    quantity: quantity,
                    price: price,
                    image: "./images/cute-cartoon-potted-plant_53876-488375.png"
                })
                countId++
                container.innerHTML = ''
                displayProducts(plantsData)
                btnerror.textContent = 'plant ajouter avec success'
                category.value = ""
                exposition.value = ""
                watering.value = ""
                form.prix.value = ""
                form.quantity.value = ""
                form.nomscientifique.value = ""
                form.nom.value = ""
            }
            else {
                btnerror.textContent = 'Ce nom déjà existe'
            }
        }
    }
    catch (err) {
        console.log(err);
    }

})