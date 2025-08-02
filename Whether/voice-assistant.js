// Voice Assistant - Standalone Implementation
// This file can be used independently or integrated with the main weather app

class VoiceAssistant {
  constructor() {
    this.isListening = false
    this.recognition = null
    this.selectedLanguage = "en-US"
    this.responses = {
      "en-US": {
        listening: "Listening...",
        notRecognized: 'Command not recognized. Try saying "weather in [city]" or "current location"',
        gettingWeather: "Getting weather for",
        currentLocation: "Getting weather for your current location...",
        temperature: "The current temperature is",
        humidity: "The humidity is",
        degrees: "degrees Celsius",
        percent: "percent",
      },
      "ne-NP": {
        listening: "सुन्दै...",
        notRecognized: 'आदेश चिनिएन। "मौसम [शहर]" वा "हालको स्थान" भन्नुहोस्',
        gettingWeather: "मौसम ल्याउँदै",
        currentLocation: "तपाईंको हालको स्थानको मौसम ल्याउँदै...",
        temperature: "हालको तापक्रम",
        humidity: "आर्द्रता",
        degrees: "डिग्री सेल्सियस",
        percent: "प्रतिशत",
      },
    }

    this.init()
  }

  init() {
    this.initializeVoiceRecognition()
    this.bindEvents()
  }

