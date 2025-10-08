console.log("BMI Calculator Script Loaded");

const form= document.querySelector('form');
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission
    const weight = parseFloat(document.getElementById('#weight').value);
    const height = parseFloat(document.getElementById('#height').value) / 100;
    const results = document.querySelector('#results')

    
});