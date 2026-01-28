let upButton=document.getElementById("up");
let downButton=document.getElementById("down");
let leftButton= document.getElementById("left");
let rightButton = document.getElementById("right");
let character = document.getElementById("character");

let steps = 80;

let x = 0;
let y = 0;

function moveRight(){
    x = x + steps;
    character.style.left = `${x}px`;
    character.style.transform="scaleX(1)";
}

function moveLeft() {
    x = x - steps;
    character.style.left = `${x}px`;
    character.style.transform="scaleX(-1)";
}


function moveUp() {
    y = y - steps;
    character.style.top = `${y}px`;
}

function moveDown() {
    y = y + steps;
    character.style.top = `${y}px`;
}
rightButton.addEventListener("click", moveRight);
leftButton.addEventListener("click", moveLeft);
upButton.addEventListener("click", moveUp);
downButton.addEventListener("click", moveDown);