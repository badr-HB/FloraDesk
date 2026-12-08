const city = document.getElementById('SelectCity')
const getitems = JSON.parse(localStorage.getItem('ville'))

const GeoData = async (search) => {

    try {
        const data = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}&countryCode=MA&count=1`)
        if (!data.ok) {
            console.log("error while fetching geographie, code " + data.status)
        }

        const box = await data.json()
        return box.results[0]
    }
    catch (err) {
        console.log(err)
    }

}


const weatherData = async (latitude, longitude) => {

    try {
        const data = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation`)

        if (!data.ok) {
            console.log("error while fetching weather api, code " + data.status);
        }
        const box = await data.json()

        return box.current
    }
    catch (err) {
        console.log(err);
    }
}


city.addEventListener('change', () => {

    changeweatherdisplay()
})

const changeweatherdisplay = (item) => {

    const temp = document.getElementById('temp')
    const sky = document.getElementById('sky')
    const wind = document.getElementById('windspeed')
    const rain = document.getElementById('rain')
    const conseil = document.getElementById('conseil')

    if (city.value == "" && !item) {
        temp.textContent = '0°'
        wind.textContent = '0 km-h'
        sky.textContent = 'none'
        rain.textContent = '0 mm'
        conseil.textContent = ``
        return
    }
    else {
        let stock = 0
        if (item) {
            stock = item
        }
        else {
            stock = city.value
        }
        GeoData(stock).then((data) => {
            weatherData(data.latitude, data.longitude).then((weatherdata) => {
                const weatherCodes = {
                    0: "Ciel dégagé",
                    1: "Principalement dégagé",
                    2: "Partiellement nuageux",
                    3: "Couvert",
                    45: "Brouillard",
                    48: "Brouillard givrant",
                    51: "Bruine légère",
                    53: "Bruine modérée",
                    55: "Bruine dense",
                    61: "Pluie faible",
                    63: "Pluie modérée",
                    65: "Pluie forte",
                    71: "Faibles chutes de neige",
                    73: "Chutes de neige modérées",
                    75: "Fortes chutes de neige",
                    80: "Averses de pluie faibles",
                    81: "Averses de pluie modérées",
                    82: "Averses de pluie violentes",
                    95: "Orage",
                    96: "Orage avec grêle",
                    99: "Orage avec forte grêle"
                }

                if (weatherdata.precipitation != 0) {
                    conseil.textContent = `Il pourrait pleuvoir aujourd'hui. Prenez un parapluie et habillez-vous chaudement.`
                }
                if (weatherdata.temperature_2m <= 0 || weatherdata.temperature_2m >= 0 && weatherdata.temperature_2m <= 25) {
                    conseil.textContent = "Il fait très froid aujourd'hui, pensez à bien vous couvrir et à porter des vêtements chauds."
                }
                else if (weatherdata.temperature_2m > 25) {
                    conseil.textContent = "Il va faire chaud aujourd'hui, portez des vêtements légers et pensez à bien vous hydrater."
                }


                temp.textContent = `${weatherdata.temperature_2m}°`
                sky.textContent = `${weatherCodes[weatherdata.weather_code] || "unknown weather"}`
                wind.textContent = `${weatherdata.wind_speed_10m} km-h`
                rain.textContent = `${weatherdata.precipitation} mm`
                if (city.value != "") {
                    localStorage.setItem('ville', JSON.stringify(city.value))
                }
            })
        })
    }
}

if (getitems) {
    changeweatherdisplay(getitems)
}