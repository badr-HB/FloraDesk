import { plantsData } from "./script.js";
import { editFunction } from "./editproduct.js";
import { deletetheproduct } from "./deleteProduct.js";
import { stockData } from "./sorting.js";

const selectCategory = document.getElementById('ChooseCategory')
let filt = 0

export const callthese = (plants) => {
    container.innerHTML = ''
    displayProducts(plants)
    displayreferences(plants)
    displayunites(plants)
    DisplayPriceTotal(plants)
    editFunction()
    deletetheproduct(plants)
}

selectCategory.addEventListener('change', () => {
    if (selectCategory.value == "") {
        plantsData.splice(0)
        stockData.forEach((plant) => {
            plantsData.push(plant)
        })
        callthese(plantsData)
    }
    else {
        if (selectCategory.value == "Aromatique") {
            filt = stockData.filter((plant) => plant.category == "Aromatique")
            plantsData.splice(0)
            if (filt) {
                filt.forEach((plant) => {
                    plantsData.push(plant)
                })
            }
        }
        else if (selectCategory.value == "Plante d'intérieur") {
            filt = stockData.filter((plant) => plant.category == "Plante d'intérieur")
            plantsData.splice(0)
            if (filt) {
                filt.forEach((plant) => {
                    plantsData.push(plant)
                })
            }
        }
        else if (selectCategory.value == "Arbre fruitier") {
            filt = stockData.filter((plant) => plant.category == "Arbre fruitier")
            plantsData.splice(0)
            if (filt) {
                filt.forEach((plant) => {
                    plantsData.push(plant)
                })
            }
        }
        else if (selectCategory.value == "Succulente") {
            filt = stockData.filter((plant) => plant.category == "Succulente")
            plantsData.splice(0)
            if (filt) {
                filt.forEach((plant) => {
                    plantsData.push(plant)
                })
            }
        }
        else if (selectCategory.value == "Plante ornementale") {
            filt = stockData.filter((plant) => plant.category == "Plante ornementale")
            plantsData.splice(0)
            if (filt) {
                filt.forEach((plant) => {
                    plantsData.push(plant)
                })
            }
        }
        console.log(filt);
        
        callthese(plantsData)
    }
})
