const container = document.getElementById('container')

const displayProductsSingly = (plant) => {
    createproducts(plant, container)
}


const displayProducts = (plants) => {

    try {
        plants.forEach((plant) => {
            createproducts(plant, container)
        })

    }
    catch (err) {
        console.log(err);

    }
}

const displayreferences = (data) => {
    const reference = document.getElementById('ref')
    reference.textContent = `${data.length}`
}

const displayunites = (data) => {
    const unites_stock = document.getElementById('unites')
    const total = data.reduce((now, next) => now + next.quantity, 0)
    unites_stock.textContent = `${total}`
}

const DisplayPriceTotal = (data) => {
    const prix = document.getElementById('price')
    const total = data.reduce((now, next) => now + (next.price * next.quantity), 0)
    prix.textContent = `${total} DH`
}

const showDay = () => {
    const date = document.getElementById('day')
    const week = new Date().toLocaleString('fr', { weekday: 'long' })
    const day = new Date().toLocaleString('fr', { day: "2-digit" })
    const month = new Date().toLocaleString('fr', { month: 'long' })
    const year = new Date().toLocaleString('fr', { year: 'numeric' })

    date.textContent = `${week} ${day} ${month} ${year}`
}
showDay()

