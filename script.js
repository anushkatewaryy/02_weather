document.addEventListener('DOMContentLoaded', () => {
 const cityInput = document.getElementById("city-input")
 const getWeatherbtn = document.getElementById("get-weather-btn")
 const weatherInfo = document.getElementById("weather-info")
 const cityNameDisplay = document.getElementById("city-name")
 const temperatureDisplay = document.getElementById("temperature")
 const descriptionDisplay = document.getElementById("description")
 const errorMessage = document.getElementById("error-message")

  const API_KEY = "764f4c2638ff7bfb8fdf37bd1363cc34" //env varibles

 getWeatherbtn.addEventListener('click', async() => {
  const city = cityInput.value.trim()
  if (!city) return;
  try {
    const weatherData = await fetchWeatherData (city);
    displayWeatherData(weatherData);
  } catch (error) {
    showError();
  }

 })
 async function fetchWeatherData (city) {
  //gets the data
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  const response = await fetch(url)
  console.log(typeof response);
  console.log("Response:" , response);
  
  if (!response.ok) {
    throw new Error ("City Not Found")
  }
  const data = await response.json()
  return data
 }

 function displayWeatherData (data) {
  console.log(data);
  const {name, main, weather} = data
  cityNameDisplay.textContent = name
  temperature.textContent = `Temperature : ${main.temp}`
  descriptionDisplay.textContent = `Weather : ${weather[0].description}`

  //unlock the display
  weatherInfo.classList.remove("hidden")
  errorMessage.classList.add("hidden")
 }

 function showError () {
  weatherInfo.classList.add('hidden') //adds a CSS class .hidden to hide weather info when input is an empty string
  errorMessage.classList.remove('hidden')
 }
})