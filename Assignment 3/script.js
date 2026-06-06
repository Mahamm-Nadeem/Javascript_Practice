// --- Global Data (Declared once) ---
const usernames = ["admin", "user1", "user2", "user3", "maham"];
const passwords = ["password123", "pass456", "pass789", "pass000", "123456"];


// --- Task 1: Live Text Display ---
document.getElementById("textInput").addEventListener("input", function() {
    var inputValue = this.value;
    var outputElement = document.getElementById("displayText");
    outputElement.textContent = inputValue;
});


// --- Task 2: Password Strength Checker ---
function checkPassword(){
    // Targets the dedicated field for Task 2
    var password = document.getElementById("task2-password").value; 
    if(password.length < 8){
        alert("Weak password! Password must be at least 8 characters long.");
    }
    else{
        alert("Strong password!");
    }
}


// --- Tasks 3, 4, & 5: Login Validation Logic ---
function validateLogin(usernameId, passwordId) {
    const username = document.getElementById(usernameId).value.trim();
    const password = document.getElementById(passwordId).value.trim();

    if (username === "" || password === "") {
        alert("Please fill in all fields.");
        return false; 
    }

    for (let i = 0; i < usernames.length; i++) {
        if (username === usernames[i] && password === passwords[i]) {
            alert("Login successful!");
            return true; 
        }
    }

    alert("Invalid username or password. Please try again.");
    return false; 
}


// --- Task 4 & 5: Toggle Password Visibility ---
function togglePassword(passwordId) {
    const passwordField = document.getElementById(passwordId);
    if (passwordField.type === "password") {
        passwordField.type = "text"; 
    } else {
        passwordField.type = "password"; 
    }
}


// --- Task 5: Form Reset ---
function resetForm(usernameId, passwordId) {
    document.getElementById(usernameId).value = "";
    document.getElementById(passwordId).value = "";
}