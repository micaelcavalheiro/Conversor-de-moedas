const convertbutton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");

function convertValues() {
  const inputCurrency = document.querySelector(".input-currency").value;
  const currencyValueToConvert = document.querySelector(".currency-value-to-convert");
  const currencyValue = document.querySelector(".currency-value");

  const dolarToday = 5.2;
  const euroToday = 5.9;

  // 🇧🇷 Valor em Real
  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputCurrency);

  // 🇺🇸 Dólar
  if (currencySelect.value === "dolar") {
    const valorEmDolar = inputCurrency / dolarToday;

    currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(valorEmDolar);
  }

  // 🇪🇺 Euro
  if (currencySelect.value === "euro") {
    const valorEmEuro = inputCurrency / euroToday;

    currencyValue.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }).format(valorEmEuro);
  }
}

function changeCurrency() {
  const currencyName = document.getElementById("currency-name");
  const currencyImage = document.querySelector(".eUA img");

  if (currencySelect.value === "dolar") {
    currencyName.innerHTML = "Dólar Americano";
    currencyImage.src = "./EUa.png";
  }

  if (currencySelect.value === "euro") {
    currencyName.innerHTML = "Euro";
    currencyImage.src = "./euro.64px.png";
  }

  convertValues();
}

currencySelect.addEventListener("change", changeCurrency);
convertbutton.addEventListener("click", convertValues);
