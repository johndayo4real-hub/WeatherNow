let message = document.getElementById("message");
let cityInput = document.getElementById("cityInput");
let cityName = document.getElementById("cityName");
let search = document.getElementById("searchBtn");
let temperature = document.getElementById("temperature");
let humidity = document.getElementById("humidity");
let apparentTemperature = document.getElementById("feelsLike");
let windSpeed = document.getElementById("windSpeed");
let weatherDate = document.getElementById("weatherDate");
let weatherTime = document.getElementById("weatherTime");
let forecastContainer = document.getElementById("forecastContainer");
let today = new Date();
weatherDate.textContent = today.toLocaleDateString(

"en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
}
);


search.addEventListener("click",function(){
    searchWeather();
});

function displayClock() {
    let time = new Date();
    weatherTime.textContent = (time.toLocaleTimeString());
}

setInterval(displayClock, 1000);

function searchWeather(){
    if(cityInput.value == ""){
        message.textContent = "Please enter city";
    }
    else{
    let url = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(cityInput.value);
    message.textContent = "Loading weather..."
    fetch(url)
    .then(function(response){
        return response.json();
    })
    .then(function(data){
    if(data.results.length == 0){
        message.textContent = ("City not found. Please try another city.");
    }
    else{
        cityName.textContent = data.results[0].name;
        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;
        let url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto";
        
        fetch(url)
        .then(function(response){
            return response.json();
        })
        .then(function(latestdata){
            message.textContent = "";
            temperature.textContent = latestdata.current.temperature_2m;
            humidity.textContent = latestdata.current.relative_humidity_2m;
            apparentTemperature.textContent = latestdata.current.apparent_temperature;
            windSpeed.textContent = latestdata.current.wind_speed_10m;
            let weatherCode = latestdata.current.weather_code;
            let weatherIconElement = document.getElementById("weatherIcon");

            if(weatherCode == 0 || weatherCode == 1){
                weatherIconElement.className = "fa-solid fa-sun";
            }
            else if(weatherCode == 2){
                weatherIconElement.className = "fa-solid fa-cloud-sun";
            }
            else if (weatherCode == 3){
                weatherIconElement.className = "fa-solid fa-cloud"
            }
            else if (weatherCode == 45 || weatherCode == 48){
                weatherIconElement.className = "fa-solid fa-smog";
            }
            else if(weatherCode == 51 || weatherCode == 53 || weatherCode == 55){
                weatherIconElement.className = "fa-solid fa-cloud-rain"
            }
            else if(weatherCode == 61 || weatherCode == 63 || weatherCode == 65){
                weatherIconElement.className = "fa-solid fa-cloud-showers-heavy"
            }
            else if(weatherCode == 71 || weatherCode == 73 || weatherCode == 75){
                weatherIconElement.className = "fa-solid fa-snowflake";
            }
            else if(weatherCode == 95 || weatherCode == 96 || weatherCode == 99){
                weatherIconElement.className = "fa-solid fa-cloud-bolt";
            }
            else{
                weatherIconElement.className = "fa-solid fa-cloud";
            }

            let weatherCondition = document.getElementById("weatherCondition");

            if(weatherCode == 0 || weatherCode == 1){
                weatherCondition.textContent = "Clear sky";
            }
            else if(weatherCode == 2){
                weatherCondition.textContent = "Partly cloudy";
            }
            else if (weatherCode == 3){
                weatherCondition.textContent = "Overcast";
            }
            else if (weatherCode == 45 || weatherCode == 48){
                weatherCondition.textContent = "Fog";
            }
            else if(weatherCode == 51 || weatherCode == 53 || weatherCode == 55 || weatherCode == 56 || weatherCode == 57){
                weatherCondition.textContent = "Drizzle";
            }
            else if(weatherCode == 61 || weatherCode == 63 || weatherCode == 65 || weatherCode == 66 || weatherCode == 67 || weatherCode == 80 || weatherCode == 81 || weatherCode == 82){
                weatherCondition.textContent = "Rain"
            }
            else if(weatherCode == 71 || weatherCode == 73 || weatherCode == 75 || weatherCode == 77 || weatherCode == 85 || weatherCode == 86){
                weatherCondition.textContent = "Snow";
            }
            else if(weatherCode == 95 || weatherCode == 96 || weatherCode == 99){
                weatherCondition.textContent = "Thunderstorm";
            }
            else{
                weatherCondition.textContent = "Unknown weather condition";
            }

            let forecastDates = latestdata.daily.time;
            let weatherCodes = latestdata.daily.weather_code;
            let maxTemperatures = latestdata.daily.temperature_2m_max;
            let minTemperatures = latestdata.daily.temperature_2m_min;
            
            for(let i = 0; i < forecastDates.length; i++){
                console.log(" Dates: " + forecastDates[i] + " Weather code: " 
                + weatherCodes[i] + " Max Temperature: " + maxTemperatures[i] +
                " Min Temperature: " + minTemperatures[i]);
            }

            forecastContainer.innerHTML = "";

            for(let i = 0; i < forecastDates.length; i++){
                let forecastCard = document.createElement("div");
                forecastCard.className = "forecast-card";
                forecastContainer.appendChild(forecastCard);
                
                let forecastDate = new Date(forecastDates[i]);
                let daily = forecastDate.toLocaleDateString("en-US", {
                    weekday: "short"
                });

                let forecastDay = document.createElement("p");
                forecastDay.className = "forecast-day";
                forecastDay.textContent = daily;
                forecastCard.appendChild(forecastDay);

                let forecastWeather = document.createElement("i");
                let forecastCode = weatherCodes[i];
                if(forecastCode == 0 || forecastCode == 1){
                   forecastWeather.className = "fa-solid fa-sun";
                }
                else if(forecastCode == 2){
                    forecastWeather.className = "fa-solid fa-cloud-sun";
                }
                else if (forecastCode == 3){
                    forecastWeather.className = "fa-solid fa-cloud"
                }
                else if (forecastCode == 45 || forecastCode == 48){
                    forecastWeather.className = "fa-solid fa-smog";
                }
                else if(forecastCode == 51 || forecastCode == 53 || forecastCode == 55 || forecastCode == 56 || forecastCode == 56){
                    forecastWeather.className = "fa-solid fa-cloud-rain"
                }
                else if(forecastCode == 61 || forecastCode == 63 || forecastCode == 65 || forecastCode == 66 || forecastCode == 67 || forecastCode == 80 || forecastCode == 81 || forecastCode == 82){
                    forecastWeather.className = "fa-solid fa-cloud-showers-heavy"
                }
                else if(forecastCode == 71 || forecastCode == 73 || forecastCode == 75 || forecastCode == 77 || forecastCode == 85 || forecastCode == 86){
                    forecastWeather.className = "fa-solid fa-snowflake";
                }
                else if(forecastCode == 95 || forecastCode == 96 || forecastCode == 99){
                    forecastWeather.className = "fa-solid fa-cloud-bolt";
                }
                else{
                    forecastWeather.className = "fa-solid fa-cloud";
                }
                forecastCard.appendChild(forecastWeather);

                let forecastWeatherCondition = document.createElement("p");
                if(forecastCode == 0 || forecastCode == 1){
                forecastWeatherCondition.textContent = "Clear sky";
               }
               else if(forecastCode == 2){
                forecastWeatherCondition.textContent = "Partly cloudy";
               }
               else if (forecastCode == 3){
                forecastWeatherCondition.textContent = "Overcast";
               }
               else if (forecastCode == 45 || forecastCode == 48){
                forecastWeatherCondition.textContent = "Fog";
               }
               else if(forecastCode == 51 || forecastCode == 53 || forecastCode == 55 || forecastCode == 56 || forecastCode == 56){
                forecastWeatherCondition.textContent = "Drizzle";
               }
               else if(forecastCode == 61 || forecastCode == 63 || forecastCode == 65 || forecastCode == 66 || forecastCode == 67 || forecastCode == 80 || forecastCode == 81 || forecastCode == 82){
                forecastWeatherCondition.textContent = "Rain"
               }
               else if(forecastCode == 71 || forecastCode == 73 || forecastCode == 75 || forecastCode == 77 || forecastCode == 85 || forecastCode == 86){
                forecastWeatherCondition.textContent = "Snow";
               }
               else if(forecastCode == 95 || forecastCode == 96 || forecastCode == 99){
                forecastWeatherCondition.textContent = "Thunderstorm";
               }
               else{
                forecastWeatherCondition.textContent = "Unknown weather condition";
               }

               forecastCard.appendChild(forecastWeatherCondition);

                let maxLabel = document.createElement("p");
                maxLabel.textContent = "Max";
                forecastCard.appendChild(maxLabel);

                let forecastMaxTemp = document.createElement("h3");
                forecastMaxTemp.textContent = maxTemperatures[i] + "°C";
                forecastCard.appendChild(forecastMaxTemp); 

                let minLabel = document.createElement("p");
                minLabel.textContent = "Min";
                forecastCard.appendChild(minLabel);

                let forecastMinTemp = document.createElement("p");
                forecastMinTemp.textContent = minTemperatures[i] + "°C";
                forecastCard.appendChild(forecastMinTemp);
                
            }
            
        })
        .catch(function(error){
            cityName.textContent = "Error";
            temperature.textContent = "";
            humidity.textContent = "";
            apparentTemperature.textContent = "";
            windSpeed.textContent = "";
            message.textContent = "Unable to load weather. Please try again.";
            console.log(error);
        });
    }
    })
    .catch(function(error){
        cityName.textContent = "Error";
        temperature.textContent = "";
        humidity.textContent = "";
        apparentTemperature.textContent = "";
        windSpeed.textContent = "";
        message.textContent = "Unable to find city. Please check your connection and try again.";
        console.log(error);
    });
    }
};

// Temperature Converter

let celsiusInput = document.getElementById("celsiusInput");
let convertBtn = document.getElementById("convertBtn");
let conversionResult = document.getElementById("conversionResult");

convertBtn.addEventListener("click", function(){

    if(celsiusInput.value == ""){
        conversionResult.textContent = "Please enter valid temperature";
    }
    else{
        let celsius = Number(celsiusInput.value);

        let fahrenheit = (celsius * 9 / 5) + 32;

        conversionResult.textContent = fahrenheit + " °F";
    }

});