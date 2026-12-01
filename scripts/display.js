
const displayProducts = (plants) => {
    const container = document.getElementById('container')
    let element = "";
    plants.forEach((plant) => {
        if (plant.quantity > 4) {
            element = '<span class="py-1 px-2 rounded-xl bg-green-200 text-green-500">available</span>'
        }
        else {
            element = '<span class="py-1 px-2 rounded-xl bg-red-200 text-red-500">Stock critique</span>'
        }
        container.innerHTML += `<div class="h-[600px] w-full bg-white rounded-2xl" data-ref="${plant.id}">
                <img src="${plant.image}" alt="photo"
                    class="h-[60%] w-full rounded-tl-2xl rounded-tr-2xl">
                <div class="py-2 px-3 space-y-2">
                    <div class="flex items-center justify-between">
                        <h1 class="font-semibold text-[18px]">${plant.name}</h1>
                        ${element}
                    </div>
                    <p class="font-black text-[15px] text-[#7C887E]">${plant.exposition} | <span>${plant.category}</span></p>
                    <p class="font-black text-[15px] text-[#7C887E]">scientific name : ${plant.scientificName}</p>
                    <p class="font-black text-[15px] text-[#7C887E]">watering? ${plant.watering}</p>
                    <div class="flex justify-evenly">
                        <p class="font-bold text-[15px] text-blue-400">${plant.quantity} unites</p>
                        <p class="font-bold text-[14px]">${plant.price} dh</p>
                    </div>
                    <div class="flex justify-between">
                        <input type="button" value="Modifier" class="rounded-xl py-2 px-4 bg-[#21452F] text-white" />
                        <input type="button" value="Supprimer" class="rounded-xl py-2 px-4 bg-red-500 text-white" />
                    </div>
                </div>
            </div>`
    })
}

const displayreferences = (data) => {
    const reference = document.querySelector('.ref')
    reference.textContent = `${data.length}`
}

const displayunites = (data) => {
    const unites_stock = document.querySelector('.unites')
    const total = data.reduce((now,next) => now+next.quantity ,0)
    unites_stock.textContent = `${total}`
}

const DisplayPriceTotal = (data) => {
    const prix = document.querySelector('.price')
    const total = data.reduce((now,next) => now+next.price ,0)
    prix.textContent = `${total} DH`
}