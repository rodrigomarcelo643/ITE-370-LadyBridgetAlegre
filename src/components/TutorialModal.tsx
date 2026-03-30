import { AnimatePresence, motion } from "framer-motion";

interface Props {
  step: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onDismiss: () => void;
}

const STEPS = [
  {
    icon: "🎓",
    tag: "ITE 370 — Module 10",
    title: "Testing & Debugging for Security",
    body: "This activity demonstrates how a secure login system is built and tested. You'll see Unit Testing, Integration Testing, and Security Testing applied to a real login flow.",
    color: "indigo",
  },
  {
    icon: "🔐",
    tag: "Step 1 — The Login Form",
    title: "Enter credentials to authenticate",
    body: "The login form accepts a username and password. Every input goes through validation and sanitization before any authentication logic runs. Try valid credentials like admin / password123.",
    color: "blue",
    demo: [
      { label: "Valid user", value: "admin / password123", type: "success" },
      { label: "Wrong pass", value: "admin / wrongpass", type: "fail" },
    ],
  },
  {
    icon: "🧪",
    tag: "Step 2 — Unit Testing",
    title: "Testing individual functions in isolation",
    body: "Unit tests check that attemptLogin() behaves correctly on its own — with valid inputs, wrong passwords, unknown users, and empty fields. Each test verifies one specific behavior.",
    color: "indigo",
    demo: [
      { label: "Valid creds", value: "→ success: true", type: "success" },
      { label: "Wrong password", value: "→ success: false", type: "fail" },
      { label: "Empty fields", value: "→ success: false", type: "fail" },
    ],
  },
  {
    icon: "🔗",
    tag: "Step 3 — Integration Testing",
    title: "Testing the full login flow end-to-end",
    body: "Integration tests verify that validation → sanitization → auth check → response all work together securely. Even if each function works alone, the combined flow must also be secure.",
    color: "violet",
    demo: [
      { label: "Full flow valid", value: "→ success: true", type: "success" },
      { label: "SQL injection flow", value: "→ blocked", type: "fail" },
    ],
  },
  {
    icon: "🛡️",
    tag: "Step 4 — Security Testing",
    title: "Simulating attacks on the system",
    body: "Security tests send known malicious inputs — SQL injection, XSS, comment symbols — to verify the system blocks them. This is penetration-style testing: attack the system before attackers do.",
    color: "rose",
    demo: [
      { label: "' OR '1'='1", value: "SQL Injection", type: "blocked" },
      { label: "<script>alert(1)</script>", value: "XSS", type: "blocked" },
      { label: "admin' --", value: "SQL Comment", type: "blocked" },
    ],
  },
  {
    icon: "🔍",
    tag: "Step 5 — Secure Debugging",
    title: "Never expose internal errors to users",
    body: "When something goes wrong, the system returns a generic message like \"Invalid characters detected\" — never a raw SQL error or stack trace. Detailed logs stay on the server, not in the UI.",
    color: "amber",
    demo: [
      { label: "Bad practice", value: "SQL error: Unknown column 'admin123'", type: "fail" },
      { label: "Good practice", value: "Invalid characters detected in input.", type: "success" },
    ],
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; pill: string; dot: string }> = {
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    text: "text-indigo-300",
    pill: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    dot: "bg-indigo-500",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
    pill: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    dot: "bg-blue-500",
  },
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    text: "text-violet-300",
    pill: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    dot: "bg-violet-500",
  },
  rose: {
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    text: "text-rose-300",
    pill: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    dot: "bg-rose-500",
  },
  amber: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-300",
    pill: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    dot: "bg-amber-500",
  },
};

const demoTypeStyle: Record<string, string> = {
  success: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  fail: "text-red-400 bg-red-500/10 border-red-500/20",
  blocked: "text-amber-400 bg-amber-500/10 border-amber-500/20",
};

const demoTypeIcon: Record<string, string> = {
  success: "✓",
  fail: "✕",
  blocked: "🚫",
};

export default function TutorialModal({ step, total, onNext, onPrev, onDismiss }: Props) {
  const current = STEPS[step];
  const c = colorMap[current.color];
  const isLast = step === total - 1;

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={onDismiss}
        />

        {/* Card */}
        <motion.div
          key={step}
          className="relative w-full max-w-lg bg-gray-900 border border-gray-700/80 rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        >
          {/* Top accent bar */}
          <motion.div
            className={`h-1 w-full ${c.dot}`}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />

          <div className="p-7">
            {/* Tag + close */}
            <div className="flex items-center justify-between mb-5">
              <motion.span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${c.pill}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                {current.tag}
              </motion.span>
              <button
                onClick={onDismiss}
                className="text-gray-600 hover:text-gray-300 transition p-1 rounded-lg hover:bg-gray-800"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Icon + title */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <div className="text-4xl mb-3">{current.icon}</div>
              <h2 className="text-xl font-bold text-white leading-snug">{current.title}</h2>
            </motion.div>

            {/* Body */}
            <motion.p
              className="text-sm text-gray-400 leading-relaxed mb-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {current.body}
            </motion.p>

            {/* Demo items */}
            {current.demo && (
              <motion.div
                className="space-y-2 mb-6"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                {current.demo.map((d, i) => (
                  <motion.div
                    key={i}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 border text-xs ${demoTypeStyle[d.type]}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.28 + i * 0.07 }}
                  >
                    <span className="font-mono">{d.label}</span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <span>{demoTypeIcon[d.type]}</span>
                      {d.value}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Progress dots */}
            <div className="flex items-center justify-center gap-1.5 mb-6">
              {Array.from({ length: total }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`rounded-full transition-all duration-300 ${
                    i === step ? `w-5 h-2 ${c.dot}` : i < step ? "w-2 h-2 bg-gray-600" : "w-2 h-2 bg-gray-700"
                  }`}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              {step > 0 && (
                <motion.button
                  onClick={onPrev}
                  className="flex-1 py-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 text-sm font-medium transition"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ← Back
                </motion.button>
              )}
              <motion.button
                onClick={onNext}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition ${c.dot} hover:opacity-90`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLast ? "Start the activity →" : "Next →"}
              </motion.button>
            </div>

            {!isLast && (
              <button
                onClick={onDismiss}
                className="w-full mt-3 text-xs text-gray-600 hover:text-gray-400 transition"
              >
                Skip tutorial
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
