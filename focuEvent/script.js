const newInput = document.querySelector("input");
newInput.addEventListener(" focus", () => {
  console.log("Input field focused");
});
newInput.addEventListener("blur", (event) => {
  console.log("blurr is happening");
  console.log(event.target.value);
});

newInput.addEventListener("focusin", (event) => {
  console.log("Focus is moving to the input field");
});
newInput.addEventListener("focusout", (event) => {
  console.log("Focus is moving away from the input field");
});
