// ─── Simulated user store ────────────────────────────────────────────────────
const USERS: Record<string, string> = {
  admin: "password123",
  user1: "securePass!",
};

// ─── Malicious pattern detection (Security Testing) ──────────────────────────
const MALICIOUS_PATTERNS = [
  /'/,
  /"/,
  /--/,
  /;/,
  /<script>/i,
  /or\s+1=1/i,
  /union\s+select/i,
];

export function containsMaliciousInput(value: string): boolean {
  return MALICIOUS_PATTERNS.some((p) => p.test(value));
}

// ─── Input validation (Unit-testable) ────────────────────────────────────────
export function validateInputs(
  username: string,
  password: string
): { valid: boolean; error: string } {
  if (!username.trim() || !password.trim())
    return { valid: false, error: "Username and password are required." };
  if (containsMaliciousInput(username) || containsMaliciousInput(password))
    return { valid: false, error: "Invalid characters detected in input." };
  if (username.length > 50 || password.length > 100)
    return { valid: false, error: "Input exceeds maximum allowed length." };
  return { valid: true, error: "" };
}

// ─── Auth logic (Unit-testable) ───────────────────────────────────────────────
export type LoginResult =
  | { success: true; message: string }
  | { success: false; message: string };

export function attemptLogin(username: string, password: string): LoginResult {
  const validation = validateInputs(username, password);
  if (!validation.valid) return { success: false, message: validation.error };

  const stored = USERS[username];
  if (!stored || stored !== password)
    return { success: false, message: "Invalid username or password." };

  return { success: true, message: `Welcome, ${username}!` };
}

// ─── Unit Tests ───────────────────────────────────────────────────────────────
export interface TestResult {
  name: string;
  passed: boolean;
  expected: string;
  actual: string;
}

export function runUnitTests(): TestResult[] {
  const tests: Array<{ name: string; fn: () => boolean; expected: string; actual: () => string }> = [
    {
      name: "Valid credentials → success",
      fn: () => attemptLogin("admin", "password123").success === true,
      expected: "success: true",
      actual: () => `success: ${attemptLogin("admin", "password123").success}`,
    },
    {
      name: "Wrong password → failure",
      fn: () => attemptLogin("admin", "wrong").success === false,
      expected: "success: false",
      actual: () => `success: ${attemptLogin("admin", "wrong").success}`,
    },
    {
      name: "Unknown user → failure",
      fn: () => attemptLogin("ghost", "pass").success === false,
      expected: "success: false",
      actual: () => `success: ${attemptLogin("ghost", "pass").success}`,
    },
    {
      name: "Empty username → failure",
      fn: () => attemptLogin("", "pass").success === false,
      expected: "success: false",
      actual: () => `success: ${attemptLogin("", "pass").success}`,
    },
    {
      name: "Empty password → failure",
      fn: () => attemptLogin("admin", "").success === false,
      expected: "success: false",
      actual: () => `success: ${attemptLogin("admin", "").success}`,
    },
  ];

  return tests.map(({ name, fn, expected, actual }) => ({
    name,
    passed: fn(),
    expected,
    actual: actual(),
  }));
}

// ─── Integration Tests ────────────────────────────────────────────────────────
export function runIntegrationTests(): TestResult[] {
  const flow = (u: string, p: string) => {
    const v = validateInputs(u, p);
    if (!v.valid) return { success: false, message: v.error };
    return attemptLogin(u, p);
  };

  const tests: Array<{ name: string; fn: () => boolean; expected: string; actual: () => string }> = [
    {
      name: "Full flow: valid login",
      fn: () => flow("admin", "password123").success === true,
      expected: "success: true",
      actual: () => `success: ${flow("admin", "password123").success}`,
    },
    {
      name: "Full flow: invalid credentials",
      fn: () => flow("admin", "bad").success === false,
      expected: "success: false",
      actual: () => `success: ${flow("admin", "bad").success}`,
    },
    {
      name: "Full flow: SQL injection blocked",
      fn: () => flow("admin' --", "x").success === false,
      expected: "success: false",
      actual: () => `success: ${flow("admin' --", "x").success}`,
    },
    {
      name: "Full flow: XSS blocked",
      fn: () => flow("<script>alert(1)</script>", "x").success === false,
      expected: "success: false",
      actual: () => `success: ${flow("<script>alert(1)</script>", "x").success}`,
    },
  ];

  return tests.map(({ name, fn, expected, actual }) => ({
    name,
    passed: fn(),
    expected,
    actual: actual(),
  }));
}

// ─── Security Tests ───────────────────────────────────────────────────────────
export interface SecurityTestResult {
  input: string;
  type: string;
  blocked: boolean;
}

export function runSecurityTests(): SecurityTestResult[] {
  const cases: Array<{ input: string; type: string }> = [
    { input: "' OR '1'='1", type: "SQL Injection (quote)" },
    { input: "admin' --", type: "SQL Injection (comment)" },
    { input: "admin'; DROP TABLE users;", type: "SQL Injection (semicolon)" },
    { input: "<script>alert('xss')</script>", type: "XSS" },
    { input: "' OR 1=1", type: "SQL Injection (or 1=1)" },
    { input: "' UNION SELECT * FROM users", type: "SQL Injection (union select)" },
  ];

  return cases.map(({ input, type }) => ({
    input,
    type,
    blocked: containsMaliciousInput(input),
  }));
}
