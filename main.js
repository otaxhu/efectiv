const params = new URLSearchParams(location.search);

const currencyChoiceGroup = params.get("currency-choice-group");
try {
  /* It could fail because of a malicious selector that comes from the query params */
  document.querySelector(
    `input[name='currency-choice-group'][value='${currencyChoiceGroup}']`,
  ).checked = true;
} catch {}

const bcvRateInput = document.querySelector("#bcv-rate");
const bcvRate = parseFloat(params.get("bcv-rate"));
if (!isNaN(bcvRate)) {
  bcvRateInput.value = bcvRate;
}

const binanceRateInput = document.querySelector("#binance-rate");
const binanceRate = parseFloat(params.get("binance-rate"));
if (!isNaN(binanceRate)) {
  binanceRateInput.value = binanceRate;
}

const amountUsdInput = document.querySelector("#amount-usd");
const amountUsd = parseFloat(params.get("amount-usd"));
if (!isNaN(amountUsd)) {
  amountUsdInput.value = amountUsd;
}

const amountBsInput = document.querySelector("#amount-bs");
let amountBs = parseFloat(params.get("amount-bs"));
if (!isNaN(amountBs)) {
  amountBsInput.value = amountBs;
}

const directAmountUsdInput = document.querySelector("#direct-amount-usd");
const directAmountUsd = parseFloat(params.get("direct-amount-usd"));
if (!isNaN(directAmountUsd)) {
  directAmountUsdInput.value = directAmountUsd;
}

function setupAmountContainers() {
  const containerAmountUsd = document.querySelector("#container-amount-usd");
  const containerAmountBs = document.querySelector("#container-amount-bs");

  const currencySelected = document.querySelector(
    "input[name='currency-choice-group']:checked",
  ).value;

  if (currencySelected === "usd") {
    containerAmountUsd.hidden = false;
    containerAmountBs.hidden = true;
  } else if (currencySelected === "bs") {
    containerAmountUsd.hidden = true;
    containerAmountBs.hidden = false;
  }
}

setupAmountContainers();

document
  .querySelectorAll("input[name='currency-choice-group']")
  .forEach((el) => {
    el.addEventListener("input", () => {
      setupAmountContainers();
    });
  });

if (currencyChoiceGroup === "usd") {
  amountBs = amountUsd * bcvRate;
} else if (currencyChoiceGroup !== "bs") {
  throw new Error("Oops! It seems that you clicked the wrong link");
}

const effectiveProductsRate = amountBs / directAmountUsd;

if (isNaN(effectiveProductsRate)) {
  throw new Error("Write well the parameters, please");
}

const result = document.querySelector("#result");

if (effectiveProductsRate < binanceRate) {
  result.innerHTML += `<p>Te conviene <b>Comprar con bolívares</b>, solo si vendes los dolares a tasa Binance P2P.</p>`;
} else if (effectiveProductsRate === binanceRate) {
  result.innerHTML += `<p><b>Cualquiera de las 2 monedas conviene</b>, tienen la misma tasa efectiva.</p>`;
} else {
  result.innerHTML += `<p>Te conviene <b>Comprar con tus USD</b>, si no tienes USD, compra USDT en Binance P2P y paga con ellos.</p>`;
}

result.hidden = false;
