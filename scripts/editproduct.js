import { greaterParent, editbtn, quantityerror, priceerror } from './CreateAddPOPUP.js'
import { deletetheproduct } from './deleteProduct.js';
import { plantsData } from './script.js'
import { stockData } from './sorting.js';
const form = document.getElementById('plantForm');
let holderID = 0
let listenerAdded = false

export const editFunction = () => {

    try {

        const Modifier = document.querySelectorAll('.Modifier')

        Modifier.forEach((edit) => {
            edit.addEventListener('click', (event) => {
                const id = event.currentTarget.parentElement.parentElement.parentElement.dataset.ref
                form.nom.classList.add('hidden')
                form.nomscientifique.classList.add('hidden')
                const watering = document.getElementById('water')
                watering.classList.add('hidden')
                const exposition = document.getElementById('exposition')
                exposition.classList.add('hidden')
                editbtn.classList.remove('hidden')
                greaterParent.classList.remove('hidden')
                holderID = id
            })
        })

        if (listenerAdded) return
        listenerAdded = true

        editbtn.addEventListener('click', (event) => {
            console.log(2);
            
            event.preventDefault()
            const searchForPlant = plantsData.find((plant) => plant.id == holderID)
            const searchForPlant2 = stockData.find((plant) => plant.id == holderID)
            const quantity = Number(form.quantity.value)
            const price = Number(form.prix.value)
            const category = document.getElementById('category')
            const findmeIndex = plantsData.indexOf(searchForPlant)
            const findmeIndex2 = stockData.indexOf(searchForPlant2)
            if (quantity >= 0) {
                quantityerror.textContent = ''
                plantsData[findmeIndex].quantity = quantity
                stockData[findmeIndex].quantity = quantity
            }
            else {
                quantityerror.textContent = 'nombre doit etre superrieur que 0'
                return
            }
            // 
            if (price >= 0) {
                priceerror.textContent = ''
                plantsData[findmeIndex].price = price
                stockData[findmeIndex].price = price
            }
            else {
                priceerror.textContent = 'nombre doit etre superrieur que 0'
                return
            }
            if (category.value != "") {
                plantsData[findmeIndex].category = category.value
                stockData[findmeIndex].category = category.value
            }
            container.innerHTML = ''
            displayProducts(plantsData)
            displayreferences(plantsData)
            displayunites(plantsData)
            DisplayPriceTotal(plantsData)
            editFunction()
            deletetheproduct(plantsData)
            form.reset()

        })

    }
    catch (err) {
        console.log(err);
    }
}

