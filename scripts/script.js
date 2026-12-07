export let plantsData = []
import { editFunction } from './editproduct.js'
import { filterdata } from './search&filter.js'
import { deletetheproduct } from './deleteProduct.js'
import { stock } from './sorting.js'

export const fetchdata = async (search) => {
    try {
        const data = await fetch('plants.json', { method: 'GET' })
        if (!data.ok) {
            console.log('fetch data failed status code ' + data.status);
        }
        const box = await data.json()
        if ((typeof search == "string") || search == "") {
            filterdata(plantsData)
        }
        else {
            return box.plants
        }

    }
    catch (err) {
        console.log(`you got a ${err}`);
    }
}


fetchdata()
    .then((data) => {
        data.forEach((plant) => {
            plantsData.push(plant)
        })
        displayProducts(plantsData)
        displayreferences(plantsData)
        displayunites(plantsData)
        DisplayPriceTotal(plantsData)
        editFunction()
        deletetheproduct(plantsData)
        loadingScreen(true)
        stock(plantsData)
    })
    .catch((err) => {
        loadingScreen(false)
        console.log(err);
    })