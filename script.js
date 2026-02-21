const counterNumber = document.querySelector(".number-of-count"),
  increase = document.querySelector(".increase"),
  decrease = document.querySelector(".decrease"),
  reset = document.querySelector(".reset"),
  step = document.querySelector(".step-5");

let count = 0;
let min = 0,
  max = 20;
counterNumber.textContent = count;

increase.addEventListener("click", () => {
  if (count + 1 <= max) {
    count++;
    return (counterNumber.textContent = count);
  }
});

decrease.addEventListener("click", () => {
  if (count - 1 >= min) {
    count--;
    counterNumber.textContent = count;
  }
});

reset.addEventListener("click", () => {
  count = 0;
  counterNumber.textContent = count;
});

step.addEventListener("click", () => {
  if (count + 5 <= max) {
    count = count + 5;
    counterNumber.textContent = count;
  }
});
