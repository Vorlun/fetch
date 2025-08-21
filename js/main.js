const barIcon = document.querySelector(".navbar-flex i");
const menu = document.querySelector(".navbar-option");

barIcon.addEventListener("click", () => {
  menu.classList.toggle("active");
});
