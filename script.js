let input = document.getElementById("display");
let buttons = document.getElementsByClassName("btn");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    let value = this.innerText;

    if (value === "=") {
      input.value = eval(input.value);
    } 
    else if (value === "c") {
      input.value = "";
    } 
    else {
      input.value += value;
    }
  });
}