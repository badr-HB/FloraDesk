const createproducts = (plant, container) => {
    const divParent = document.createElement('div')
    container.appendChild(divParent)
    divParent.classList.add('h-[600px]', 'w-full', 'bg-white', 'rounded-2xl')
    divParent.dataset.ref = `${plant.id}`
    const image = document.createElement('img')
    divParent.appendChild(image)
    image.classList.add('h-[60%]', 'w-full', 'rounded-tl-2xl', 'rounded-tr-2xl')
    image.src = `${plant.image}`
    image.alt = `photo`
    const divChild = document.createElement('div')
    divParent.appendChild(divChild)
    divChild.classList.add('py-2', 'px-3', 'space-y-2')
    const divChildFirst = document.createElement('div')
    divChild.appendChild(divChildFirst)
    divChildFirst.classList.add('flex', 'items-center', 'justify-between')
    const h1 = document.createElement('h1')
    divChildFirst.append(h1)
    h1.classList.add('font-semibold', 'text-[18px]')
    h1.textContent = `${plant.name}`
    const span1 = document.createElement('span')
    divChildFirst.appendChild(span1)
    span1.classList.add('py-1', 'px-2', 'rounded-xl', 'bg-green-200', 'text-green-500')
    if (plant.quantity > 4) {
        span1.classList.replace('bg-red-200', 'bg-green-200')
        span1.classList.replace('text-red-500', 'text-green-500')
        span1.textContent = `available`
    }
    else {
        span1.classList.replace('bg-green-200', 'bg-red-200')
        span1.classList.replace('text-green-500', 'text-red-500')
        span1.textContent = `Stock critique`
    }
    const p1 = document.createElement('p')
    divChild.appendChild(p1)
    p1.classList.add('font-black', 'text-[15px]', 'text-[#7C887E]')
    const span2 = document.createElement('span')
    p1.textContent = `${plant.exposition} | ${span2.textContent = `${plant.category}`}`
    const p2 = document.createElement('p')
    p2.classList.add('font-black', 'text-[15px]', 'text-[#7C887E]')
    divChild.appendChild(p2)
    p2.textContent = `scientific name : ${plant.scientificName}`
    const p3 = document.createElement('p')
    divChild.appendChild(p3)
    p3.classList.add('font-black', 'text-[15px]', 'text-[#7C887E]')
    p3.textContent = `watering? ${plant.watering}`
    const divChildSecond = document.createElement('div')
    divChild.appendChild(divChildSecond)
    divChildSecond.classList.add('flex', 'justify-evenly')
    const p4 = document.createElement('p')
    divChildSecond.appendChild(p4)
    p4.classList.add('font-bold', 'text-[15px]', 'text-blue-400')
    p4.textContent = `${plant.quantity} unites`
    const p5 = document.createElement('p')
    divChildSecond.appendChild(p5)
    p5.classList.add('font-bold', 'text-[14px]')
    p5.textContent = `${plant.price} dh`
    const divChildThird = document.createElement('div')
    divChild.appendChild(divChildThird)
    divChildThird.classList.add('flex', 'justify-between')
    const inputbtn1 = document.createElement('input')
    divChildThird.appendChild(inputbtn1)
    inputbtn1.type = 'button'
    inputbtn1.value = 'Modifier'
    inputbtn1.classList.add('rounded-xl', 'py-2', 'px-4', 'bg-[#21452F]', 'text-white', 'cursor-pointer','Modifier')
    const inputbtn2 = document.createElement('input')
    divChildThird.appendChild(inputbtn2)
    inputbtn2.type = 'button'
    inputbtn2.value = 'Supprimer'
    inputbtn2.classList.add('rounded-xl', 'py-2', 'px-4', 'bg-red-500', 'text-white', 'cursor-pointer','Supprimer')
}