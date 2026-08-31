import { useState } from "react";

import {
  Sparkles,
  Search,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  BadgeIndianRupee,
  Target,
} from "lucide-react";

import SchemeModal from "../components/SchemeModal";
import { schemes } from "../data/schemes";

function GovernmentBenefitNavigator() {
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSchemes = schemes.filter(
    (scheme) =>
      scheme.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      scheme.category
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const topScheme = [...schemes].sort(
    (a, b) => b.match - a.match
  )[0];

  return (
    <div className="space-y-8 pb-10">

      {/* HERO SECTION */}

      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#123C35] to-[#1A564B] p-8 text-white">

        <div className="max-w-4xl">

          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">

            <Sparkles size={16} />
            AI Powered Recommendation Engine

          </div>

          <h1 className="mt-5 text-4xl font-bold">
            Government Benefit Navigator
          </h1>

          <p className="mt-4 max-w-3xl text-white/80 leading-7">
            Discover government schemes, financial support,
            subsidies, and funding opportunities tailored to
            your financial profile and future goals.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">

            <span className="rounded-full bg-[#B9E8D0] px-4 py-2 text-sm font-medium text-[#123C35]">
              Eligibility Analysis
            </span>

            <span className="rounded-full bg-[#B9E8D0] px-4 py-2 text-sm font-medium text-[#123C35]">
              AI Match Score
            </span>

            <span className="rounded-full bg-[#B9E8D0] px-4 py-2 text-sm font-medium text-[#123C35]">
              Application Guidance
            </span>

          </div>

        </div>

      </section>

      {/* TOP RECOMMENDATION */}

      <section className="rounded-3xl border border-[#CDEBDD] bg-[#F0FAF5] p-6">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-wide text-[#123C35]">
              Recommended For You
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#0F172A]">
              {topScheme.name}
            </h2>

            <p className="mt-2 text-slate-600">
              {topScheme.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">

              <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
                <p className="text-xs text-slate-400">
                  Match Score
                </p>

                <p className="text-lg font-bold text-[#123C35]">
                  {topScheme.match}%
                </p>
              </div>

              <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
                <p className="text-xs text-slate-400">
                  Category
                </p>

                <p className="text-lg font-bold">
                  {topScheme.category}
                </p>
              </div>

            </div>

          </div>

          <button
            onClick={() =>
              setSelectedScheme(topScheme)
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#123C35] px-5 py-3 font-semibold text-white transition hover:bg-[#0F172A]"
          >
            View Details
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* SEARCH */}

      <section>

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search government schemes..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none focus:border-[#123C35]"
          />

        </div>

      </section>

      {/* MATCH ANALYSIS */}

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-2">

          <TrendingUp
            size={22}
            className="text-[#123C35]"
          />

          <h2 className="text-xl font-bold">
            AI Match Analysis
          </h2>

        </div>

        <div className="space-y-5">

          {schemes.map((scheme) => (

            <div key={scheme.id}>

              <div className="mb-2 flex items-center justify-between">

                <span className="font-medium">
                  {scheme.name}
                </span>

                <span className="font-bold text-[#123C35]">
                  {scheme.match}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">

                <div
                  className="h-full rounded-full bg-[#123C35]"
                  style={{
                    width: `${scheme.match}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* SCHEMES */}

      <section>

        <div className="mb-5">

          <h2 className="text-2xl font-bold text-[#0F172A]">
            Available Government Benefits
          </h2>

          <p className="mt-1 text-slate-500">
            Explore schemes recommended for your profile.
          </p>

        </div>

        <div className="grid gap-6 lg:grid-cols-3">

          {filteredSchemes.map((scheme) => (

            <div
              key={scheme.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              <div className="flex items-center justify-between">

                <span className="rounded-full bg-[#E9F7F0] px-3 py-1 text-xs font-bold text-[#123C35]">
                  {scheme.match}% Match
                </span>

                <ShieldCheck
                  size={18}
                  className="text-[#123C35]"
                />

              </div>

              <h3 className="mt-4 text-xl font-bold">
                {scheme.name}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {scheme.category}
              </p>

              <p className="mt-4 text-sm leading-6 text-slate-600">
                {scheme.description}
              </p>

              <div className="mt-5">

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                  <div
                    className="h-full rounded-full bg-[#123C35]"
                    style={{
                      width: `${scheme.match}%`,
                    }}
                  />

                </div>

              </div>

              <button
                onClick={() =>
                  setSelectedScheme(scheme)
                }
                className="mt-6 inline-flex items-center gap-2 font-semibold text-[#123C35]"
              >
                View Details
                <ArrowRight size={16} />
              </button>

            </div>

          ))}

        </div>

      </section>

      {/* WHY RECOMMENDED */}

      <section className="rounded-3xl border border-slate-200 bg-white p-6">

        <div className="mb-6 flex items-center gap-2">

          <Target
            size={22}
            className="text-[#123C35]"
          />

          <h2 className="text-xl font-bold">
            Why These Recommendations?
          </h2>

        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-slate-50 p-5">

            <CheckCircle2
              className="mb-3 text-green-600"
            />

            Strong repayment potential based on
            current financial profile.

          </div>

          <div className="rounded-xl bg-slate-50 p-5">

            <CheckCircle2
              className="mb-3 text-green-600"
            />

            Matches savings behaviour and
            financial health indicators.

          </div>

          <div className="rounded-xl bg-slate-50 p-5">

            <CheckCircle2
              className="mb-3 text-green-600"
            />

            Suitable for business growth and
            working capital requirements.

          </div>

          <div className="rounded-xl bg-slate-50 p-5">

            <CheckCircle2
              className="mb-3 text-green-600"
            />

            Government-backed support with
            reduced financial risk.

          </div>

        </div>

      </section>

      {/* ROADMAP */}

      <section className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6">

        <h2 className="text-2xl font-bold">
          Future Roadmap
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-white p-4">
            ✓ Real-Time Government Data Sync
          </div>

          <div className="rounded-xl bg-white p-4">
            ✓ Auto Eligibility Verification
          </div>

          <div className="rounded-xl bg-white p-4">
            ✓ AI Document Preparation
          </div>

          <div className="rounded-xl bg-white p-4">
            ✓ One-Click Application Assistance
          </div>

          <div className="rounded-xl bg-white p-4">
            ✓ Multi-language Support
          </div>

          <div className="rounded-xl bg-white p-4">
            ✓ Application Tracking Dashboard
          </div>

        </div>

      </section>

      {/* MODAL */}

      <SchemeModal
        scheme={selectedScheme}
        onClose={() =>
          setSelectedScheme(null)
        }
      />

    </div>
  );
}

export default GovernmentBenefitNavigator;