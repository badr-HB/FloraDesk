const searchbar = document.getElementById("SubmitSearch")
const container = document.getElementById('container')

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
    const box = await fetchdata()
    searchload.classList.replace('flex', 'hidden')
    displayProducts(box)

}

searchbar.addEventListener('keyup', () => {
    fetchdata(searchbar.value)
    if (searchbar.value == "") {
        clearPage()
    }

})
searchbar.addEventListener('search', () => {
    clearPage()
})

const filterdata = (data) => {
    try {
        const FilteredData = data.filter((plant) => {
            if (searchbar.value == plant.name) {
                return plant.name
            }
            else if (searchbar.value == plant.scientificName) {
                return plant.scientificName
            }
        })

        if (FilteredData.length != 0) {
            container.innerHTML = ""
            displayProducts(FilteredData)
        }
        else {
            return
        }
    }
    catch (err) {
        console.log(err);
    }
}