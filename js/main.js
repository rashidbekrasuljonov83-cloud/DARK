const btnmode = document.querySelector(".mode-btn");
console.log(btnmode);

btnmode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
