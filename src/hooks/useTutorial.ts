import { useState } from "react";

const STORAGE_KEY = "ite370_tutorial_seen";
const TOTAL_STEPS = 6;

export function useTutorial() {
  const [open, setOpen] = useState(() => localStorage.getItem(STORAGE_KEY) !== "true");
  const [step, setStep] = useState(0);

  function next() {
    if (step < TOTAL_STEPS - 1) setStep((s) => s + 1);
    else dismiss();
  }

  function prev() {
    setStep((s) => Math.max(0, s - 1));
  }

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  }

  function reopen() {
    setStep(0);
    setOpen(true);
  }

  return { open, step, next, prev, dismiss, reopen, total: TOTAL_STEPS };
}
