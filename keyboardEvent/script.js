let textArea = document.querySelector("textarea");
textArea.addEventListener("keydown", function (event) {
  //   console.log("keydown", event);
  if (event.repeat) {
    alert("event.repeat", event.repeat);
  }
});

// textArea.addEventListener("keypress", function (event) {
//   console.log("keypress", event);
// });

// textArea.addEventListener("keyup", function (event) {
//   console.log("keyup", event);
//   console.log("event.key", event.key);
//   console.log("event.code", event.code);
//   console.log("event.keyCode", event.keyCode);
//   console.log("event.which", event.which);
//   console.log("event.charCode", event.charCode);
//   console.log("event.repeat", event.repeat);
//   console.log(event.shiftKey);
// });
