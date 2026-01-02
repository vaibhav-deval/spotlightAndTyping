addEventListener("mousemove", (e) => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});

var p = document.querySelector(".text p");
var h3 = document.querySelector(".text h3");
var charcter = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdjklzxvbnm";
var pText = p.innerText;
var hText = h3.innerText;
let iteration = 0;

function random(t, elem) {
  const str = t
    .split("")
    .map((char, idx) => {
      if (idx < iteration) {
        console.log(iteration);
        return char;
      }
      return charcter.split("")[Math.floor(Math.random() * charcter.length)];
    })
    .join("");
  elem.innerText = str;

  iteration += 0.65;
}

p.addEventListener("mouseenter", function () {
  let interval = setInterval(() => {
    random(pText, p);
  }, 30);

  setTimeout(() => {
    clearInterval(interval);
    console.log("Interval stopped.");
    iteration = 0;
    p.innerText = pText;
  }, 1500);
});

h3.addEventListener("mouseenter", function () {
  let interval = setInterval(() => {
    random(hText, h3);
  }, 30);
  setTimeout(() => {
    clearInterval(interval);
    console.log("Interval stopped.");
    iteration = 0;
    h3.innerText = hText;
  }, 1500);
});
