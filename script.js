(function () {
  const cw1 = document.getElementById("guzik");
  const namee = document.getElementById("name");
  const capitall = document.getElementById("capital");
  const populationn = document.getElementById("population");
  const regionn = document.getElementById("region");
  const subregionn = document.getElementById("subregion");

  const capitalInput = document.getElementById("capitalInput");

  cw1.addEventListener("click", function () {
    const capital = capitalInput.value.trim();
    fetch(`https://restcountries.com/v3.1/capital/${capital}`)
      .then((response) => response.json())
      .then((array) => {
        const country = array[0];
        namee.innerHTML = country.name.common;
        capitall.innerHTML = country.capital;
        populationn.innerHTML = country.population;
        regionn.innerHTML = country.region;
        subregionn.innerHTML = country.subregion;
      })
      .catch((err) => console.error("Błąd pobierania:", err));
  });
})();
