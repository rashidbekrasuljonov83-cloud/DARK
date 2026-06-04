const btnmode = document.querySelector(".mode-btn");
// console.log(btnmode);
const celectEl = document.querySelector(".ewq");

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

const flagsContainer = document.querySelector(".flags-container");

const allCountries = [
  {
    name: "Germany",
    population: "81,770,900",
    region: "Europe",
    capital: "Berlin",
    img: "./png/flag-germany.png",
  },
  {
    name: "United States of America",
    population: "323,947,000",
    region: "Americas",
    capital: "Washington. D.C.",
    img: "./png/flag-usa.png",
  },
  {
    name: "Brazil",
    population: "206,135,893",
    region: "Americas",
    capital: "Brasília",
    img: "./png/flag-brazil.png",
  },
  {
    name: "Iceland",
    population: "334,300",
    region: "Europe",
    capital: "Reykjavík",
    img: "./png/Iceland.png",
  },
  {
    name: "Afghanistan",
    population: "27,657,145",
    region: "Asia",
    capital: "Kobul",
    img: "./png/flag-afganistan.png",
  },
  {
    name: "Åland Islands",
    population: "28,875",
    region: "Europe",
    capital: "Mariehamn",
    img: "./png/flag-Åland-Islands.png",
  },
  {
    name: "Albania",
    population: "2,886,026",
    region: "Europe",
    capital: "Tirana",
    img: "./png/flag-Albania.png",
  },
  {
    name: "Algeria",
    population: "40,400,000",
    region: "Africa",
    capital: "Algiers",
    img: "./png/flag-Algeria.png",
  },
];

function renderCountries(data) {
  flagsContainer.innerHTML = "";
  data.forEach((country) => {
    const card = document.createElement("div");
    card.className = "country";
    card.innerHTML = `
      <img src="${country.img}" />
      <div class="country-info">
        <h2>${country.name}</h2>
        <p class="mb">Population: <span>${country.population}</span></p>
        <p class="mb">Region: <span>${country.region}</span></p>
        <p>Capital:<span>${country.capital}</span></p>
      </div>
    `;
    flagsContainer.appendChild(card);
  });
}

celectEl.addEventListener("change", (event) => {
  const selectedRegion = event.target.value;
  if (selectedRegion === "all" || selectedRegion === "") {
    renderCountries(allCountries);
  } else {
    const filtered = allCountries.filter((c) => c.region === selectedRegion);
    renderCountries(filtered);
  }
});

renderCountries(allCountries);
