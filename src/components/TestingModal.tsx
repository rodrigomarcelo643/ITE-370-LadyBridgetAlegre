import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  runUnitTests,
  runIntegrationTests,
  runSecurityTests,
  type TestResult,
  type SecurityTestResult,
} from "../services/authService";

type Tab = "unit" | "integration" | "security";

interface Props {
  onClose: () => void;
}

function Badge({ pass }: { pass: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border ${
        pass
          ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
          : "bg-red-500/15 text-red-400 border-red-500/30"
      }`}
    >
      {pass ? "✓ PASS" : "✕ FAIL"}
    </span>
  );
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const rowVariant = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

function UnitPanel({ results }: { results: TestResult[] }) {
  const passed = results.filter((r) => r.passed).length;
  return (
    <motion.div className="space-y-4" variants={stagger} initial="hidden" animate="show">
      <motion.div
        variants={rowVariant}
        className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-300 leading-relaxed"
      >
        <strong>Unit Testing</strong> checks individual functions in isolation. Here we test{" "}
        <code className="bg-indigo-900/40 px-1.5 py-0.5 rounded text-xs">attemptLogin()</code> with
        valid, invalid, and edge-case inputs to verify it behaves correctly on its own.
      </motion.div>

      <motion.div variants={rowVariant} className="flex items-center justify-between text-xs text-gray-500 px-1">
        <span className="uppercase tracking-wider font-semibold">Test Cases</span>
        <span className={`font-bold ${passed === results.length ? "text-emerald-400" : "text-red-400"}`}>
          {passed}/{results.length} passed
        </span>
      </motion.div>

      {results.map((r, i) => (
        <motion.div
          key={i}
          variants={rowVariant}
          className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-gray-600/60 transition"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm text-gray-200 font-medium">{r.name}</span>
            <Badge pass={r.passed} />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-3">
            <div className="bg-gray-900/60 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-600 mb-0.5">Expected</p>
              <p className="text-xs text-gray-300 font-mono">{r.expected}</p>
            </div>
            <div className="bg-gray-900/60 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-600 mb-0.5">Actual</p>
              <p className="text-xs text-gray-300 font-mono">{r.actual}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

function IntegrationPanel({ results }: { results: TestResult[] }) {
  const passed = results.filter((r) => r.passed).length;
  return (
    <motion.div className="space-y-4" variants={stagger} initial="hidden" animate="show">
      <motion.div
        variants={rowVariant}
        className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-4 text-sm text-violet-300 leading-relaxed"
      >
        <strong>Integration Testing</strong> verifies the full login flow — input validation →
        sanitization → auth check → response — works securely end-to-end, not just each piece alone.
      </motion.div>

      {/* Flow diagram */}
      <motion.div
        variants={rowVariant}
        className="flex items-center justify-between gap-1 bg-gray-800/40 border border-gray-700/40 rounded-xl px-4 py-3"
      >
        {["Validate", "Sanitize", "Auth Check", "Response"].map((s, i, arr) => (
          <div key={s} className="flex items-center gap-1">
            <span className="text-xs text-gray-400 font-medium">{s}</span>
            {i < arr.length - 1 && <span className="text-gray-700 text-xs">→</span>}
          </div>
        ))}
      </motion.div>

      <motion.div variants={rowVariant} className="flex items-center justify-between text-xs text-gray-500 px-1">
        <span className="uppercase tracking-wider font-semibold">Test Cases</span>
        <span className={`font-bold ${passed === results.length ? "text-emerald-400" : "text-red-400"}`}>
          {passed}/{results.length} passed
        </span>
      </motion.div>

      {results.map((r, i) => (
        <motion.div
          key={i}
          variants={rowVariant}
          className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-gray-600/60 transition"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm text-gray-200 font-medium">{r.name}</span>
            <Badge pass={r.passed} />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-3">
            <div className="bg-gray-900/60 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-600 mb-0.5">Expected</p>
              <p className="text-xs text-gray-300 font-mono">{r.expected}</p>
            </div>
            <div className="bg-gray-900/60 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-600 mb-0.5">Actual</p>
              <p className="text-xs text-gray-300 font-mono">{r.actual}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

function SecurityPanel({ results }: { results: SecurityTestResult[] }) {
  const blocked = results.filter((r) => r.blocked).length;
  return (
    <motion.div className="space-y-4" variants={stagger} initial="hidden" animate="show">
      <motion.div
        variants={rowVariant}
        className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 text-sm text-rose-300 leading-relaxed"
      >
        <strong>Security Testing</strong> simulates penetration-style / fuzz testing — sending known
        malicious patterns (SQL injection, XSS) to verify the system blocks them before they reach
        any processing logic.
      </motion.div>

      <motion.div variants={rowVariant} className="flex items-center justify-between text-xs text-gray-500 px-1">
        <span className="uppercase tracking-wider font-semibold">Attack Inputs</span>
        <span className={`font-bold ${blocked === results.length ? "text-emerald-400" : "text-red-400"}`}>
          {blocked}/{results.length} blocked
        </span>
      </motion.div>

      {results.map((r, i) => (
        <motion.div
          key={i}
          variants={rowVariant}
          className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-gray-600/60 transition"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">{r.type}</p>
              <code className="text-xs text-amber-300/90 font-mono break-all">{r.input}</code>
            </div>
            <Badge pass={r.blocked} />
          </div>
        </motion.div>
      ))}

      <motion.div
        variants={rowVariant}
        className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 text-xs text-gray-500 leading-relaxed"
      >
        <span className="text-gray-300 font-semibold">Secure Debugging: </span>
        The system returns a generic{" "}
        <code className="bg-gray-700/60 px-1.5 py-0.5 rounded text-gray-300">"Invalid characters detected"</code>{" "}
        message — never a raw SQL error or stack trace that could help an attacker.
      </motion.div>
    </motion.div>
  );
}

const TABS: { id: Tab; label: string; icon: string; activeClass: string }[] = [
  { id: "unit", label: "Unit", icon: "🧪", activeClass: "text-indigo-400 border-indigo-500" },
  { id: "integration", label: "Integration", icon: "🔗", activeClass: "text-violet-400 border-violet-500" },
  { id: "security", label: "Security", icon: "🛡️", activeClass: "text-rose-400 border-rose-500" },
];

export default function TestingModal({ onClose }: Props) {
  const [tab, setTab] = useState<Tab>("unit");

  const unitResults = useMemo(() => runUnitTests(), []);
  const integrationResults = useMemo(() => runIntegrationTests(), []);
  const securityResults = useMemo(() => runSecurityTests(), []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full max-w-2xl bg-gray-900 border border-gray-700/80 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
            <div>
              <h2 className="text-base font-bold text-white">Testing Results</h2>
              <p className="text-xs text-gray-500 mt-0.5">ITE 370 Module 10 — Unit · Integration · Security</p>
            </div>
            <motion.button
              onClick={onClose}
              className="text-gray-600 hover:text-white transition p-1.5 rounded-lg hover:bg-gray-800"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 px-4 pt-3 pb-0 border-b border-gray-800">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-t-lg transition border-b-2 -mb-px ${
                  tab === t.id ? t.activeClass : "border-transparent text-gray-500 hover:text-gray-300"
                }`}
              >
                <span>{t.icon}</span>
                {t.label}
                {tab === t.id && (
                  <motion.div
                    className="absolute inset-0 rounded-t-lg bg-white/[0.03]"
                    layoutId="tab-bg"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="overflow-y-auto p-6 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                {tab === "unit" && <UnitPanel results={unitResults} />}
                {tab === "integration" && <IntegrationPanel results={integrationResults} />}
                {tab === "security" && <SecurityPanel results={securityResults} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
