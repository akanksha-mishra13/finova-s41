import { useState, useEffect } from "react";

import {
  ShieldCheck,
  Lock,
  Database,
  Download,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle,
  AlertTriangle,
  Fingerprint,
  ShieldAlert,
  KeyRound,
} from "lucide-react";

function PrivacyVault() {
  const [aiAccess, setAiAccess] =
    useState(true);

  const [budgetAnalysis, setBudgetAnalysis] =
    useState(true);

  const [goalTracking, setGoalTracking] =
    useState(true);

  const [schemeMatching, setSchemeMatching] =
    useState(true);

  const [showData, setShowData] =
    useState(false);

  const [twoFactorEnabled, setTwoFactorEnabled] =
    useState(false);

  const [autoDeleteAI, setAutoDeleteAI] =
    useState(true);

  const [privacyMode, setPrivacyMode] =
    useState(false);

    useEffect(() => {
  const saved =
    localStorage.getItem(
      "privacySettings"
    );

  if (saved) {
    const data = JSON.parse(saved);

    setAiAccess(data.aiAccess ?? true);
    setBudgetAnalysis(
      data.budgetAnalysis ?? true
    );
    setGoalTracking(
      data.goalTracking ?? true
    );
    setSchemeMatching(
      data.schemeMatching ?? true
    );
    setTwoFactorEnabled(
      data.twoFactorEnabled ?? false
    );
    setAutoDeleteAI(
      data.autoDeleteAI ?? true
    );
    setPrivacyMode(
      data.privacyMode ?? false
    );
  }
}, []);

useEffect(() => {
  localStorage.setItem(
    "privacySettings",
    JSON.stringify({
      aiAccess,
      budgetAnalysis,
      goalTracking,
      schemeMatching,
      twoFactorEnabled,
      autoDeleteAI,
      privacyMode,
    })
  );
}, [
  aiAccess,
  budgetAnalysis,
  goalTracking,
  schemeMatching,
  twoFactorEnabled,
  autoDeleteAI,
  privacyMode,
]);

const handleDownload = () => {
  const data = {
    aiAccess,
    budgetAnalysis,
    goalTracking,
    schemeMatching,
    twoFactorEnabled,
    autoDeleteAI,
    privacyMode,
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    {
      type: "application/json",
    }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;
  link.download =
    "finova-privacy-data.json";

  link.click();

  URL.revokeObjectURL(url);
};

const handleDeleteData = () => {
  localStorage.removeItem(
    "privacySettings"
  );

  setAiAccess(true);
  setBudgetAnalysis(true);
  setGoalTracking(true);
  setSchemeMatching(true);
  setTwoFactorEnabled(false);
  setAutoDeleteAI(true);
  setPrivacyMode(false);

  alert(
    "Privacy settings deleted successfully."
  );
};

  return (
    <div className="min-h-screen">

      {/* HEADER */}

      <div className="mb-8 flex items-center gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#123C35] text-white">

          <ShieldCheck size={28} />

        </div>

        <div>

          <h1 className="text-3xl font-bold text-[#123C35]">
            Privacy Vault
          </h1>

          <p className="text-slate-500">
            Control how your financial data is used inside Finova
          </p>

        </div>

      </div>

      {/* SECURITY STATUS */}

      <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-6">

        <div className="flex items-center gap-3">

          <CheckCircle
            size={24}
            className="text-green-600"
          />

          <div>

            <h3 className="font-semibold text-green-700">
              Your Data Is Protected
            </h3>

            <p className="text-sm text-green-600">
              All sensitive financial information is secured
              using enterprise-grade encryption.
            </p>

          </div>

        </div>

      </div>

      {/* DATA STORED */}

      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center gap-3">

          <Database
            size={22}
            className="text-[#123C35]"
          />

          <h2 className="text-xl font-bold text-[#123C35]">
            Data Stored
          </h2>

        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-[#F7F9F8] p-4">
            Name
          </div>

          <div className="rounded-xl bg-[#F7F9F8] p-4">
            Email Address
          </div>

          <div className="rounded-xl bg-[#F7F9F8] p-4">
            Budget Data
          </div>

          <div className="rounded-xl bg-[#F7F9F8] p-4">
            Financial Goals
          </div>

          <div className="rounded-xl bg-[#F7F9F8] p-4">
            AI Chat History
          </div>

          <div className="rounded-xl bg-[#F7F9F8] p-4">
            Scheme Recommendations
          </div>

        </div>

      </div>

      {/* CONSENT MANAGEMENT */}
      {/* ADVANCED PRIVACY CONTROLS */}

<div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

  <div className="mb-5 flex items-center gap-3">

    <Fingerprint
      size={22}
      className="text-[#123C35]"
    />

    <h2 className="text-xl font-bold text-[#123C35]">
      Advanced Privacy Controls
    </h2>

  </div>

  <div className="space-y-5">

    {/* 2FA */}

    <div className="flex items-center justify-between">

      <div>

        <h4 className="font-medium">
          Two Factor Authentication
        </h4>

        <p className="text-sm text-slate-500">
          Extra protection during login
        </p>

      </div>

      <input
        type="checkbox"
        checked={twoFactorEnabled}
        onChange={() =>
          setTwoFactorEnabled(
            !twoFactorEnabled
          )
        }
        className="h-5 w-5"
      />

    </div>

    {/* Auto Delete */}

    <div className="flex items-center justify-between">

      <div>

        <h4 className="font-medium">
          Auto Delete AI Chats
        </h4>

        <p className="text-sm text-slate-500">
          Delete AI conversations after 30 days
        </p>

      </div>

      <input
        type="checkbox"
        checked={autoDeleteAI}
        onChange={() =>
          setAutoDeleteAI(
            !autoDeleteAI
          )
        }
        className="h-5 w-5"
      />

    </div>

    {/* Privacy Mode */}

    <div className="flex items-center justify-between">

      <div>

        <h4 className="font-medium">
          Privacy Mode
        </h4>

        <p className="text-sm text-slate-500">
          Hide balances and sensitive financial data
        </p>

      </div>

      <input
        type="checkbox"
        checked={privacyMode}
        onChange={() =>
          setPrivacyMode(
            !privacyMode
          )
        }
        className="h-5 w-5"
      />

    </div>

  </div>

</div>

      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-xl font-bold text-[#123C35]">
          Consent Management
        </h2>

        <div className="space-y-5">

          <div className="flex items-center justify-between">

            <div>

              <h4 className="font-medium">
                AI Financial Insights
              </h4>

              <p className="text-sm text-slate-500">
                Allow Finova AI to analyze your data
              </p>

            </div>

            <input
              type="checkbox"
              checked={aiAccess}
              onChange={() =>
                setAiAccess(!aiAccess)
              }
              className="h-5 w-5"
            />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <h4 className="font-medium">
                Budget Analysis
              </h4>

              <p className="text-sm text-slate-500">
                Allow budget recommendations
              </p>

            </div>

            <input
              type="checkbox"
              checked={budgetAnalysis}
              onChange={() =>
                setBudgetAnalysis(
                  !budgetAnalysis
                )
              }
              className="h-5 w-5"
            />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <h4 className="font-medium">
                Goal Tracking
              </h4>

              <p className="text-sm text-slate-500">
                Allow goal progress tracking
              </p>

            </div>

            <input
              type="checkbox"
              checked={goalTracking}
              onChange={() =>
                setGoalTracking(
                  !goalTracking
                )
              }
              className="h-5 w-5"
            />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <h4 className="font-medium">
                Government Scheme Matching
              </h4>

              <p className="text-sm text-slate-500">
                Match schemes using your profile
              </p>

            </div>

            <input
              type="checkbox"
              checked={schemeMatching}
              onChange={() =>
                setSchemeMatching(
                  !schemeMatching
                )
              }
              className="h-5 w-5"
            />

          </div>

        </div>

      </div>

      {/* ENCRYPTION */}
{/* ENCRYPTION */}

<div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

  <div className="mb-5 flex items-center gap-3">

    <Lock
      size={22}
      className="text-[#123C35]"
    />

    <h2 className="text-xl font-bold text-[#123C35]">
      Security Status
    </h2>

  </div>

  <div className="grid gap-4 md:grid-cols-4">

    <div className="rounded-2xl bg-[#F7F9F8] p-5">

      <p className="text-sm text-slate-500">
        Encryption
      </p>

      <p className="mt-2 font-bold text-green-600">
        AES-256 Active
      </p>

    </div>

    <div className="rounded-2xl bg-[#F7F9F8] p-5">

      <p className="text-sm text-slate-500">
        AI Access
      </p>

      <p className="mt-2 font-bold text-[#123C35]">
        Controlled
      </p>

    </div>

    <div className="rounded-2xl bg-[#F7F9F8] p-5">

      <p className="text-sm text-slate-500">
        Data Sharing
      </p>

      <p className="mt-2 font-bold text-red-500">
        Disabled
      </p>

    </div>

    <div className="rounded-2xl bg-[#F7F9F8] p-5">

      <p className="text-sm text-slate-500">
        2FA Status
      </p>

      <p className="mt-2 font-bold text-blue-600">
        {twoFactorEnabled
          ? "Enabled"
          : "Disabled"}
      </p>

    </div>

  </div>

</div>
      
      {/* ACCESS LOG */}

      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">

          <h2 className="text-xl font-bold text-[#123C35]">
            Recent Data Access
          </h2>

          <button
            onClick={() =>
              setShowData(!showData)
            }
            className="rounded-lg border px-3 py-2"
          >

            {showData ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}

          </button>

        </div>

        {showData && (

          <div className="mt-4 space-y-3">

            <div className="rounded-xl bg-[#F7F9F8] p-4">
              AI Copilot accessed Goals Data
            </div>

            <div className="rounded-xl bg-[#F7F9F8] p-4">
              Benefit Navigator accessed Income Data
            </div>

            <div className="rounded-xl bg-[#F7F9F8] p-4">
              Dashboard accessed Budget Summary
            </div>

          </div>

        )}

      </div>

      {/* ACTIONS */}

      <div className="grid gap-4 md:grid-cols-2">

        <button
          onClick={handleDownload}
          className="
            flex items-center justify-center gap-3
            rounded-2xl
            bg-[#123C35]
            px-6 py-4
            text-white
            hover:bg-[#0E302B]
          "
        >

          <Download size={20} />

          Download My Data

        </button>

        <button
          onClick={handleDeleteData}
          className="
            flex items-center justify-center gap-3
            rounded-2xl
            border border-red-300
            bg-red-50
            px-6 py-4
            text-red-600
            hover:bg-red-100
          "
        >

          <Trash2 size={20} />

          Delete My Data

        </button>

      </div>
 {/* PRIVACY SCORE */}

<div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

  <div className="flex items-center gap-3">

    <ShieldAlert
      size={24}
      className="text-[#123C35]"
    />

    <h2 className="text-xl font-bold text-[#123C35]">
      Privacy Score
    </h2>

  </div>

  <div className="mt-5">

    <div className="h-4 overflow-hidden rounded-full bg-slate-200">

      <div
        className="h-full rounded-full bg-green-500"
        style={{
          width: "92%",
        }}
      />

    </div>

    <p className="mt-3 font-semibold text-green-600">
      {
  [
    aiAccess,
    budgetAnalysis,
    goalTracking,
    schemeMatching,
    twoFactorEnabled,
    autoDeleteAI,
    privacyMode,
  ].filter(Boolean).length * 14
} / 100 Secure
    </p>

    <p className="text-sm text-slate-500">
      Excellent privacy protection enabled.
    </p>

  </div>

</div>
{/* FUTURE SECURITY FEATURES */}

<div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

  <div className="flex items-center gap-3">

    <KeyRound
      size={24}
      className="text-[#123C35]"
    />

    <h2 className="text-xl font-bold text-[#123C35]">
      Upcoming Security Features
    </h2>

  </div>

  <div className="mt-5 grid gap-4 md:grid-cols-2">

    <div className="rounded-xl bg-[#F7F9F8] p-4">
      Blockchain Consent Tracking
    </div>

    <div className="rounded-xl bg-[#F7F9F8] p-4">
      Aadhaar Masking
    </div>

    <div className="rounded-xl bg-[#F7F9F8] p-4">
      Face ID Login
    </div>

    <div className="rounded-xl bg-[#F7F9F8] p-4">
      AI Risk Detection
    </div>

    <div className="rounded-xl bg-[#F7F9F8] p-4">
      Fraud Alert System
    </div>

    <div className="rounded-xl bg-[#F7F9F8] p-4">
      Data Breach Monitoring
    </div>

  </div>

</div>
      {/* FOOTER */}

      <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-5">

        <div className="flex items-start gap-3">

          <AlertTriangle
            size={22}
            className="mt-1 text-amber-600"
          />

          <div>

            <h3 className="font-semibold text-amber-700">
              Privacy First Architecture
            </h3>

            <p className="mt-1 text-sm text-amber-600">
              Finova follows a user-consent driven model.
              Your data is never shared with third parties
              without explicit permission.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PrivacyVault;