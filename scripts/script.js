
const fetchdata = async (search) => {
    try {
        const data = await fetch('plants.json', { method: 'GET' })
        if (!data.ok) {
            console.log('fetch data failed status code ' + data.status);
        }
        const box = await data.json()
        if ((typeof search == "string") || search == "") {
            filterdata(box.plants)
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
        displayProducts(data)
        displayreferences(data)
        displayunites(data)
        DisplayPriceTotal(data)
        loadingScreen(true)
    })
    .catch((err) => {
        loadingScreen(false)
        console.log(err);
    })

