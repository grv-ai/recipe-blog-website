const noBtn = document.getElementById("noBtn");
const countEl = document.getElementById("count");
const question = document.getElementById("question");
const subtext = document.getElementById("subtext");

const noSound = document.getElementById("noSound");
const yesSound = document.getElementById("yesSound");

let count = localStorage.getItem("noCount") || 0;
countEl.innerText = count;

function moveRandom(el) {
  el.style.position = "absolute";
  el.style.top = Math.random() * 80 + 10 + "%";
  el.style.left = Math.random() * 80 + 10 + "%";
}

noBtn.addEventListener("mouseenter", () => {
  moveRandom(noBtn);
  noSound.play();

  count++;
  localStorage.setItem("noCount", count);
  countEl.innerText = count;

  if (count == 2) {
    question.innerText = "Please think again! 😣";
    subtext.innerText = "itni jaldi na bolo 😥";
  } 
  else if (count == 4) {
    question.innerText = "Kitna bhaagoge 😭";
    subtext.innerText = "ab maan jao na pls ❤️";
  } 
  else if (count >= 6) {
    window.location.href = "yes.html";
  }
});

document.getElementById("yesBtn").addEventListener("click", () => {
  yesSound.play();
  localStorage.removeItem("noCount");
});
