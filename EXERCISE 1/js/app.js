let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
let item3 = container1.children[2];
container2.appendChild(item3);
//  2- Remove item 4
// YOUR CODE !!

let item4 = container2.children[0];
item4.remove()
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
let newItem = document.createElement("div");
newItem.className = "item";
newItem.textContent = "10";
container3.appendChild(newItem);

//  4- Set all items located in a blue container to red
// YOUR CODE !!
const blueContainer = document.querySelectorAll(".containerBlue");
blueContainer.forEach(container =>{
    const items = container.querySelectorAll(".item");
    items.forEach(item =>{
        item.style.color = "red";
    })
})