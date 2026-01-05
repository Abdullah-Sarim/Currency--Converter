import { API_URL } from "./config.js";
import { COUNTRY_NAME } from "./countriesName.js";

const fromAmountElement = document.querySelector('.amount');
const convertedAmountElement = document.querySelector('.convertedAmount');
const fromCurrencyElement = document.querySelector('.fromCurrency');
const toCurrencyElement = document.querySelector('.toCurrency');
const resultElement = document.querySelector('.result');
const swapButton = document.querySelector('.btn');

const countries = COUNTRY_NAME;

countries.forEach(country => {
    const option1 = document.createElement('option');
    const option2 = document.createElement('option');
    option1.value = option2.value = country.code;
    option1.textContent = option2.textContent = `${country.code} (${country.name})`;
    fromCurrencyElement.appendChild(option1);
    toCurrencyElement.appendChild(option2);
});

fromCurrencyElement.value = "USD";
toCurrencyElement.value = "INR";

const getExchangeRate = async () => {
    const amount = parseFloat(fromAmountElement.value) || 1;
    const fromCurrency = fromCurrencyElement.value;
    const toCurrency = toCurrencyElement.value;

    resultElement.textContent = "Fetching Exchange Rate...";

    try {
        const response = await fetch(`${API_URL}=${fromCurrency}`);
        const data = await response.json();

        console.log(data);

        if (!data.data[toCurrency]) {
            resultElement.textContent = "Exchange rate not available.";
            return;
        }

        const conversionRate = data.data[toCurrency].value;
        const convertedAmount = (amount * conversionRate).toFixed(2);

        convertedAmountElement.value = convertedAmount;
        resultElement.textContent = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    } catch (error) {
        console.error("Error fetching exchange rate:", error);
        resultElement.textContent = "Error fetching exchange rate.";
    }
};

swapButton.addEventListener('click', () => {
    const temp = fromCurrencyElement.value;
    fromCurrencyElement.value = toCurrencyElement.value;
    toCurrencyElement.value = temp;


    getExchangeRate();
});

fromAmountElement.addEventListener('input', getExchangeRate);
fromCurrencyElement.addEventListener('change', getExchangeRate);
toCurrencyElement.addEventListener('change', getExchangeRate);
window.addEventListener('load', getExchangeRate);
