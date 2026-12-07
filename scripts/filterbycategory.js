import { plantsData } from "./script.js";
import { editFunction } from "./editproduct.js";
import { deletetheproduct } from "./deleteProduct.js";

const selectCategory = document.getElementById('ChooseCategory')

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
        callthese(plantsData)
    }
    else {
        let filterdata = 0
        if (selectCategory.value == "Aromatique") {
            filterdata = plantsData.filter((plant) => plant.category == "Aromatique")
        }
        else if (selectCategory.value == "Plante d'intérieur") {
            filterdata = plantsData.filter((plant) => plant.category == "Plante d'intérieur")
        }
        else if (selectCategory.value == "Arbre fruitier") {
            filterdata = plantsData.filter((plant) => plant.category == "Arbre fruitier")
        }
        else if (selectCategory.value == "Succulente") {
            filterdata = plantsData.filter((plant) => plant.category == "Succulente")
        }
        else if (selectCategory.value == "Plante ornementale") {
            filterdata = plantsData.filter((plant) => plant.category == "Plante ornementale")
        }
        callthese(filterdata)
    }
})
