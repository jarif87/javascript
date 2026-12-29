const clipEvent = document.querySelector("#input");
const output = document.querySelector("#output");

clipEvent.addEventListener("copy", (event) => {
  output.innerText = "Copied text: " + window.getSelection().toString();
  console.log("Copy event triggered");
});
clipEvent.addEventListener("cut", (event) => {
  output.innerText = "Cut text: " + window.getSelection().toString();
  console.log("Cut event triggered");
});

clipEvent.addEventListener("paste", (event) => {
  output.innerText = "Pasted text: " + event.clipboardData.getData("text");
  console.log("Paste event triggered");
  const pastedData = event.clipboardData.getData("text");
  console.log("Pasted data:", pastedData);
});

clipEvent.addEventListener("beforecopy", (event) => {
  output.innerText = "Before copy event triggered";
  console.log("Before copy event triggered");
});

clipEvent.addEventListener("beforecut", (event) => {
  output.innerText = "Before cut event triggered";
  console.log("Before cut event triggered");
});

clipEvent.addEventListener("beforepaste", (event) => {
  output.innerText = "Before paste event triggered";
  console.log("Before paste event triggered");
});
