// Task 6:

const studentForm = document.getElementById("studentForm");
const studentCard = document.getElementById("studentCard");
const themeToggle = document.getElementById("themeToggle");
const resetBtn = document.getElementById("resetBtn");



 
function generateCard(event) {
    event.preventDefault();


    const inputs = document.querySelectorAll(".validate-me");
    

    // Task 5: Core loop implementation exploring structural validation
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === "") {


            // Task 4: Halt pipeline instantly and show notification alert
            alert("Validation Error: Please fill out all input fields.");
            return;
        }
    }

    
    const nameValue = document.getElementById("studentName").value.trim();
    const classValue = document.getElementById("studentClass").value.trim();
    const cityValue = document.getElementById("studentCity").value.trim();
    const imgUrlValue = document.getElementById("studentImg").value.trim();

    // Task 3 & 7: Bind structured data parameters directly onto the display card elements
    document.getElementById("cardName").textContent = nameValue;
    document.getElementById("cardClass").textContent = "Class: " + classValue;
    document.getElementById("cardCity").textContent = "City: " + cityValue;
    document.getElementById("cardImage").src = imgUrlValue;

    // Render the layout wrapper card visible to user viewport
    studentCard.style.display = "block";
}


//  Function 2: Theme Modification Logic
//  Toggles structural layout stylesheet variables between standard and inverted views.

function toggleDarkMode() {
    document.body.classList.toggle("dark-theme");
}

// Event Registrations

// Event 1: Handle primary data submission processing
studentForm.addEventListener("submit", generateCard);

// Event 2: Handle theme modifications on user selection interaction
themeToggle.addEventListener("click", toggleDarkMode);

// Task 7 (Bonus)
resetBtn.addEventListener("click", function() {
    studentCard.style.display = "none";
});