import { useMemo, useState } from "react";
import {
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Landmark,
  Brain,
} from "lucide-react";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

import { financialData } from "../data/financialData";

function FinancialAssistant() {
  const [loanAmount, setLoanAmount] =
    useState(200000);

  const [interestRate, setInterestRate] =
    useState(10);

  const [tenure, setTenure] =
    useState(24);

  const readinessScore = useMemo(() => {
    const incomeScore = Math.min(
      (financialData.income / 70000) * 25,
      25
    );

    const savingsScore = Math.min(
      (financialData.savingsRate / 50) * 25,
      25
    );

    const emergencyScore = Math.min(
      (financialData.emergencyFund / 100) * 25,
      25
    );

    const expenseScore = Math.max(
      0,
      25 -
        (financialData.expenses /
          financialData.income) *
          25
    );

    return Math.round(
      incomeScore +
        savingsScore +
        emergencyScore +
        expenseScore
    );
  }, []);

  const emi = useMemo(() => {
    const monthlyRate =
      interestRate / 12 / 100;

    const months = tenure;

    const emiValue =
      (loanAmount *
        monthlyRate *
        Math.pow(
          1 + monthlyRate,
          months
        )) /
      (Math.pow(
        1 + monthlyRate,
        months
      ) -
        1);

    return Math.round(emiValue);
  }, [
    loanAmount,
    interestRate,
    tenure,
  ]);

  const projectedScore = Math.max(
    readinessScore -
      Math.round(emi / 2500),
    35
  );

  const radarData = [
    {
      subject: "Income",
      value: 88,
    },
    {
      subject: "Savings",
      value: 82,
    },
    {
      subject: "Emergency",
      value: 68,
    },
    {
      subject: "Debt",
      value: 74,
    },
    {
      subject: "Discipline",
      value: 80,
    },
  ];

  const schemes = [
    {
      name: "PM SVANidhi",
      benefit:
        "Working capital support",
    },
    {
      name: "MUDRA Loan",
      benefit:
        "Micro business funding",
    },
    {
      name: "PMEGP",
      benefit:
        "Subsidy support",
    },
  ];

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-[#123C35] p-6 text-white">

        <h1 className="text-3xl font-bold">
          Financial Assistant
        </h1>

        <p className="mt-2 text-white/70">
          AI-powered financial decision
          support
        </p>

      </div>

      <div className="grid gap-4 md:grid-cols-3">

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-sm text-slate-500">
            Credit Readiness
          </h3>

          <p className="mt-3 text-5xl font-bold text-[#123C35]">
            {readinessScore}
          </p>

          <p className="mt-2 text-sm">
            out of 100
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-sm text-slate-500">
            Monthly Savings
          </h3>

          <p className="mt-3 text-3xl font-bold">
            ₹{financialData.savings}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-sm text-slate-500">
            Health Score
          </h3>

          <p className="mt-3 text-3xl font-bold">
            {financialData.healthScore}
          </p>
        </div>

      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-4 text-xl font-bold">
          Financial Profile
        </h2>

        <div style={{ height: 300 }}>
          <ResponsiveContainer>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <Radar
                dataKey="value"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-4 text-xl font-bold">
          Loan Impact Analyzer
        </h2>

        <div className="grid gap-4 md:grid-cols-3">

          <input
            type="number"
            value={loanAmount}
            onChange={(e) =>
              setLoanAmount(
                Number(e.target.value)
              )
            }
            className="rounded-xl border p-3"
          />

          <input
            type="number"
            value={interestRate}
            onChange={(e) =>
              setInterestRate(
                Number(e.target.value)
              )
            }
            className="rounded-xl border p-3"
          />

          <input
            type="number"
            value={tenure}
            onChange={(e) =>
              setTenure(
                Number(e.target.value)
              )
            }
            className="rounded-xl border p-3"
          />

        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">

          <div className="rounded-xl bg-slate-50 p-4">
            EMI ₹{emi}
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            Current Score {readinessScore}
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            After Loan {projectedScore}
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            Risk {projectedScore < 70 ? "High" : "Moderate"}
          </div>

        </div>

      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-bold">
            Alternative Recommendations
          </h2>

          <ul className="space-y-3">
            <li>Save ₹3000/month</li>
            <li>Delay purchase by 3 months</li>
            <li>Increase emergency fund</li>
            <li>Reduce discretionary spending</li>
          </ul>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-bold">
            Government Schemes
          </h2>

          {schemes.map((scheme) => (
            <div
              key={scheme.name}
              className="mb-3 rounded-xl bg-slate-50 p-4"
            >
              <h3 className="font-semibold">
                {scheme.name}
              </h3>

              <p className="text-sm text-slate-500">
                {scheme.benefit}
              </p>

            </div>
          ))}

        </div>

      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-4 text-xl font-bold">
          AI Action Plan
        </h2>

        <ol className="space-y-3">

          <li>
            1. Increase savings by ₹2,000/month
          </li>

          <li>
            2. Build emergency fund to 90%
          </li>

          <li>
            3. Reduce expenses by 10%
          </li>

          <li>
            4. Expected score improvement:
            {" "}
            {readinessScore}
            →
            {" "}
            {Math.min(
              readinessScore + 12,
              100
            )}
          </li>

        </ol>

      </div>

    </div>
  );
}

export default FinancialAssistant;