// page-color-changer.js
// Lab: Change background color using RGB slider values
// Author: Jacob Sleeba
// Date: 2025-10-19

window.addEventListener("DOMContentLoaded", () => {
    //Declare and initialize constants for elements
    const redSlider = document.getElementById("red");
    const greenSlider = document.getElementById("green");
    const blueSlider = document.getElementById("blue");
    const htmlElement = document.querySelector("html"); // target the HTML element
//Function to update background color
    function updateBackgroundColor() {
        const r = redSlider.value;
        const g = greenSlider.value;
        const b = blueSlider.value;

        const rgbColor = `rgb(${r}, ${g}, ${b})`;
        htmlElement.style.backgroundColor = rgbColor;
        console.log(`Background color: ${rgbColor}`);
    }
//Event listeners for slider input
    redSlider.addEventListener("input", updateBackgroundColor);
    greenSlider.addEventListener("input", updateBackgroundColor);
    blueSlider.addEventListener("input", updateBackgroundColor);
    //Initialize color on load
    updateBackgroundColor();
});
