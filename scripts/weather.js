const city = document.getElementById('SelectCity')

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
    const temp = document.getElementById('temp')
    const sky = document.getElementById('sky')
    const wind = document.getElementById('windspeed')
    const rain = document.getElementById('rain')
    const conseil = document.getElementById('conseil')

    if (city.value == "") {
        temp.textContent = '0°'
        wind.textContent = '0 km-h'
        sky.textContent = 'none'
        rain.textContent = '0 mm'
        conseil.textContent = ``
        return
    }
    else {
        GeoData(city.value).then((data) => {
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

                const weatherAdvice = [
                    {
                        min: 0,
                        max: 0.1,
                        conseil: "Aucune pluie significative prévue. Profitez du beau temps !"
                    },
                    {
                        min: 0.1,
                        max: 0.5,
                        conseil: "Très faibles précipitations. Quelques gouttes peuvent tomber."
                    },
                    {
                        min: 0.5,
                        max: 1,
                        conseil: "Quelques gouttes de pluie. Une petite veste peut être utile."
                    },
                    {
                        min: 1,
                        max: 2.5,
                        conseil: "Pluie très légère. Prévoyez un parapluie."
                    },
                    {
                        min: 2.5,
                        max: 5,
                        conseil: "Pluie légère. Pensez à protéger vos affaires."
                    },
                    {
                        min: 5,
                        max: 10,
                        conseil: "Pluie modérée. Limitez les activités en extérieur."
                    },
                    {
                        min: 10,
                        max: 15,
                        conseil: "Pluie assez forte. Prévoyez des vêtements imperméables."
                    },
                    {
                        min: 15,
                        max: 20,
                        conseil: "Fortes pluies. Soyez prudent lors de vos déplacements."
                    },
                    {
                        min: 20,
                        max: 30,
                        conseil: "Très fortes pluies. Évitez les déplacements non essentiels."
                    },
                    {
                        min: 30,
                        max: Infinity,
                        conseil: "Précipitations extrêmes ! Attention aux risques d'inondation."
                    }
                ]

                weatherAdvice.forEach((conseils) => {
                    if (weatherdata.precipitation >= conseils.min && weatherdata.precipitation <= conseils.max) {
                        conseil.textContent = `${conseils.conseil}`
                    }
                })

                temp.textContent = `${weatherdata.temperature_2m}°`
                sky.textContent = `${weatherCodes[weatherdata.weather_code] || "unknown weather"}`
                wind.textContent = `${weatherdata.wind_speed_10m} km-h`
                rain.textContent = `${weatherdata.precipitation} mm`
            })
        })
    }
})