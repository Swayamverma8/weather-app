//API CALLING -- Basically -- this is the project --- where you will be entering any city name -- and will get the weather and temperature 
const button = document.getElementById("search-button");// and we want to implement eventListener on button -- button pe click karne se hi sab hoga
const input = document.getElementById("city-input");//because we need to read naa baba , user ne dala kya 

const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");
const cityCondition = document.getElementById("city-condition");
const cityWind = document.getElementById("city-wind");
async function getData(cityName){
    //read as -- kuch promise aayega jisko ham log await karenge --- 
    const promise = await fetch(`https://api.weatherapi.com/v1/current.json?key=ad349ea2c54046159e2182450252611&q=${cityName}&aqi=yes`);
        return await promise.json();//meaning json me parse karta hai jo bhi promise aata hai -- and promise ke sath ham log await keyword ka use karte hain 
    
}

button.addEventListener("click" , async function(){
    const value = input.value;
    const result = await getData(value);

    cityName.innerText = `City: ${result.location.name}, ${result.location.region} - ${result.location.country}`;
    cityTime.innerText = `Local Time: ${result.location.localtime}`;
    cityTemp.innerText = `Temperature: ${result.current.temp_c}°C`;
    cityCondition.innerText = `Condition: ${result.current.condition.text}`;
    cityWind.innerText = `Wind Speed: ${result.current.wind_kph} kph`;
});

//Now what we have to do , get this data and display it --- 
//https://api.weatherapi.com/v1/current.json?key=ad349ea2c54046159e2182450252611&q=London&aqi=yes

