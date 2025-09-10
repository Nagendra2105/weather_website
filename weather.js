const cityInput = document.getElementById("weatherInput");
const weatheroutput = document.getElementById("weatherInput1");
const searchButton = document.querySelector("button");
const apikey = "b4b16ab7d0d222691e7971b757a5e994"
searchButton.addEventListener("click",()=>{
    const city = cityInput.value.trim();
    if (city ==="") {
        alert("Please enter a city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)
    .then(response => {
        if (!response.ok) {
            throw new Error("City not found");
        }
        return response.json();
    })
    .then(data =>{
        weatheroutput.value = `${data.main.temp} °C,${data.weather[0].description}`;

    })
    .catch(error =>{
        weatheroutput.value = error.message;
    });
});
