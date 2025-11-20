import React, { useState } from "react";
import { Building2, ArrowRight, Sparkles, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function BBBEE() {
  const [form, setForm] = useState({
    companyName: "",
    address: "",
    contact: "",
    email: "",
    beeScore: "",
    annualReturn: "",
    blackOwnership: "",
    employees: "",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formatInput = (value) => {
    const numbers = value.replace(/[^0-9]/g, "");
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const calculateBBBEE = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const revenue = Number(form.annualReturn.replace(/,/g, ""));
    const ownership = Number(form.blackOwnership);

    if (!revenue || !ownership) {
      setError("Please enter valid Annual Revenue and Black Ownership %");
      return;
    }

    setIsCalculating(true);
    await new Promise((res) => setTimeout(res, 1500));

    let entityType = "";
    let qualification = "";
    let explanation = "";

    if (revenue < 10000000) {
      entityType = "Exempted Micro Enterprise (EME)";
      qualification = "✔ Automatically Compliant";
      explanation = "EMEs under R10 million revenue have no sub-minimum requirements.";
    } else if (revenue >= 10000000 && revenue <= 50000000) {
      entityType = "Qualifying Small Enterprise (QSE)";

      if (ownership >= 40) {
        qualification = "✔ Meets Required Sub-Minimum";
        explanation = "QSEs must meet 40% ownership + 1 other priority element.";
      } else {
        qualification = "✘ Ownership Sub-Minimum Not Met";
        explanation = "QSEs require at least 40% ownership to qualify.";
      }
    } else {
      entityType = "Generic Enterprise";

      if (ownership >= 40) {
        qualification = "✔ Meets Generic Sub-Minimum";
        explanation = "Generic entities must meet 40% average of 3 priority elements.";
      } else {
        qualification = "⚠ Eligible for YES Level Up";
        explanation =
          "Generic entities may qualify for YES Level Up even with low Black Ownership.";
      }
    }

    setResult({
      entityType,
      qualification,
      explanation,
      revenue,
      ownership,
    });

    setIsCalculating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">

        {/* Top Navigation + Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex justify-center gap-6 text-lg font-medium mb-4">
            <Link to="/Tax"><p className="p-2 hover:text-blue-600">Tax Calculator</p></Link>
            <Link to="/Basic"><p className="p-2 hover:text-blue-600">Basic Calculator</p></Link>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent mb-4">
            B-BBEE Calculator
          </h1>

          <p className="text-xl text-gray-600">
            Determine your entity category and qualification status
          </p>

          <div className="flex justify-center mt-4">
            <Sparkles className="w-8 h-8 text-blue-500 animate-pulse" />
          </div>
        </div>

        {/* Calculator Card */}
        <div className="backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/40 p-10">
          <div className="flex items-center gap-3 mb-8">
            <Building2 className="w-10 h-10 text-blue-700" />
            <h2 className="text-3xl font-bold text-gray-900">
              Company Information
            </h2>
          </div>

          <form onSubmit={calculateBBBEE} className="space-y-6">
            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { name: "companyName", placeholder: "Company Name" },
                { name: "address", placeholder: "Company Address" },
                { name: "contact", placeholder: "Contact Number" },
                { name: "email", placeholder: "Email Address" },
                { name: "beeScore", placeholder: "Current BEE Score" },
                {
                  name: "annualReturn",
                  placeholder: "Annual Revenue (R)",
                  format: true,
                },
                { name: "blackOwnership", placeholder: "Black Ownership %" },
                { name: "employees", placeholder: "Number of Employees" },
              ].map((field, idx) => (
                <input
                  key={idx}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={(e) =>
                    field.format
                      ? setForm({
                          ...form,
                          [field.name]: formatInput(e.target.value),
                        })
                      : handleChange(e)
                  }
                  className="w-full p-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                />
              ))}
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {/* Button */}
            <button
              type="submit"
              disabled={isCalculating}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white text-xl font-bold py-5 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isCalculating ? (
                <>
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-white border-t-transparent"></div>
                  Processing...
                </>
              ) : (
                <>
                  Calculate BBBEE Status
                  <ArrowRight className="w-7 h-7" />
                </>
              )}
            </button>
          </form>

          {/* RESULTS */}
          {result && (
            <div className="mt-10 p-8 rounded-2xl bg-gray-50 border border-gray-200 animate-fade-in">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Professional Summary
              </h2>

              <div className="space-y-3 text-lg">
                <p>
                  <span className="font-semibold">Entity Type:</span>{" "}
                  {result.entityType}
                </p>

                <p className="font-semibold flex items-center gap-2">
                  <BadgeCheck className="w-6 h-6 text-blue-600" />
                  {result.qualification}
                </p>

                <p className="text-gray-700">{result.explanation}</p>

                <hr className="my-4 border-gray-300" />

                <p>
                  <span className="font-semibold">Annual Revenue:</span>{" "}
                  R{result.revenue.toLocaleString()}
                </p>

                <p>
                  <span className="font-semibold">Black Ownership:</span>{" "}
                  {result.ownership}%
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
