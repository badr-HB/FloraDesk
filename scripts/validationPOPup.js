const btnSubmitForm = document.getElementById('submit')
let countId = 121
btnSubmitForm.addEventListener('click', (event) => {
    event.preventDefault()
    try {
        const form = document.getElementById('plantForm');
        const nom = form.nom.value.trim()
        const scientifiquenom = form.nomscientifique.value.trim()
        const quantity = Number(form.quantity.value)
        const price = Number(form.prix.value)
        const watering = document.getElementById('water')
        const exposition = document.getElementById('exposition')
        const category = document.getElementById('category')
        const imagesource = "./images/cute-cartoon-potted-plant_53876-488375.png"

        if ((/^[A-Za-z]+ ?[A-Za-z]*$/.test(nom) && nom.length >= 4) && (/^[A-Za-z]+ ?[A-Za-z]*$/.test(scientifiquenom) && scientifiquenom.length >= 4) && quantity >= 0 && price >= 0 && watering.value != "" && exposition.value != "" && category.value != "") {
            plantsData.push({
                id: `plt-${countId}`,
                name: nom,
                scientificName: scientifiquenom,
                category: category.value,
                exposition: exposition.value,
                watering: watering.value,
                quantity: quantity,
                price: price,
                Image: imagesource
            })
            countId++
        }
        else{

        }
    }
    catch (err) {
        console.log(err);
    }
})