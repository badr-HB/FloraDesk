import { fetchdata, plantsData } from './script.js'
import { editFunction } from './editproduct.js'
import { deletetheproduct } from './deleteProduct.js'
const searchbar = document.getElementById("SubmitSearch")
let showMessage = true

const clearPage = async () => {

    container.innerHTML = `<div id="search-load" class="col-span-full h-[300px] bg-[#E8F1E7] flex justify-center items-center">
                <span style="--test:1" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:2" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:3" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:4" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:5" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:6" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:7" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:8" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:9" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:10" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:11" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:12" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:13" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:14" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:15" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
                <span style="--test:16" class="w-3 h-3 bg-[#21452F] rounded-[50%] load absolute"></span>
            </div>`
    const searchload = document.getElementById('search-load')
    const box = plantsData
    searchload.classList.replace('flex', 'hidden')
    displayProducts(box)
}

searchbar.addEventListener('keyup', () => {
    fetchdata(searchbar.value)
    if (searchbar.value == "") {
        clearPage()
        showMessage = false
    }

})
searchbar.addEventListener('search', () => {
    clearPage()
    showMessage = false
})

export const filterdata = (data) => {
    let temporaryData = []
    try {
        data.forEach((plant) => {
            if (plant.name.toUpperCase().trim().includes(searchbar.value.toUpperCase().trim())) {
                showMessage = false
                temporaryData.push(plant)
            }
        })


        if (!showMessage && temporaryData.length != 0) {
            container.innerHTML = ''
            showMessage = true
            displayProducts(temporaryData)
            editFunction()
            deletetheproduct(data)
        }
        else {
            container.innerHTML = "<p class='text-center text-2xl font-semibold col-span-full'>produit introuvable</p>"
        }

    }
    catch (err) {
        console.log(err);
    }
}