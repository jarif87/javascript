// confirm("Are you sure you want to do this?");

// function deleteSomething() {
//   let result = confirm("Are you sure you want to do this?");
//   if (result) {
//     alert("You pressed OK!");
//   } else {
//     alert("You pressed Cancel!");
//   }
// }
// deleteSomething();

// function welComeMessage() {
//   let nameInput = prompt("Please enter your name:");
//   if (nameInput === null || nameInput === "") {
//     alert("You didn't enter a name!");
//   } else {
//     alert("Welcome, " + nameInput + "!");
//   }
// }
// welComeMessage();

function welcomeMessege() {
  let h1 = document.createElement("h1");
  let myText;
  let nameInput = prompt("Please enter your name:");
  if (nameInput === null || nameInput === "") {
    myText = "You didn't enter a name!";
  } else {
    myText = "Welcome, " + nameInput + "!";
  }
  h1.textContent = myText;
  document.body.appendChild(h1);
}

welcomeMessege();
