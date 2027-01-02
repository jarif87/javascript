const outerDiv = document.getElementById("outer");
const innerDiv = document.getElementById("inner");
// console.log("Outer Div:", outerDiv);
// console.log("Inner Div:", innerDiv);

outerDiv.addEventListener(
  "click",
  function (event) {
    console.log("Outer Div Clicked");
    console.log("Event Target:", event.target);
    console.log("Event Current Target:", event.currentTarget);
  },
  true,
);

innerDiv.addEventListener(
  "click",
  function (event) {
    console.log("Inner Div Clicked");
    console.log("Event Target:", event.target);
    console.log("Event Current Target:", event.currentTarget);
  },
  false,
);