  bindEvents() {
    const micButton = document.getElementById("micButton")
    const languageButtons = document.querySelectorAll("#languageSelector button")

    if (micButton) {
      micButton.addEventListener("click", () => {
        this.toggleListening()
      })
    }

    languageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedLanguage = button.getAttribute("data-lang")
        this.updateLanguageSelector()
        if (this.recognition) {
          this.recognition.lang = this.selectedLanguage
        }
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
        this.updateUI(this.responses[this.selectedLanguage].listening)
        this.updateMicButton(true)
      }

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        this.processCommand(transcript)
      }

      this.recognition.onend = () => {
        this.isListening = false
        this.updateMicButton(false)
      }

      this.recognition.onerror = (event) => {
        this.isListening = false
        this.updateUI(`Error: ${event.error}`)
        this.updateMicButton(false)
      }
    } else {
      console.warn("Speech recognition not supported in this browser")
      this.updateUI("Speech recognition not supported in this browser")
    }
  }

  toggleListening() {
    if (this.isListening) {
      this.stopListening()
    } else {
      this.startListening()
    }
  }

  startListening() {
    if (this.recognition && !this.isListening) {
      this.recognition.lang = this.selectedLanguage
      this.recognition.start()
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop()
    }
  }

  processCommand(command) {
    const lowerCommand = command.toLowerCase()
    const responses = this.responses[this.selectedLanguage]

    // Weather in city command
    if (lowerCommand.includes("weather in") || lowerCommand.includes("weather for") || lowerCommand.includes("मौसम")) {
      let cityMatch = lowerCommand.match(/weather (?:in|for) (.+)/)
      if (!cityMatch && this.selectedLanguage === "ne-NP") {
        // Handle Nepali commands
        cityMatch = lowerCommand.match(/मौसम (.+)/)
      }

      if (cityMatch) {
        const city = cityMatch[1]
        this.triggerWeatherSearch(city)
        this.updateUI(`${responses.gettingWeather} ${city}...`)
        this.speak(`${responses.gettingWeather} ${city}`)
      }
    }
    // Current location command
    else if (
      lowerCommand.includes("current location") ||
      lowerCommand.includes("my location") ||
      lowerCommand.includes("हालको स्थान")
    ) {
      this.triggerCurrentLocation()
      this.updateUI(responses.currentLocation)
      this.speak(responses.currentLocation)
    }
    // Temperature query
    else if (lowerCommand.includes("temperature") || lowerCommand.includes("तापक्रम")) {
      this.handleTemperatureQuery()
    }
    // Humidity query
    else if (lowerCommand.includes("humidity") || lowerCommand.includes("आर्द्रता")) {
      this.handleHumidityQuery()
    }
    // Unrecognized command
    else {
      this.updateUI(responses.notRecognized)
      this.speak(responses.notRecognized)
    }
  }

  triggerWeatherSearch(city) {
    const cityInput = document.getElementById("city_input")
    const searchBtn = document.getElementById("searchBtn")

    if (cityInput) {
      cityInput.value = city
    }

    if (searchBtn) {
      searchBtn.click()
    }

    // If WeatherApp instance exists, call it directly
    if (window.weatherApp && typeof window.weatherApp.searchWeather === "function") {
      window.weatherApp.searchWeather(city)
    }
  }

  triggerCurrentLocation() {
    const locationBtn = document.getElementById("locationBtn")

    if (locationBtn) {
      locationBtn.click()
    }

    // If WeatherApp instance exists, call it directly
    if (window.weatherApp && typeof window.weatherApp.getCurrentLocationWeather === "function") {
      window.weatherApp.getCurrentLocationWeather()
    }
  }

  handleTemperatureQuery() {
    const tempElement = document.querySelector(".current-weather h2")
    const responses = this.responses[this.selectedLanguage]

    if (tempElement && tempElement.textContent !== "___°C") {
      const temp = tempElement.textContent
      const response = `${responses.temperature} ${temp}`
      this.updateUI(response)
      this.speak(response)
    } else {
      this.updateUI("Temperature data not available")
      this.speak("Temperature data not available")
    }
  }

  handleHumidityQuery() {
    const humidityElement = document.getElementById("humaidityVal")
    const responses = this.responses[this.selectedLanguage]

    if (humidityElement && humidityElement.textContent !== "____%") {
      const humidity = humidityElement.textContent
      const response = `${responses.humidity} ${humidity}`
      this.updateUI(response)
      this.speak(response)
    } else {
      this.updateUI("Humidity data not available")
      this.speak("Humidity data not available")
    }
  }

  speak(text) {
    if ("speechSynthesis" in window) {
      // Cancel any ongoing speech
      speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = this.selectedLanguage
      utterance.rate = 0.9
      utterance.pitch = 1

      speechSynthesis.speak(utterance)
    }
  }

  updateUI(message) {
    const responseBox = document.getElementById("responseBox")
    if (responseBox) {
      responseBox.textContent = message

      // Auto-clear message after 5 seconds
      setTimeout(() => {
        if (responseBox.textContent === message) {
          responseBox.textContent = ""
        }
      }, 5000)
    }
  }

  updateMicButton(isListening) {
    const micButton = document.getElementById("micButton")
    if (micButton) {
      if (isListening) {
        micButton.style.backgroundColor = "#ef4444"
        micButton.style.transform = "scale(1.1)"
        micButton.textContent = "🔴"
      } else {
        micButton.style.backgroundColor = "#3b82f6"
        micButton.style.transform = "scale(1)"
        micButton.textContent = "🎤"
      }
    }
  }

  updateLanguageSelector() {
    const buttons = document.querySelectorAll("#languageSelector button")
    buttons.forEach((button) => {
      if (button.getAttribute("data-lang") === this.selectedLanguage) {
        button.style.backgroundColor = "#3b82f6"
        button.style.color = "white"
        button.style.fontWeight = "bold"
      } else {
        button.style.backgroundColor = "white"
        button.style.color = "black"
        button.style.fontWeight = "normal"
      }
    })
  }

  // Public method to change language programmatically
  setLanguage(lang) {
    this.selectedLanguage = lang
    this.updateLanguageSelector()
    if (this.recognition) {
      this.recognition.lang = lang
    }
  }

  // Public method to get current language
  getLanguage() {
    return this.selectedLanguage
  }
}

// Initialize voice assistant when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.voiceAssistant = new VoiceAssistant()
})

// Export for use in other scripts if needed
if (typeof module !== "undefined" && module.exports) {
  module.exports = VoiceAssistant
}
