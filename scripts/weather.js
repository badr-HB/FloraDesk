const city = document.getElementById('SelectCity')

const GeoData = async (search) => {

    try {
        const data = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}&countryCode=MA`)
        if (!data.ok) {
            console.log("error while fetching geographie, code " + data.status)
        }

        return data.json()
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
        return data.json()
    }
    catch (err) {
        console.log(err);
    }
}

const temp = document.getElementById('temp')
const sky = document.getElementById('sky')
const wind = document.getElementById('windspeed')
const rain = document.getElementById('rain')

temp.textContent = '0°'
wind.textContent = '0 km-h'
sky.textContent = 'none'
rain.textContent = '0 mm'


city.addEventListener('change', () => {
    if (city.value == "") {
        temp.textContent = '0°'
        wind.textContent = '0 km-h'
        sky.textContent = 'none'
        rain.textContent = '0 mm'
        return
    }
    else {
        GeoData(city.value).then((data) => {
            weatherData(data.results[0].latitude, data.results[0].longitude).then((weatherdata) => {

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
                };

                temp.textContent = `${weatherdata.current.temperature_2m}°`
                sky.textContent = `${weatherCodes[weatherdata.current.weather_code] || "unknown weather"}`
                wind.textContent = `${weatherdata.current.wind_speed_10m} km-h`
                rain.textContent = `${weatherdata.current.precipitation} mm`
            })
        })
    }
})