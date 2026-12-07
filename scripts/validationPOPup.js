import { btnerror1 } from "./CreateAddPOPUP.js"
import { plantsData } from "./script.js"
import { validate } from './validationfunction.js'
import { editFunction } from "./editproduct.js"
import { deletetheproduct } from "./deleteProduct.js"
import { stockData } from "./sorting.js"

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
        const box = validate(nom, scientifiquenom, quantity, price, watering, exposition, category)

        if (box) {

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
                stockData.push({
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
                displayreferences(plantsData)
                displayunites(plantsData)
                DisplayPriceTotal(plantsData)
                editFunction()
                deletetheproduct(plantsData)
                btnerror1.textContent = 'plant ajouter avec success'
                btnerror1.classList.replace('text-red-500', 'text-green-500')
                form.reset()
            }
            else {
                btnerror1.textContent = 'Ce nom déjà existe'
                btnerror1.classList.replace('text-green-500', 'text-red-500')
            }
        }
    }
    catch (err) {
        console.log(err);
    }

})
