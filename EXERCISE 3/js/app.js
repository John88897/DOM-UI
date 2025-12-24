const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
   const color = randomColor();
   const card = document.createElement("div");
   card.className = "card";
   card.style.backgroundColor = color;
   
  // 2 - Set card text
  const cardText = document.createElement("p");
  cardText.textContent = "Hello"; 
  card.appendChild(cardText);
  // 3 - Set card footer
   const cardFooter =document.createElement("div");
   cardFooter.className = "card-footer";

  //  4 - Manage footer button
   const removeButton = document.createElement("button");
   removeButton.textContent = "Remove card";
   removeButton.addEventListener('click', function (){
    card.remove();
   });

   cardFooter.appendChild(removeButton);
   card.appendChild(cardFooter);

  // 5 - Add card to containers
 const container = document.querySelector(".container");
 container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);