import { editFunction } from "./editproduct.js";
import { stockData } from "./sorting.js";

export const deletetheproduct = (plants) => {
    const deletebtns = document.querySelectorAll('.Supprimer');

    deletebtns.forEach((deletethis) => {
        deletethis.addEventListener('click', (event) => {

            const id = event.currentTarget.parentElement.parentElement.parentElement.dataset.ref
            const results = plants.find((plant) => plant.id == id)
            const results2 = stockData.find((plant) => plant.id == id)
            const index = plants.indexOf(results)
            const index2 = stockData.indexOf(results2)

            Swal.fire({
                title: "supprimer ce plant?",
                showDenyButton: true,
                confirmButtonText: "Oui",
            }).then((result) => {
                if (result.isConfirmed) Swal.fire(
                    "supprimer avec succes",
                    "",
                    "success",
                    plants.splice(index, 1),
                    stockData.splice(index2, 1),
                    container.innerHTML = '',
                    displayProducts(plants),
                    displayreferences(plants),
                    displayunites(plants),
                    DisplayPriceTotal(plants),
                    deletetheproduct(plants),
                    editFunction(),
                );
            });
        })
    })
}