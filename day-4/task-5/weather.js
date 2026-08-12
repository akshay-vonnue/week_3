getSessionCache()


// let cityHeading = document.querySelector(".city");
let tempElement = document.querySelector(".temperature");
let codeElement = document.querySelector(".weather-code");
let speedElement = document.querySelector(".wind-speed");

let cityInput = document.querySelector(".city-input")
let cityInputButton = document.querySelector(".city-search-button")


function setSessionCache(temperature,speed,code,cityname){
    console.log("first")
    ttl = 10 * 60 * 1000;
    const data = {
        temp:temperature,
        speed,
        code,
        cityname,
        expiry: Date.now() + ttl
    }
    sessionStorage.setItem("weather",JSON.stringify(data));
}

function getSessionCache(){
    let weatherString = sessionStorage.getItem("weather")
    if(!weatherString){
        console.log("1")
        fetchWeather(`https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m`,`Aladin`)
        return;
    }

    let weather = JSON.parse(weatherString)
    // console.log(weather)

    if(weather.expiry < Date.now()){
        // console.log(weather.expiry < Date.now())
        sessionStorage.removeItem("weather")
        fetchWeather(`https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m`,`Aladin`)
    }else{
        // console.log("rendering already existing data")
        // console.log("wwwwwwwwww", weather)
        renderWeatherData(weather)
    }
}

function renderWeatherData(data){
    console.log(data)
        console.log("second")

    document.querySelector(".temperature").innerHTML = `temp : ` + data.temp;
    document.querySelector(".weather-code").innerText = `code : ` + data.code;
    document.querySelector(".wind-speed").innerText = `wind speed : ` + data.speed;
    document.querySelector(".city").innerText = data.cityname;

    document.querySelector(".temperature").classList.remove('shimmer')
    document.querySelector(".weather-code").classList.remove('shimmer')
    document.querySelector(".wind-speed").classList.remove('shimmer')
}


async function fetchWeather(url,cityname){
        console.log("2")
    // console.log("ommm", cityname)
    try{

        const response = await fetch(url)
        const data = await response.json()
        // console.log(data)
        setSessionCache(data.current.temperature_2m,data.current.wind_speed_10m,data.current.weather_code,cityname)

        renderWeatherData({
            temp:data.current.temperature_2m,
            code:data.current.weather_code,
            speed:data.current.wind_speed_10m,
            cityname
        })
        
        
    }catch(error){
        document.querySelector(".default-city-weather").style.border = '1px dotted red'
        document.querySelector(".error-message").classList.add('error-display')
        // console.error("error while fetching data:",error)
        tempElement.classList.remove('shimmer')
        codeElement.classList.remove('shimmer')
        speedElement.classList.remove('shimmer')
    }
}

async function searchCityWeather(city) {
    // console.log(city)

    try {
        let cityResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)
        let cityDetails = await cityResponse.json()
        // console.log(cityDetails)
        // console.log(cityDetails.results[0].name)
        fetchWeather(`https://api.open-meteo.com/v1/forecast?latitude=${cityDetails.results[0].latitude}&longitude=${cityDetails.results[0].longitude}&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m`,city)
    } catch (error) {
        console.log("something went wrong")
    }
}

cityInputButton.addEventListener("click",()=>{
    searchCityWeather(cityInput.value)
})