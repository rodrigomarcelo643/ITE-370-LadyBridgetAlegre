import { useState } from "react";
import { attemptLogin, type LoginResult } from "../services/authService";

export function useLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState<LoginResult | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate async (e.g. network call)
    setTimeout(() => {
      setResult(attemptLogin(username, password));
      setLoading(false);
    }, 300);
  }

  function reset() {
    setUsername("");
    setPassword("");
    setResult(null);
  }

  return { username, setUsername, password, setPassword, result, loading, handleSubmit, reset };
}
