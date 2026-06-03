const btnmode = document.querySelector(".mode-btn");
console.log(btnmode);

btnmode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// input search

const InputEl = document.querySelector(".input32");
const countryEl = document.querySelectorAll(".country");

const flags = Array.from(countryEl).map((card) => {
  return {
    element: card,
    name: card.querySelector("h2").textContent.trim().toLowerCase(),
  };
});

InputEl.addEventListener("input", (e) => {
  const searchTerm = e.target.value.trim().toLowerCase();

  flags.forEach((flag) => {
    if (flag.name.includes(searchTerm)) {
      flag.element.style.display = "block";
    } else {
      flag.element.style.display = "none";
    }
  });
});
