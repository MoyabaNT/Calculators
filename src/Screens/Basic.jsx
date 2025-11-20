import React, { useState } from "react";
import { Calculator, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Basic() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (type) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("Please enter valid numbers.");
      return;
    }

    let answer = 0;

    switch (type) {
      case "add":
        answer = a + b;
        break;
      case "subtract":
        answer = a - b;
        break;
      case "multiply":
        answer = a * b;
        break;
      case "divide":
        answer = b !== 0 ? a / b : "Cannot divide by 0";
        break;
      default:
        answer = 0;
    }

    setResult(answer);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">

        {/* Header / Nav */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex justify-center gap-6 text-lg font-medium mb-4">
            <Link to="/Tax"><p className="p-2 hover:text-pink-600">Tax Calculator</p></Link>
            <Link to="/BBBEE"><p className="p-2 hover:text-pink-600">B-BBEE Calculator</p></Link>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-700 to-purple-700 bg-clip-text text-transparent mb-4">
            Basic Calculator
          </h1>

          <p className="text-xl text-gray-600">Perform quick mathematical calculations</p>

          <div className="flex justify-center mt-4">
            <Sparkles className="w-8 h-8 text-pink-500 animate-pulse" />
          </div>
        </div>

        {/* Calculator Card */}
        <div className="backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/40 p-10">
          <div className="flex items-center gap-3 mb-8">
            <Calculator className="w-10 h-10 text-pink-700" />
            <h2 className="text-3xl font-bold text-gray-900">
              Enter Your Numbers
            </h2>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <input
              type="number"
              placeholder="Enter first number"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              className="w-full p-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
            />

            <input
              type="number"
              placeholder="Enter second number"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              className="w-full p-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
            />
          </div>

          {/* Operation Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <button
              onClick={() => calculate("add")}
              className="py-3 px-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 text-lg shadow-lg transition-all"
            >
              Add +
            </button>

            <button
              onClick={() => calculate("subtract")}
              className="py-3 px-4 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 text-lg shadow-lg transition-all"
            >
              Minus −
            </button>

            <button
              onClick={() => calculate("multiply")}
              className="py-3 px-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 text-lg shadow-lg transition-all"
            >
              Multiply ×
            </button>

            <button
              onClick={() => calculate("divide")}
              className="py-3 px-4 bg-pink-600 text-white rounded-2xl hover:bg-pink-700 text-lg shadow-lg transition-all"
            >
              Divide ÷
            </button>
          </div>

          {/* Result Box */}
          {result !== null && (
            <div className="p-6 bg-gray-100 rounded-2xl shadow-inner text-center">
              <h3 className="text-2xl font-bold text-gray-800">Result:</h3>
              <p className="text-3xl font-extrabold text-pink-700 mt-2">{result}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
