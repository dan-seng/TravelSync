import { useState, useEffect } from "react";
import { DollarSign } from "lucide-react";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("ETB");
  const [rates, setRates] = useState({});
  const [exchangeRate, setExchangeRate] = useState(0);

  const currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "ETB", "INR"];

  useEffect(() => {
    const API_KEY = import.meta.env.VITE_CURRENCY_API_KEY;
    fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`)
      .then((res) => res.json())
      .then((data) => setRates(data.conversion_rates))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (rates[fromCurrency] && rates[toCurrency]) {
      const rate = rates[toCurrency] / rates[fromCurrency];
      setExchangeRate(rate);
    }
  }, [fromCurrency, toCurrency, rates]);

  return (
    <div className="flex justify-center bg-gray-50 p-4">
      <div className="max-w-2xl w-full bg-white p-6 rounded-xl shadow-lg">
      <div className="flex gap-2 mb-4">
        <DollarSign className="w-5 h-5" />
        <h3 className="text-xl font-semibold">Currency Converter</h3>
      </div>

        <div className="mb-4 text-left">
         <label htmlFor="amount">Amount</label>
         <div>
         <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
         </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-left">
          <div>
            <label htmlFor="fromCurrency">From</label>
          <div>
          <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur}
                </option>
              ))}
            </select>
          </div>
          </div>

          <div>
            <label htmlFor="toCurrency">To</label>
          <div>
          <select
              id="toCurrency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur}
                </option>
              ))}
            </select>
          </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-gray-100 rounded-lg text-center">
          <p className="text-lg font-medium">
            {amount} {fromCurrency} = {(amount * exchangeRate).toFixed(4)} {toCurrency}
          </p>
          <p className="text-gray-600 mt-1">
            Exchange rate: 1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
          </p>
        </div>
      </div>
    </div>
  );
}
