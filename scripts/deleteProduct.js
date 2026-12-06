import { editFunction } from "./editproduct.js";

export const deletetheproduct = (plants) => {
    const deletebtns = document.querySelectorAll('.Supprimer');

    deletebtns.forEach((deletethis) => {
        deletethis.addEventListener('click', (event) => {
            const id = event.currentTarget.parentElement.parentElement.parentElement.dataset.ref
            const results = plants.find((plant) => plant.id == id)
            const index = plants.indexOf(results)
            plants.splice(index, 1)

            Swal.fire({
                title: "supprimer ce plant?",
                showDenyButton: true,
                confirmButtonText: "Oui",
            }).then((result) => {
                if (result.isConfirmed) Swal.fire(
                    "supprimer avec succes",
                    "",
                    "success",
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