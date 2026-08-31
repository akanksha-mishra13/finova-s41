import {
  X,
  CheckCircle2,
  FileText,
  BadgeIndianRupee,
  ShieldCheck,
  Sparkles,
  ExternalLink,
} from "lucide-react";

function SchemeModal({ scheme, onClose }) {
  if (!scheme) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="sticky top-0 z-10 border-b bg-white px-6 py-5">

          <div className="flex items-start justify-between">

            <div>

              <div className="flex items-center gap-3">

                <span className="rounded-full bg-[#E9F7F0] px-3 py-1 text-xs font-bold text-[#123C35]">
                  {scheme.match}% Match
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {scheme.category}
                </span>

              </div>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A]">
                {scheme.name}
              </h2>

              <p className="mt-2 max-w-2xl text-sm text-slate-500">
                {scheme.description}
              </p>

            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-2 transition hover:bg-slate-100"
            >
              <X size={22} />
            </button>

          </div>

        </div>

        {/* Body */}

        <div className="space-y-8 p-6">

          {/* AI Recommendation */}

          <section className="rounded-2xl border border-[#B9E8D0] bg-[#F0FAF5] p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123C35] text-[#B9E8D0]">
                <Sparkles size={20} />
              </div>

              <div>

                <h3 className="font-bold text-[#123C35]">
                  AI Suitability Analysis
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {scheme.recommendation}
                </p>

                <div className="mt-4">

                  <div className="flex justify-between text-sm">

                    <span className="font-medium">
                      Approval Potential
                    </span>

                    <span className="font-bold text-[#123C35]">
                      {scheme.match}%
                    </span>

                  </div>

                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">

                    <div
                      className="h-full rounded-full bg-[#123C35]"
                      style={{
                        width: `${scheme.match}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* Eligibility */}

          <section>

            <div className="mb-4 flex items-center gap-2">

              <ShieldCheck
                size={20}
                className="text-[#123C35]"
              />

              <h3 className="text-xl font-bold text-[#0F172A]">
                Eligibility Criteria
              </h3>

            </div>

            <div className="grid gap-3 md:grid-cols-2">

              {scheme.eligibility.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4"
                >

                  <CheckCircle2
                    size={18}
                    className="text-green-600"
                  />

                  <span className="text-sm">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </section>

          {/* Benefits */}

          <section>

            <div className="mb-4 flex items-center gap-2">

              <Sparkles
                size={20}
                className="text-[#123C35]"
              />

              <h3 className="text-xl font-bold text-[#0F172A]">
                Key Benefits
              </h3>

            </div>

            <div className="grid gap-3 md:grid-cols-2">

              {scheme.benefits.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-[#F7F9F8] p-4"
                >
                  <div className="flex items-center gap-2">

                    <CheckCircle2
                      size={18}
                      className="text-[#123C35]"
                    />

                    <span className="font-medium">
                      {item}
                    </span>

                  </div>

                </div>
              ))}

            </div>

          </section>

          {/* Documents */}

          <section>

            <div className="mb-4 flex items-center gap-2">

              <FileText
                size={20}
                className="text-[#123C35]"
              />

              <h3 className="text-xl font-bold text-[#0F172A]">
                Required Documents
              </h3>

            </div>

            <div className="grid gap-3 md:grid-cols-2">

              {scheme.documents.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  {item}
                </div>
              ))}

            </div>

          </section>

          {/* Loan Details */}

          <section>

            <div className="mb-4 flex items-center gap-2">

              <BadgeIndianRupee
                size={20}
                className="text-[#123C35]"
              />

              <h3 className="text-xl font-bold text-[#0F172A]">
                Funding / Loan Details
              </h3>

            </div>

            <div className="space-y-3">

              {scheme.loanDetails.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-[#123C35] p-4 text-white"
                >
                  {item}
                </div>
              ))}

            </div>

          </section>

          {/* Why Recommended */}

          <section className="rounded-2xl bg-slate-50 p-5">

            <h3 className="text-lg font-bold text-[#0F172A]">
              Why Finova Recommends This Scheme
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-slate-600">

              <li>
                ✓ Suitable for your financial profile
              </li>

              <li>
                ✓ Strong approval potential
              </li>

              <li>
                ✓ Aligns with your savings and growth goals
              </li>

              <li>
                ✓ Government-backed financial support
              </li>

            </ul>

          </section>

          {/* Future Features */}

          <section className="rounded-2xl border border-dashed border-slate-300 p-5">

            <h3 className="text-lg font-bold text-[#0F172A]">
              Future Enhancement
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">

              <div>
                ✓ Auto Eligibility Verification
              </div>

              <div>
                ✓ AI Document Preparation
              </div>

              <div>
                ✓ Application Status Tracking
              </div>

              <div>
                ✓ One-Click Scheme Application
              </div>

            </div>

          </section>

          {/* Footer */}

          <div className="border-t pt-6">

            <a
              href={scheme.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#123C35] px-5 py-3 font-semibold text-white transition hover:bg-[#0F172A]"
            >
              Visit Official Website
              <ExternalLink size={16} />
            </a>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SchemeModal;