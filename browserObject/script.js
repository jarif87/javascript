// console.log(window);
// console.log(location.href);
// console.log(location.protocol);
// console.log(location.hostname);
// console.log(location.port);
// console.log(location.pathname);
let locationDiv = document.querySelector("#locationDiv");
locationDiv.innerHTML = `

<p>href: ${location.href}</p>
<p>protocol: ${location.protocol}</p>
<p>hostname: ${location.hostname}</p>
<p>port: ${location.port}</p>
<p>pathname: ${location.pathname}</p>
<p>search: ${location.search}</p>
<p>hash: ${location.hash}</p>
<p>origin: ${location.origin}</p>
`;

const locationBtn = document.getElementById("getLocationBtn");
locationBtn.addEventListener("click", () => {
  location.href = "https://www.google.com";
});
