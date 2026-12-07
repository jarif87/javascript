// const varName = document.querySelector(".container");
// console.log(varName);

// varName.addEventListener("click", function (event) {
//   console.log("Mouse Clicked");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("mousemove", function (event) {
//   console.log("Mouse Moved");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("mousedown", function (event) {
//   console.log("Mouse Down");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("mouseup", function (event) {
//   console.log("Mouse Up");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("mouseenter", function (event) {
//   console.log("Mouse Entered");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("mouseleave", function (event) {
//   console.log("Mouse Left");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("dblclick", function (event) {
//   console.log("Mouse Double Clicked");
//   console.log("Mouse X: " + event.clientX);
//   console.log("Mouse Y: " + event.clientY);
// });

// varName.addEventListener("click", function (event) {
//   console.log(event.AT_TARGET);
//   console.log(event.BUBBLING_PHASE);
//   console.log(event.CAPTURING_PHASE);
//   console.log(event.target.className);
//   console.log(event.target.innerHTML);
//   console.log(event.target.textContent);
//   console.log(event.target.innerText);
// });

const varName2 = document.querySelectorAll(".btn");
console.log(varName2);

Array.from(varName2).map((btn) => {
  btn.addEventListener("click", function (event) {
    console.log("Clicked");
    console.log(event.target.className);
    console.log(event.target.innerHTML);
    console.log(event.target.textContent);
  });
});
