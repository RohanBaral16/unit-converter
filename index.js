
const convertBtn = document.getElementById("convert-btn")
const imperialLength = document.getElementById("imperial-length")
const imperialVolume = document.getElementById("imperial-volume")
const imperialMass = document.getElementById("imperial-mass")
const inputEl = document.getElementById("input-el")


convertBtn.addEventListener("click", function(){
    let inputValue = inputEl.value
    inputValue = Number(inputValue)
    renderResult(inputValue)
})

// this recieves the values and returns a converted array
function convertValue(input){
    let convertedValue = [input, input, input, input, input, input]
    let convertConstant = [2.181, 0.305, 0.264, 3.785, 2.205, 0.454]  //mf, fm, lg, gl, kp, pk (mf = meters to feet)
    for (let i = 0; i<convertConstant.length; i++){
        convertedValue[i] = input*convertConstant[i]
        convertedValue[i] = convertedValue[i].toFixed(3)
    }
    return convertedValue
}


function renderResult(input){
    let convertedValue = convertValue(input)
    imperialLength.textContent = `${input} meters = ${convertedValue[0]} feet | ${input} foot = ${convertedValue[1]} meter`
    imperialVolume.textContent = `${input} liter = ${convertedValue[2]} gallon | ${input} gallon = ${convertedValue[3]} liters`
    imperialMass.textContent = `${input}  kilo = ${convertedValue[4]} | ${input} pound = ${convertedValue[5]} kilo`
}