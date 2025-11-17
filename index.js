let display = document.getElementById("display");
let historyList = []; // to store all saved calculations

// Clear display
function Clear() {
    display.innerText = '';
}



// Add value to display
function appendValue(value) {
    display.innerText += value;
}

// Calculate the result
function calculateResult() {
    try {
        display.innerText = eval(display.innerText.replace('X', '*'));
        let expression = display.innerText.replace('X', '*');
         expression = expression.replace(/%/g, '/100');
        display.innerText = eval(expression);
    } catch (error) {
        display.innerText = 'Error';
    }
}


// 💾 Save calculation manually when "Save" button is clicked
function saveCalculation() {
  const saved = display.innerText;

  if (saved !== '' && saved !== '0' && saved !== 'Error') {
    display.push(saved);
    updateHistoryDisplay();
  }
}

// 🧾 Show saved history on screen
function updateHistoryDisplay() {
  const historyBox = document.getElementById("history");
  display.innerHTML = ''; // clear before reloading

  historyList.forEach((calc, index) => {
    display.className = "display";
    display.innerText = `${index + 1}. ${calc}`;
    display.appendChild(item);
  });
}