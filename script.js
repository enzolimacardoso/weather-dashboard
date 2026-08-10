const key = "fa6ad56923303f36be6cfbc9e82574ef"

function clickinbutton() {
    const city = document.querySelector(".input-city").value
    console.log(city)
    findCity(city)
}   

async function findCity(city){

    const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`).then( response => response.json())
    console.log(data)

    showDatainScream(data)

   

}

function showDatainScream(data){
    document.querySelector(".local").innerHTML =" Tempo em " + data.name
    document.querySelector(".temp").innerHTML = Math.floor(data.main.temp) + "°C"
    document.querySelector(".text-weather").innerHTML = data.weather[0].description 
    document.querySelector(".umity").innerHTML = "Umidade: " + data.main.humidity + "%"
    document.querySelector(".img-weather").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`
    document.querySelector(".wind").innerHTML = "Vento: " + Math.ceil(data.wind.speed) +"Km/h"
    document.querySelector(".pressure").innerHTML = "Pressão: " + data.main.pressure + " hPa"

}