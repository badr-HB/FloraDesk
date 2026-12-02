
const fetchdata = async () => {
    try {
        const data = await fetch('plants.json')
        if (!data.ok) {
            console.log('fetch data failed status code ' + data.status);
        }
        return data.json()
    }
    catch (err) {
        console.log(`you got a ${err}`);
    }
}
fetchdata().then((data) => {
    displayProducts(data.plants)
    displayreferences(data.plants)
    displayunites(data.plants)
    DisplayPriceTotal(data.plants)
    loadingScreen(true)
})



