const daySpan = document.querySelector(".day")
const dateSpan = document.querySelector(".date")
const monthSpan = document.querySelector(".month")
const yearSpan = document.querySelector(".year")
const hoursSpan = document.querySelector(".hours")
const minutesSpan = document.querySelector(".minutes")
const secondsSpan = document.querySelector(".seconds")
const abbreviationSpan = document.querySelector(".abbreviation-span")
const greetingHeading = document.querySelector(".greeting-heading")
const button = document.querySelector("button")

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

let abbreviation = "AM"
let greeting = "Good Morning"

setInterval(() => {
    const dateInstance = new Date()
    
    const day = days[dateInstance.getDay()]
    const date = dateInstance.getDate()
    const month = months[dateInstance.getMonth()]
    const year = dateInstance.getFullYear()
    
    let hours = dateInstance.getHours()
    const minutes = dateInstance.getMinutes()
    const seconds = dateInstance.getSeconds()

    abbreviation = hours > 12 ? "PM" : "AM"

    if (hours < 12) {
        greeting = "Good Morning"
    } else if (hours >= 12 && hours < 17) {
        greeting = "Good afternoon"
    } else if (hours >= 17 && hours < 21) {
        greeting = "Good evening"
    } else {
        greeting = "Good Night"
    }

    if (button.innerText == "12 Hour Format" && hours > 12) {
        hours = hours - 12
    }

    daySpan.innerText = day
    dateSpan.innerText = date
    monthSpan.innerText = month
    yearSpan.innerText = year

    hoursSpan.innerText = hours < 10 ? `0${hours}` : hours
    minutesSpan.innerText = minutes < 10 ? `0${minutes}` : minutes
    secondsSpan.innerText = seconds < 10 ? `0${seconds}` : seconds

    abbreviationSpan.innerText = abbreviation
    greetingHeading.innerText = greeting
}, 1000);

button.addEventListener("click", (e) => {
    if (e.target.innerText == "24 Hour Format") {
        e.target.innerText = "12 Hour Format"
    } else {
        e.target.innerText = "24 Hour Format"
    }
})