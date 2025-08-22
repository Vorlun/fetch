const barIcon = document.querySelector(".navbar-flex i");
const menu = document.querySelector(".navbar-option");

barIcon.addEventListener("click", () => {
  menu.classList.toggle("active");
});

const baseUrl = "https://dummyjson.com/";

//global fetching
function fetcher(endpoint, cb) {
  fetch(baseUrl + endpoint)
    .then((res) => {
      if (!res.ok) throw new Error("Error");
      return res.json();
    })
    .then((data) => cb(null, data))
    .catch((err) => cb(err, null));
}
