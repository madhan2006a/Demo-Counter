let count = 0;
const countEl = document.getElementById("count");

function increase() {
  count++;
  countEl.innerText = count;
  countEl.style.color = "lightgreen";
}

function decrease() {
  if (count > 0) {
    count--;
    countEl.innerText = count;
    countEl.style.color = "salmon";
  }
}

function reset() {
  count = 0;
  countEl.innerText = count;
  countEl.style.color = "white";
}
