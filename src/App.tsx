import { useState } from "react";
import LoginForm from "./components/LoginForm";
import TestingModal from "./components/TestingModal";
import TutorialModal from "./components/TutorialModal";
import { useTutorial } from "./hooks/useTutorial";

export default function App() {
  const [showTests, setShowTests] = useState(false);
  const { open, step, next, prev, dismiss, reopen, total } = useTutorial();

  return (
    <>
      <LoginForm
        onShowTests={() => setShowTests(true)}
        onShowTutorial={reopen}
      />
      {showTests && <TestingModal onClose={() => setShowTests(false)} />}
      {open && (
        <TutorialModal
          step={step}
          total={total}
          onNext={next}
          onPrev={prev}
          onDismiss={dismiss}
        />
      )}
    </>
  );
}
