const myDiv = document.querySelector(".dropzone");
const myP = document.querySelector(".instructions");

myP.addEventListener("dragstart", function (event) {
  event.dataTransfer.setData("text/plain", event.target.id);
  myDiv.style.backgroundColor = "#f0f0f0";
});

myDiv.addEventListener("dragover", function (event) {
  event.preventDefault();
  myDiv.style.backgroundColor = "#f0f0f0";
});

myDiv.addEventListener("drop", function (event) {
  event.preventDefault();
  const data = event.dataTransfer.getData("text/plain");
  myDiv.appendChild(document.getElementById(data));
});
