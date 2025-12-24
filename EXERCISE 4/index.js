// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;
const max_attempt = 3;
let attemptLeft = max_attempt;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPassword);

const instructionLabel = document.getElementById("instructionLabel");

// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  hide(wonView);
  hide(lostView);
  show(passwordView);
  passwordInput.value = "";
  attemptLeft = max_attempt;
  instructionLabel.textContent = `Enter your code(you can try ${max_attempt} times only!)`;
  instructionLabel.style.color = "";
  passwordInput.focus();
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  hide(lostView);
  show(wonView);
}
function showLost() {
  // You can use this function to dispaly the Lost View
  hide(passwordView);
  hide(wonView)
  show(lostView);
}


function handleCheck() {
  // Manage your logic when the button is pressed
  const userInput = passwordInput.value.trim();

  if (userInput === "") {
    instructionLabel.textContent = "Please enter password";
    instructionLabel.style.color = "red";
    return;
  }

  const userCode = parseInt(userInput);

  if(userCode == SECRET_CODE){
    showWin();
  }else{
    attemptLeft--;
    if(attemptLeft > 0){
      instructionLabel.textContent = `wrong code! you have ${attemptLeft} attempt${attemptLeft > 1 ? 's' : ''} left`;
      instructionLabel.style.color = "red";
      passwordInput.value = "";
      passwordInput.focus();
    }else{
      showLost();
    }
  }
}

function handleEnterPassword(event) {

  if (event.key === "Enter") {
    handleCheck();
  }
} 

// MAIN   ---------------------------------------------------------
showGame();
