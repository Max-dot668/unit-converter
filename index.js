/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const submitBtn = document.getElementById("submit-btn");
const inputEl = document.getElementById("input-el");
const lengthEl = document.getElementById("length-el");
const volumeEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");

submitBtn.addEventListener("click", function(event) {
  event.preventDefault();
  const value = Number(inputEl.value);
  metersToFeet(value);
  litersToGallon(value);
  kilosToPounds(value);
})

function metersToFeet(meters) {
  const feet = (meters * 3.281).toFixed(3);
  lengthEl.innerHTML = `<h3>Length (Meter/Feet)</h3>
    <p>${meters} meters = ${feet} feet | ${meters} feet = ${(meters * 0.3048).toFixed(3)} meters</p>`
}

function litersToGallon(liters) {
  const gallons = (liters * 0.264).toFixed(3);
  volumeEl.innerHTML = `<h3>Volume (Liters/Gallons)</h3>
    <p>${liters} liters = ${gallons} gallons | ${liters} gallons = ${(liters * 3.78541).toFixed(3)} liters</p>`
}

function kilosToPounds(kilos) {
  const pounds = (kilos * 2.204).toFixed(3);
  massEl.innerHTML = `<h3>Mass (kilograms/Pounds)</h3>
    <p>${kilos} kilos = ${pounds} pounds | ${kilos} pounds = ${(kilos * 0.453592).toFixed(3)} kilos</p>`
}