const buttons = document.querySelectorAll("button[data-page]");
const order = ["home", "who", "problem", "solutions", "summary"];
let busy = false;

function showPage(targetPage) {
  const current = document.querySelector(".page.active");

  if (busy || current.id === targetPage) {
    return;
  }
  busy = true;

  buttons.forEach(function(item) {
    item.classList.toggle("active", item.dataset.page === targetPage);
  });

  current.classList.add("leaving");

  setTimeout(function() {
    current.classList.remove("leaving");
    current.classList.remove("active");
    document.getElementById(targetPage).classList.add("active");
    window.scrollTo(0, 0);
    busy = false;
  }, 300);
}

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    showPage(button.dataset.page);
  });
});

document.getElementById("back").addEventListener("click", function() {
  const i = order.indexOf(document.querySelector(".page.active").id);
  if (i > 0) {
    showPage(order[i - 1]);
  }
});

document.getElementById("forward").addEventListener("click", function() {
  const i = order.indexOf(document.querySelector(".page.active").id);
  if (i < order.length - 1) {
    showPage(order[i + 1]);
  }
});

const choices = document.querySelectorAll(".choice");
const message = document.getElementById("table-message");

choices.forEach(function(row) {
  row.addEventListener("click", function() {
    choices.forEach(function(item) {
      item.classList.remove("picked");
    });
    row.classList.add("picked");

    message.textContent = row.cells[0].textContent + ": the total cost is " + row.cells[1].textContent + " a year, and the average net price after aid is " + row.cells[2].textContent + ".";
  });
});