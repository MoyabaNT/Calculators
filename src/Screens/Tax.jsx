import React, { useState } from 'react';
import { Calculator, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Tax = () => {
  const [income, setIncome] = useState('');
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState('');

  const calculateTax = (gross) => {
    let tax = 0;

    if (gross <= 237100) {
      tax = gross * 0.18;
    } else if (gross <= 370500) {
      tax = 42678 + (gross - 237100) * 0.26;
    } else if (gross <= 512800) {
      tax = 77362 + (gross - 370500) * 0.31;
    } else if (gross <= 673000) {
      tax = 121475 + (gross - 512800) * 0.36;
    } else if (gross <= 857900) {
      tax = 179147 + (gross - 673000) * 0.39;
    } else if (gross <= 1817000) {
      tax = 251258 + (gross - 857900) * 0.41;
    } else {
      tax = 644489 + (gross - 1817000) * 0.45;
    }

    const rebate = 17235;
    const finalTax = Math.max(0, tax - rebate);

    return {
      gross: gross,
      tax: finalTax,
      net: gross - finalTax,
      effectiveRate: ((finalTax / gross) * 100).toFixed(2)
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResults(null);

    const numIncome = parseFloat(income.replace(/,/g, ''));

    if (!income || isNaN(numIncome) || numIncome < 0) {
      setError('Please enter a valid annual income');
      return;
    }

    setIsCalculating(true);

    await new Promise(resolve => setTimeout(resolve, 1600));

    const calculation = calculateTax(numIncome);
    setResults(calculation);
    setIsCalculating(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatInput = (value) => {
    const numbers = value.replace(/[^0-9]/g, '');
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Hero Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex justify-center gap-6 text-lg font-medium mb-4">
            <Link to="/Basic"><p className="p-2 hover:text-orange-600">Basic Calculator</p></Link>
            <Link to="/BBBEE"><p className="p-2 hover:text-orange-600">B-BBEE Calculator</p></Link>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Tax Calculator 2025/26
          </h1>
          <p className="text-xl text-gray-600">Calculate your take home</p>
          <div className="flex justify-center mt-4">
            <Sparkles className="w-8 h-8 text-orange-500 animate-pulse" />
          </div>
        </div>

        {/* Calculator Card */}
        <div className="backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/30 p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <Calculator className="w-10 h-10 text-orange-600" />
            <h2 className="text-3xl font-bold text-gray-800">Calculate Your Take-Home Pay</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Annual Gross Income (before tax)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-500">
                  R
                </span>
                <input
                  type="text"
                  placeholder="e.g. 750,000"
                  value={income}
                  onChange={(e) => setIncome(formatInput(e.target.value))}
                  className="w-full pl-12 pr-4 py-5 text-2xl font-medium rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all outline-none"
                />
              </div>
              {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={isCalculating}
              className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-xl py-5 rounded-2xl shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isCalculating ? (
                <>
                  <div className="animate-spin rounded-full h-7 w-7 border-4 border-white border-t-transparent"></div>
                  Calculating...
                </>
              ) : (
                <>
                  Calculate My Tax
                  <ArrowRight className="w-7 h-7" />
                </>
              )}
            </button>
          </form>

          {/* Results Section */}
          {isCalculating && (
            <div className="mt-12 text-center">
              <div className="inline-flex items-center gap-4 text-2xl font-semibold text-gray-600">
                <div className="animate-bounce">Calculating</div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}

          {results && !isCalculating && (
            <div className="mt-12 p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl border-2 border-orange-200 animate-slide-up">
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
                Your Results (After Primary Rebate)
              </h3>

              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="bg-white/70 rounded-2xl p-6 shadow-lg">
                  <p className="text-gray-600 text-sm uppercase tracking-wider">Gross Income</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">
                    {formatCurrency(results.gross)}
                  </p>
                </div>

                <div className="bg-red-50 rounded-2xl p-6 shadow-lg border-2 border-red-200">
                  <p className="text-red-600 text-sm uppercase tracking-wider">Total Tax</p>
                  <p className="text-3xl font-bold text-red-600 mt-2">
                    -{formatCurrency(results.tax)}
                  </p>
                </div>

                <div className="bg-green-50 rounded-2xl p-6 shadow-lg border-2 border-green-300">
                  <p className="text-green-700 text-sm uppercase tracking-wider font-semibold">
                    Take-Home Pay
                  </p>
                  <p className="text-4xl font-extrabold text-green-700 mt-2">
                    {formatCurrency(results.net)}
                  </p>
                  <p className="text-lg text-green-600 mt-1">per year</p>
                </div>
              </div>

              <div className="text-center mt-8">
                <p className="text-gray-600">
                  That's <span className="font-bold text-green-600">
                    {formatCurrency(results.net / 12)}
                  </span> per month after tax
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          Based on 2025/2026 SARS tax tables • For learning purposes (excludes medical credits, additional rebates, deductions)
        </p>
      </div>
    </div>
  );
};

export default Tax;