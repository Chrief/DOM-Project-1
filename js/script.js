var trash = document.getElementsByClassName("fa-trash-alt"); //deleate button functionality
var total = document.querySelector(".total"); //total price
var plus = document.getElementsByClassName("fa-plus-circle"); //plus button functionality
var minus = document.getElementsByClassName("fa-minus-circle"); //minus button functionality
var heart = document.getElementsByClassName("fa-heart"); //heart button functionality

//plus button functionality
for (let btn_plus of plus) {
  btn_plus.addEventListener("click", function () {
    let itemName = btn_plus.getAttribute("name");
    let card = document.getElementById(itemName);
    let price = card.querySelector(".unit-price");
    let quantity = card.querySelector(".quantity");
    quantity.innerHTML = Number(quantity.innerHTML) + 1;
    total.innerHTML = Number(total.innerHTML) + Number(price.innerHTML);
  });
}

//minus button functionality
for (let btn_minus of minus) {
  btn_minus.addEventListener("click", function () {
    let itemName = btn_minus.getAttribute("name");
    let card = document.getElementById(itemName);
    let price = card.querySelector(".unit-price");
    let quantity = card.querySelector(".quantity");
    if (quantity.innerHTML > 0) {
      quantity.innerHTML = Number(quantity.innerHTML) - 1;
      total.innerHTML = Number(total.innerHTML) - Number(price.innerHTML);
    }
  });
}

//delete button functionality
for (let btn_delete of trash) {
  btn_delete.addEventListener("click", function () {
    let itemName = btn_delete.getAttribute("name");
    let card = document.getElementById(itemName);
    let price = card.querySelector(".unit-price");
    let quantity = card.querySelector(".quantity");
    total.innerHTML =
      Number(total.innerHTML) -
      Number(price.innerHTML) * Number(quantity.innerHTML);
    document.getElementById(itemName).remove();
  });
}

//heart button functionality
for (let btn of heart) {
  btn.addEventListener("click", function () {
    btn.classList.toggle("liked");
  });
}
