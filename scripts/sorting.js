import { plantsData } from "./script.js";
import { callthese } from "./filterbycategory.js";

const selectSort = document.getElementById('ChooseSorting')

export let stockData = []
export const stock = (plants) => {
    plants.forEach((plant) => {
        stockData.push(plant)
    })
}
selectSort.addEventListener('change', () => {
    if (selectSort.value == "") {
        console.log("entered");
        plantsData.splice(0)
        stockData.forEach((element) => {
            plantsData.push(element)
        })
        callthese(plantsData)
    }
    else if (selectSort.value == "fromAtoZ") {
        plantsData.sort((a, b) => {
            if (a.name > b.name) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(plantsData)
    }
    else if (selectSort.value == "fromZtoA") {
        plantsData.sort((a, b) => {
            if (a.name < b.name) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(plantsData)
    }
    else if (selectSort.value == "croissant") {
        plantsData.sort((a, b) => {
            if (a.price > b.price) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(plantsData)
    }
    else if (selectSort.value == "decroissant") {
        plantsData.sort((a, b) => {
            if (a.price < b.price) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(plantsData)
    }
    else if (selectSort.value == "quantity") {
        plantsData.sort((a, b) => {
            if (a.quantity < b.quantity) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(plantsData)
    }
})