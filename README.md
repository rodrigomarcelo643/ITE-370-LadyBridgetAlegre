# ITE 370 — Module 10: Secure Login Demo

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EF0082?style=flat-square&logo=framer&logoColor=white)
![Module](https://img.shields.io/badge/Module-10%20Testing%20%26%20Debugging-8B5CF6?style=flat-square)
![Status](https://img.shields.io/badge/Status-Complete-22C55E?style=flat-square)

> A hands-on activity for **ITE 370** demonstrating Unit Testing, Integration Testing, and Security Testing applied to a secure login system — built with React, TypeScript, and Framer Motion.

---

## What This Activity Demonstrates

This project implements a **secure login page** and applies three layers of testing as described in Module 10: Testing and Debugging for Security.

| Testing Type | What It Checks | Where It Lives |
|---|---|---|
| 🧪 Unit Testing | Individual functions in isolation | `runUnitTests()` in `authService.ts` |
| 🔗 Integration Testing | Full login flow end-to-end | `runIntegrationTests()` in `authService.ts` |
| 🛡️ Security Testing | Malicious input patterns blocked | `runSecurityTests()` in `authService.ts` |

---

## Project Structure

```
src/
├── services/
│   └── authService.ts       # Core logic: validation, auth, all test runners
├── hooks/
│   ├── useLogin.ts          # Form state + login flow integration
│   └── useTutorial.ts       # Tutorial open/step state + localStorage persistence
├── components/
│   ├── LoginForm.tsx        # Animated login UI
│   ├── TestingModal.tsx     # Tabbed modal showing all test results
│   └── TutorialModal.tsx    # First-load step-by-step tutorial (6 slides)
└── App.tsx                  # Root — wires all components together
```

---

## How It Works

### 1. The Login Form

The login form accepts a **username** and **password**. Before any authentication logic runs, every input passes through two layers of defense:

1. **Validation** — checks for empty fields and length limits
2. **Sanitization** — scans for malicious patterns (SQL injection, XSS, etc.)

Only if both layers pass does the system check credentials against the simulated user store.

**Demo credentials:**

| Username | Password |
|---|---|
| `admin` | `password123` |
| `user1` | `securePass!` |

---

### 2. Unit Testing

Unit tests check `attemptLogin()` in complete isolation — no UI, no network, just the function and its inputs.

| Test Case | Input | Expected |
|---|---|---|
| Valid credentials | `admin / password123` | `success: true` |
| Wrong password | `admin / wrongpass` | `success: false` |
| Unknown user | `ghost / pass` | `success: false` |
| Empty username | `"" / pass` | `success: false` |
| Empty password | `admin / ""` | `success: false` |

**Purpose:** Find logic errors early. Verify one function behaves correctly before testing the whole system.

---

### 3. Integration Testing

Integration tests simulate the **full login flow** — from raw user input all the way to the final response — to ensure every layer works together securely.

```
User Input → validateInputs() → containsMaliciousInput() → attemptLogin() → LoginResult
```

| Test Case | Input | Expected |
|---|---|---|
| Full flow: valid login | `admin / password123` | `success: true` |
| Full flow: invalid credentials | `admin / bad` | `success: false` |
| Full flow: SQL injection | `admin' -- / x` | `success: false` (blocked) |
| Full flow: XSS | `<script>alert(1)</script> / x` | `success: false` (blocked) |

**Purpose:** Even if each function works alone, the combined flow must also be secure. Integration tests catch issues that unit tests miss.

---

### 4. Security Testing

Security tests perform **penetration-style / fuzz testing** by sending known malicious inputs and verifying the system blocks every one of them.

| Attack Input | Type | Result |
|---|---|---|
| `' OR '1'='1` | SQL Injection (quote) | 🚫 Blocked |
| `admin' --` | SQL Injection (comment) | 🚫 Blocked |
| `admin'; DROP TABLE users;` | SQL Injection (semicolon) | 🚫 Blocked |
| `<script>alert('xss')</script>` | XSS | 🚫 Blocked |
| `' OR 1=1` | SQL Injection (or 1=1) | 🚫 Blocked |
| `' UNION SELECT * FROM users` | SQL Injection (union select) | 🚫 Blocked |

**Malicious patterns detected by `containsMaliciousInput()`:**

```ts
const MALICIOUS_PATTERNS = [
  /'/,           // Quote — breaks SQL strings
  /"/,           // Double quote
  /--/,          // SQL comment — ignores rest of query
  /;/,           // Statement terminator — allows chaining commands
  /<script>/i,   // XSS — injects JavaScript
  /or\s+1=1/i,   // Always-true SQL condition
  /union\s+select/i, // Retrieves data from other tables
];
```

---

### 5. Secure Debugging

A key principle from Module 10: **never expose internal error details to users.**

| ❌ Bad Practice | ✅ Good Practice |
|---|---|
| `SQL error: Unknown column 'admin123' in where clause` | `Invalid characters detected in input.` |
| Reveals database structure | Generic message — no internal info leaked |
| Helps attackers craft better attacks | Gives attackers nothing useful |

The system always returns a generic message. Detailed logs would stay server-side (not implemented here since this is a frontend demo).

---

## Tutorial System

On **first load**, a 6-step animated tutorial walks through the entire activity:

| Step | Topic |
|---|---|
| 0 | Introduction — what this activity covers |
| 1 | The Login Form — how credentials are processed |
| 2 | Unit Testing — testing functions in isolation |
| 3 | Integration Testing — testing the full flow |
| 4 | Security Testing — simulating attacks |
| 5 | Secure Debugging — safe error handling |

The tutorial state is persisted in `localStorage` under the key `ite370_tutorial_seen`. It only shows automatically on the first visit. Users can reopen it anytime via the **"How it works"** button on the login page.

To reset the tutorial (show it again on next load):
```js
localStorage.removeItem("ite370_tutorial_seen")
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 5.9 | Type safety |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| Framer Motion | 12 | Animations & transitions |

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

---

## Key Concepts from Module 10

> **Testing** checks how the system behaves.  
> **Debugging** finds the cause of errors.  
> **Security testing** looks for weaknesses attackers may abuse.

A system may work perfectly for normal users but still fail under malicious input. This activity demonstrates exactly that — and shows how to defend against it.

---

## Author

**Marvy P. Segarra** — ITE 370, Module 10 Hands-on Activity
