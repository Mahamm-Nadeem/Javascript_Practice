// --- Task 1: Create 5 paragraphs using a loop (1 to 5) ---
const task1Container = document.getElementById("task1-container");
for (let i = 1; i <= 5; i++) {
    const p = document.createElement("p");
    p.textContent = "Paragraph number: " + i;
    task1Container.appendChild(p);
}

// --- Task 2: Change background color of all those paragraphs using a loop ---
function changeBgColor() {
    // Selects only the paragraphs inside our Task 1 container
    const paragraphs = task1Container.getElementsByTagName("p");
    for (let i = 0; i < paragraphs.length; i++) {
        paragraphs[i].style.backgroundColor = "#e0f7fa";
        paragraphs[i].style.padding = "5px";
        paragraphs[i].style.margin = "5px 0";
    }
}

// --- Task 3: Multiplication Table Generator ---
function generateTable() {
    const num = parseInt(document.getElementById("tableInput").value);
    const resultDiv = document.getElementById("tableResult");
    
    // Clear any previous table contents first
    resultDiv.innerHTML = "";

    if (isNaN(num)) {
        resultDiv.textContent = "Please enter a valid number.";
        return;
    }

    // Loop to generate 1 to 10 lines
    for (let i = 1; i <= 10; i++) {
        const line = document.createElement("p");
        line.textContent = `${num} x ${i} = ${num * i}`;
        resultDiv.appendChild(line);
    }
}

// --- Task 4: Display even numbers from 1 to 20 on the webpage ---
const evenContainer = document.getElementById("even-container");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        const span = document.createElement("span");
        span.textContent = i + " ";
        span.style.marginRight = "10px";
        evenContainer.appendChild(span);
    }
}

// --- Task 5: Counter App Logic ---
let count = 0;
const countDisplay = document.getElementById("count-value");

function increaseCount() {
    count++;
    countDisplay.textContent = count;
}

function decreaseCount() {
    count--;
    countDisplay.textContent = count;
}

function resetCount() {
    count = 0;
    countDisplay.textContent = count;
}