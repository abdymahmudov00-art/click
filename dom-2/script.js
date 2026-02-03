let countValue = document.querySelector(".countValue");
let quantityValue = document.querySelector(".quantity");
let btnPlus = document.querySelector(".btnPlus");
let btnMinus = document.querySelector(".btnMinus");
let resBtn = document.querySelector(".resBtn");

let count = 0;

let quantity = 0;

render();

console.log(countValue);


function render() {
  countValue.textContent = count;
  quantityValue.textContent = `количества: ${quantity}`;
}

btnPlus.addEventListener("click", () => {
  if (count < 33) {
    count++;
  } else {
    quantity++;
    reset();
  }
  render();
});

btnMinus.addEventListener("click", () => {
  if (count > 0) count--;
  render();
});
resBtn.addEventListener("dblclick", () => allReset());

function allReset() {
  quantity = 0;
  count = 0;
  render();
}

function reset() {
  count = 0;
  render();
}
