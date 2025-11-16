// Wait for the entire HTML document to be loaded
document.addEventListener('DOMContentLoaded', function() {

    // 1. Find the elements we want to work with
    const myButton = document.getElementById('my-button');
    const mainHeading = document.getElementById('main-heading');

    // 2. Add an "event listener" to the button.
    // This tells the button to "listen" for a 'click'.
    myButton.addEventListener('click', function() {
        
        // 3. This is the code that runs when the button is clicked.
        mainHeading.textContent = "ABSOLUTELY";
        mainHeading.style.color = '#007bff';
    });

});