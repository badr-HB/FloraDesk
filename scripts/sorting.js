import { plantsData } from "./script.js";
import { callthese } from "./filterbycategory.js";

const selectSort = document.getElementById('ChooseSorting')


selectSort.addEventListener('change', () => {
    let box = []
    plantsData.forEach((plant) => {
        box.push(plant)
    })

    if (selectSort.value == "fromAtoZ") {
        box.sort((a, b) => {
            if (a.name > b.name) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(box)
    }
    else if (selectSort.value == "fromZtoA") {
        box.sort((a, b) => {
            if (a.name < b.name) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(box)
    }
    else if (selectSort.value == "croissant") {
        box.sort((a, b) => {
            if (a.price > b.price) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(box)
    }
    else if (selectSort.value == "decroissant") {
        box.sort((a, b) => {
            if (a.price < b.price) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(box)
    }
    else if (selectSort.value == "quantity") {
        box.sort((a, b) => {
            if (a.quantity < b.quantity) {
                return 1
            }
            else {
                return -1
            }
        })
        callthese(box)
    }
    console.log(box);

})