// const x = require("./script2")

// console.log(x)

const fruitForm = document.querySelector("#inputSection form")
const fruitList = document.querySelector("#fruitSection ul")
const fruitNutrition = document.querySelector("#nutritionSection p")
console.log("fruitNutrition", fruitNutrition)

fruitForm.addEventListener("submit", extractFruit)

let calories = 0
// ! NEW CODE
const fruitCalories = {}

function extractFruit(e) {
    e.preventDefault()
    fetchFruitData(e.target[0].value)
    e.target[0].value = ""
}

async function fetchFruitData(fruit){
    try {
    const response = await fetch(`https://fruit-api-5v0j.onrender.com/fruits/${fruit}`)
    const data = await response.json()
    addFruit(data)
    } catch (error) {
        console.log(error)
    }
        // .then(processResponse)
        // .then((data) => addFruit (data))
        // .catch((error) => console.log(error))
    // fetch(`https://pixabay.com/api/?key=55564399-ad85dd505256cc20d15496970&q=${fruit}+fruit&image_type=photo&category=food`)
    //     .then((response) => response.json())
    //     .then((data) => console.log(data))
    //     .catch((error) => console.log(error))
}

function processResponse(response) {
    if (response.status === 200) {
        return response.json()
    } else {
        throw "Error: https status code " + response.status
    }
}

function addFruit(fruit) {
    // console.log(fruit)
    const li = document.createElement("li")
    li.textContent = fruit.name
    li.addEventListener("click", removeFruit, {once: true})
    fruitList.appendChild(li)
    
    fruitCalories[fruit.name] = fruit.nutritions.calories

    calories += fruit.nutritions.calories    
    fruitNutrition.textContent = calories


}

function removeFruit(e) {
    const fruitName = e.target.textContent
    calories -= fruitCalories[fruitName]
    fruitNutrition.textContent = calories
    // delete fruitCalories []
    e.target.remove()
}

// console.log(fruitForm)