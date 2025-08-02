// Weather App - Vanilla JavaScript Implementation

class WeatherApp {
  constructor() {
    this.API_KEY = "your_openweathermap_api_key" // Replace with your actual API key
    this.currentWeatherData = null
    this.isListening = false
    this.recognition = null
    this.selectedLanguage = "en-US"

    this.init()
  }

  init() {
    this.bindEvents()
    this.initializeVoiceRecognition()
    this.getCurrentLocationWeather()
  }

  bindEvents() {
    // Search button event
    const searchBtn = document.getElementById("searchBtn")
    const cityInput = document.getElementById("city_input")
    const locationBtn = document.getElementById("locationBtn")
    const micButton = document.getElementById("micButton")

    if (searchBtn) {
      searchBtn.addEventListener("click", () => {
        const city = cityInput.value.trim()
        if (city) {
          this.searchWeather(city)
        }
      })
    }

    if (cityInput) {
      cityInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          const city = cityInput.value.trim()
          if (city) {
            this.searchWeather(city)
          }
        }
      })
    }

    if (locationBtn) {
      locationBtn.addEventListener("click", () => {
        this.getCurrentLocationWeather()
      })
    }

    if (micButton) {
      micButton.addEventListener("click", () => {
        this.startVoiceRecognition()
      })
    }

    // Language selector events
    const languageButtons = document.querySelectorAll("#languageSelector button")
    languageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedLanguage = button.getAttribute("data-lang")
        this.updateLanguageSelector()
      })
    })
  }

  initializeVoiceRecognition() {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
      this.recognition = new SpeechRecognition()
      this.recognition.continuous = false
      this.recognition.interimResults = false
      this.recognition.lang = this.selectedLanguage

      this.recognition.onstart = () => {
        this.isListening = true
        this.updateVoiceUI("Listening...")
        document.getElementById("micButton").style.backgroundColor = "#ef4444"
      }

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        this.handleVoiceCommand(transcript)
      }

      this.recognition.onend = () => {
        this.isListening = false
        document.getElementById("micButton").style.backgroundColor = "#3b82f6"
      }

      this.recognition.onerror = (event) => {
        this.isListening = false
        this.updateVoiceUI(`Error: ${event.error}`)
        document.getElementById("micButton").style.backgroundColor = "#3b82f6"
      }
    }
  }

  handleVoiceCommand(command) {
    const lowerCommand = command.toLowerCase()

    if (lowerCommand.includes("weather in") || lowerCommand.includes("weather for")) {
      const cityMatch = lowerCommand.match(/weather (?:in|for) (.+)/)
      if (cityMatch) {
        const city = cityMatch[1]
        document.getElementById("city_input").value = city
        this.searchWeather(city)
        this.updateVoiceUI(`Getting weather for ${city}...`)
      }
    } else if (lowerCommand.includes("current location") || lowerCommand.includes("my location")) {
      this.getCurrentLocationWeather()
      this.updateVoiceUI("Getting weather for your current location...")
    } else if (lowerCommand.includes("temperature")) {
      if (this.currentWeatherData) {
        const response = `The current temperature is ${this.currentWeatherData.temperature} degrees Celsius`
        this.speak(response)
        this.updateVoiceUI(`Temperature: ${this.currentWeatherData.temperature}°C`)
      }
    } else if (lowerCommand.includes("humidity")) {
      if (this.currentWeatherData) {
        const response = `The humidity is ${this.currentWeatherData.humidity} percent`
        this.speak(response)
        this.updateVoiceUI(`Humidity: ${this.currentWeatherData.humidity}%`)
      }
    } else {
      this.updateVoiceUI('Command not recognized. Try saying "weather in [city]" or "current location"')
    }
  }

  speak(text) {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = this.selectedLanguage
      speechSynthesis.speak(utterance)
    }
  }

  startVoiceRecognition() {
    if (this.recognition && !this.isListening) {
      this.recognition.lang = this.selectedLanguage
      this.recognition.start()
    }
  }

  updateVoiceUI(message) {
    const responseBox = document.getElementById("responseBox")
    if (responseBox) {
      responseBox.textContent = message
    }
  }

  updateLanguageSelector() {
    const buttons = document.querySelectorAll("#languageSelector button")
    buttons.forEach((button) => {
      if (button.getAttribute("data-lang") === this.selectedLanguage) {
        button.style.backgroundColor = "#3b82f6"
        button.style.color = "white"
      } else {
        button.style.backgroundColor = "white"
        button.style.color = "black"
      }
    })
  }

  getCurrentLocationWeather() {
    if (navigator.geolocation) {
      this.showLoading(true)
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          this.fetchWeatherByCoords(latitude, longitude)
        },
        (error) => {
          console.error("Error getting location:", error)
          this.showLoading(false)
          // Fallback to a default city
          this.searchWeather("London")
        },
      )
    } else {
      // Fallback to a default city
      this.searchWeather("London")
    }
  }

  async searchWeather(city) {
    if (!city.trim()) return

    this.showLoading(true)
    try {
      // For demo purposes, using mock data
      // Replace with actual API call: await this.fetchWeatherFromAPI(city);
      const weatherData = this.generateMockWeatherData(city)
      this.currentWeatherData = weatherData
      this.updateWeatherUI(weatherData)
      this.updateForecastUI(this.generateMockForecastData())
      this.updateHourlyUI(this.generateMockHourlyData())
      this.updateAirQualityUI(this.generateMockAirQuality())
    } catch (error) {
      console.error("Error fetching weather:", error)
    } finally {
      this.showLoading(false)
    }
  }

  async fetchWeatherByCoords(lat, lon) {
    this.showLoading(true)
    try {
      // For demo purposes, using mock data
      // Replace with actual API call: await this.fetchWeatherFromAPIByCoords(lat, lon);
      const weatherData = this.generateMockWeatherData("Current Location")
      this.currentWeatherData = weatherData
      this.updateWeatherUI(weatherData)
      this.updateForecastUI(this.generateMockForecastData())
      this.updateHourlyUI(this.generateMockHourlyData())
      this.updateAirQualityUI(this.generateMockAirQuality())
    } catch (error) {
      console.error("Error fetching weather:", error)
    } finally {
      this.showLoading(false)
    }
  }

  // Uncomment and modify these methods for real API integration
  /*
    async fetchWeatherFromAPI(city) {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.API_KEY}&units=metric`
        );
        const data = await response.json();
        return this.parseWeatherData(data);
    }

    async fetchWeatherFromAPIByCoords(lat, lon) {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.API_KEY}&units=metric`
        );
        const data = await response.json();
        return this.parseWeatherData(data);
    }

    parseWeatherData(data) {
        return {
            location: data.name,
            temperature: Math.round(data.main.temp),
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            visibility: Math.round(data.visibility / 1000),
            windSpeed: Math.round(data.wind.speed),
            feelsLike: Math.round(data.main.feels_like),
            sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            }),
            sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            }),
            date: new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        };
    }
    */

  showLoading(show) {
    // You can add a loading spinner here
    const searchBtn = document.getElementById("searchBtn")
    const locationBtn = document.getElementById("locationBtn")

    if (searchBtn) {
      searchBtn.disabled = show
      searchBtn.innerHTML = show ? "Loading..." : '<i class="fa-regular fa-search"></i> Search'
    }

    if (locationBtn) {
      locationBtn.disabled = show
    }
  }

  updateWeatherUI(data) {
    // Update current weather
    const tempElement = document.querySelector(".current-weather h2")
    const descElement = document.querySelector(".current-weather p:last-child")
    const dateElement = document.querySelector(".card-footer p:first-child")
    const locationElement = document.querySelector(".card-footer p:last-child")
    const weatherIcon = document.querySelector(".wether-icon img")

    if (tempElement) tempElement.textContent = `${data.temperature}°C`
    if (descElement) descElement.textContent = data.description
    if (dateElement) dateElement.innerHTML = `<i class="fa-light fa-calendar"></i> ${data.date}`
    if (locationElement) locationElement.innerHTML = `<i class="fa-light fa-location-dot"></i> ${data.location}`
    if (weatherIcon) weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`

    // Update highlights
    document.getElementById("humaidityVal").textContent = `${data.humidity}%`
    document.getElementById("pressureVal").textContent = `${data.pressure}hPa`
    document.getElementById("visibilityVal").textContent = `${data.visibility}km`
    document.getElementById("windSpeedVal").textContent = `${data.windSpeed}m/s`
    document.getElementById("feelsVal").textContent = `${data.feelsLike}°C`

    // Update sunrise/sunset
    const sunriseElements = document.querySelectorAll(".sunrise-sunset .item h2")
    if (sunriseElements.length >= 2) {
      sunriseElements[0].textContent = data.sunrise
      sunriseElements[1].textContent = data.sunset
    }
  }

  updateForecastUI(forecastData) {
    const forecastItems = document.querySelectorAll(".forecast-item")
    forecastData.forEach((day, index) => {
      if (forecastItems[index]) {
        const img = forecastItems[index].querySelector("img")
        const temp = forecastItems[index].querySelector("span")
        const dayName = forecastItems[index].querySelectorAll("p")[0]
        const desc = forecastItems[index].querySelectorAll("p")[1]

        if (img) img.src = `https://openweathermap.org/img/wn/${day.icon}@2x.png`
        if (temp) temp.textContent = `${day.temperature}°C`
        if (dayName) dayName.textContent = day.day
        if (desc) desc.textContent = day.description
      }
    })
  }

  updateHourlyUI(hourlyData) {
    const hourlyCards = document.querySelectorAll(".hourly-forecast .card")
    hourlyData.forEach((hour, index) => {
      if (hourlyCards[index]) {
        const timeElement = hourlyCards[index].querySelector("p")
        const tempElement = hourlyCards[index].querySelector("P")
        const imgElement = hourlyCards[index].querySelector("img")

        if (timeElement) timeElement.textContent = hour.time
        if (tempElement) tempElement.textContent = `${hour.temperature}°C`
        if (imgElement) imgElement.src = `https://openweathermap.org/img/wn/${hour.icon}@2x.png`
      }
    })
  }

  updateAirQualityUI(airQualityData) {
    const aqiItems = document.querySelectorAll(".air-indices .item h2")
    const aqiLabel = document.querySelector(".air-index")

    if (aqiItems.length >= 8) {
      aqiItems[0].textContent = airQualityData.pm25
      aqiItems[1].textContent = airQualityData.pm10
      aqiItems[2].textContent = airQualityData.so2
      aqiItems[3].textContent = airQualityData.co
      aqiItems[4].textContent = airQualityData.no
      aqiItems[5].textContent = airQualityData.no2
      aqiItems[6].textContent = airQualityData.no3 || Math.floor(Math.random() * 20) + 5
      aqiItems[7].textContent = airQualityData.o3
    }

    if (aqiLabel) {
      const aqiInfo = this.getAQILabel(airQualityData.aqi)
      aqiLabel.textContent = aqiInfo.label
      aqiLabel.className = `air-index ${aqiInfo.class}`
    }
  }

  getAQILabel(aqi) {
    const labels = ["Good", "Fair", "Moderate", "Poor", "Very Poor"]
    const classes = ["aqi-1", "aqi-2", "aqi-3", "aqi-4", "aqi-5"]
    return {
      label: labels[aqi - 1] || "Good",
      class: classes[aqi - 1] || "aqi-1",
    }
  }

  // Mock data generators (replace with actual API calls)
  generateMockWeatherData(location) {
    return {
      location,
      temperature: Math.floor(Math.random() * 30) + 5,
      description: ["Clear Sky", "Few Clouds", "Scattered Clouds", "Broken Clouds", "Light Rain"][
        Math.floor(Math.random() * 5)
      ],
      icon: ["01d", "02d", "03d", "04d", "10d"][Math.floor(Math.random() * 5)],
      date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      humidity: Math.floor(Math.random() * 40) + 40,
      pressure: Math.floor(Math.random() * 50) + 1000,
      visibility: Math.floor(Math.random() * 10) + 5,
      windSpeed: Math.floor(Math.random() * 15) + 2,
      feelsLike: Math.floor(Math.random() * 30) + 5,
      sunrise: "06:30 AM",
      sunset: "07:45 PM",
    }
  }

  generateMockForecastData() {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    const icons = ["01d", "02d", "03d", "04d", "10d"]
    const descriptions = ["Sunny", "Partly Cloudy", "Cloudy", "Overcast", "Light Rain"]

    return days.map((day, index) => ({
      date: new Date(Date.now() + (index + 1) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      day,
      temperature: Math.floor(Math.random() * 25) + 10,
      icon: icons[Math.floor(Math.random() * icons.length)],
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
    }))
  }

  generateMockHourlyData() {
    const hours = ["9 AM", "12 PM", "3 PM", "6 PM", "9 PM", "12 AM", "3 AM", "6 AM"]
    const icons = ["01d", "02d", "03d", "04d"]

    return hours.map((time) => ({
      time,
      temperature: Math.floor(Math.random() * 20) + 15,
      icon: icons[Math.floor(Math.random() * icons.length)],
    }))
  }

  generateMockAirQuality() {
    return {
      aqi: Math.floor(Math.random() * 5) + 1,
      pm25: Math.floor(Math.random() * 50) + 10,
      pm10: Math.floor(Math.random() * 80) + 20,
      so2: Math.floor(Math.random() * 20) + 5,
      co: Math.floor(Math.random() * 1000) + 200,
      no: Math.floor(Math.random() * 30) + 10,
      no2: Math.floor(Math.random() * 40) + 15,
      o3: Math.floor(Math.random() * 100) + 50,
    }
  }
}

// Initialize the weather app when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new WeatherApp()
})

// Export for use in other scripts if needed
if (typeof module !== "undefined" && module.exports) {
  module.exports = WeatherApp
}
