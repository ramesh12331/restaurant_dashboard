# 📘 Fetch & Forms Cheat Sheet (React) (React)

A compact reference covering `fetch()`, request headers, `JSON.stringify()`, `localStorage`, and React input handling (`value` vs `checked`). Use this as a ready reference while building forms and API calls.

---

## 1. 🚀 `fetch()` — Definition & Quick Syntax()` — Definition & Quick Syntax

**Definition:** `fetch()` is a built-in browser API to make HTTP requests (GET, POST, PUT, DELETE) and receive responses.

**Basic syntax:**

```js
fetch(url, {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  headers: { /* optional */ },
  body: JSON.stringify(data) // for POST/PUT
})
  .then(res => res.json())
  .then(data => {/* handle data */})
  .catch(err => {/* handle error */})
```

**Example (POST):**

```js
const response = await fetch(`${API_URI}/vendor/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ userName, email, password })
});
const data = await response.json();
```

**Purpose:** communicate with backend APIs: create/read/update/delete resources.

---

## 2. 🧾 Headers — Purpose & Common Examples — Purpose & Common Examples

**What are headers?** Small key/value pairs sent with the request to provide metadata about the request or client.

**Common headers & why:**

* `Content-Type: application/json` — tells the server the request body is JSON.
* `Authorization: Bearer <token>` — sends a JWT or token for protected routes.
* `Accept: application/json` — indicates the desired response format.

**Example:**

```js
headers: {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
}
```

---

## 3. 🔤 `JSON.stringify()` — Why You Need It()` — Why you need it

**What it does:** Converts a JavaScript object to a JSON string.

**Why needed:** `fetch` sends `body` as a string. Most APIs expect a JSON string when `Content-Type` is `application/json`.

**Example:**

```js
body: JSON.stringify({ userName: 'Ramesh', email: 'ramesh@example.com' })
```

---

## 4. 💾 `localStorage.setItem()` vs `localStorage.getItem()`.setItem()`vs`localStorage.getItem()`

**setItem(key, value)** — Stores a string in browser storage until explicitly removed.

```js
localStorage.setItem('token', token);
```

**getItem(key)** — Retrieves the stored string or `null` if not found.

```js
const token = localStorage.getItem('token');
```

**Tip:** To store objects, `JSON.stringify()` before set, and `JSON.parse()` after get.

```js
localStorage.setItem('user', JSON.stringify(userObj));
const userObj = JSON.parse(localStorage.getItem('user'));
```

---

## 5. 🎛️ Controlled Inputs in React — `value` vs `checked` in React — `value` vs `checked`

**Text-like inputs (text, email, password, number)**

* Use `value={state}` and `onChange` to update that state.

```jsx
const [name, setName] = useState('');
<input type="text" value={name} onChange={e => setName(e.target.value)} />
```

**Checkbox inputs**

* Use `checked={state}` and `onChange` to read `e.target.checked` (boolean).

```jsx
const [agreed, setAgreed] = useState(false);
<input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
```

**Why different?**

* `value` carries string data for text-like inputs.
* `checked` represents boolean on/off state for checkboxes.

---

## 6. 📌 Common Patterns & Best Practices & Best Practices

* **Always set `Content-Type`** when sending JSON.
* **Handle non-OK responses:** check `response.ok` and parse error body if present.
* **Show user feedback:** use loading states and toast/alerts for success/failure.
* **Protect tokens:** store tokens in `localStorage` only if acceptable for your threat model; prefer HttpOnly cookies for higher security.
* **Form reset:** clear form fields after successful submission with state setters.
* **Validate inputs client-side** before sending to backend.

---

## 7. 🧩 Small Examples

**Fetch with error handling:**

```js
try {
  const res = await fetch(url, opts);
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Request failed');
  // success
} catch (err) {
  // show err.message
}
```

**Storing token safely (basic):**

```js
localStorage.setItem('token', data.token);
// later
const token = localStorage.getItem('token');
```

---

## 8. 📝 Quick Summary (One-line each)

---

## 9. 📦 Dependency Installation Commands

(Installation commands unchanged)

---

## 10. 🔍 Dependency Syntax, Example & Purpose

Below is a clear breakdown of **each dependency** with **syntax**, **example**, and **purpose**.

---

### 10.1 ⚛️ React & ReactDOM

**Purpose:** Build UI components & render them to the DOM.

**Syntax:**

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
```

**Example:**

```jsx
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```

---

### 10.2 🌐 React Router DOM

**Purpose:** SPA routing, navigation between pages.

**Syntax:**

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
```

**Example:**

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</BrowserRouter>
```

---

### 10.3 🔔 React Toastify

**Purpose:** Show popup notifications.

**Syntax:**

```jsx
import { toast } from 'react-toastify';
```

**Example:**

```jsx
toast.success("Login Successful");
```

---

### 10.4 🎨 TailwindCSS

**Purpose:** Utility-first CSS framework for styling.

**Syntax:**
Add to CSS:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Example:**

```html
<button className="bg-blue-500 text-white p-2 rounded">Click</button>
```

---

### 10.5 🌈 DaisyUI

**Purpose:** Ready-made Tailwind-based UI components.

**Syntax:**
Add to `tailwind.config.js`:

```js
plugins: [require('daisyui')]
```

**Example:**

```html
<button className="btn btn-primary">Submit</button>
```

---

### 10.6 🖼 React Icons

**Purpose:** Provides icons from many icon libraries.

**Syntax:**

```jsx
import { FaUser } from 'react-icons/fa';
```

**Example:**

```jsx
<FaUser size={24} className="text-gray-700" />
```

---

### 10.7 ⚡ Vite + React Plugin

**Purpose:** Fast bundler & dev server.

**Syntax:**
Vite config:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

**Example:**
Start project:

```sh
npm run dev
```

---

### 10.8 🧹 ESLint

**Purpose:** Find coding mistakes & enforce coding style.

**Syntax:**
Run lint:

```sh
npm run lint
```

**Example rule:**

```json
"rules": {
  "no-unused-vars": "warn"
}
```

---

### 10.9 🧠 Type Definitions (@types/react)

**Purpose:** Improve intellisense & type safety in React.

**Syntax:**

```ts
import { FC } from 'react';
```

**Example:**

```ts
const Button: FC = () => <button>Click</button>;
```

---

## ✅ Final Summary

You now have:

* Complete stack explanation
* Dependency definitions
* Syntax + example + purpose
* Installation commands
* React workflow cheat sheet

Your dashboard project documentation is now **professional, complete, and interview-ready**.

### 🔹 Install All Dependencies (One Command)

```sh
npm install
```

### 🔹 React + React DOM

```sh
npm install react react-dom
```

### 🔹 React Router DOM

```sh
npm install react-router-dom
```

### 🔹 React Toastify

```sh
npm install react-toastify
```

### 🔹 TailwindCSS + Tailwind Vite Plugin

```sh
npm install tailwindcss @tailwindcss/vite
```

### 🔹 DaisyUI

```sh
npm install daisyui
```

### 🔹 React Icons

```sh
npm install react-icons @react-icons/all-files
```

### 🔹 Vite + React Plugin (Dev)

```sh
npm install --save-dev vite @vitejs/plugin-react
```

### 🔹 ESLint + Plugins

```sh
npm install --save-dev eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals
```

### 🔹 React Type Definitions (Optional for TS)

```sh
npm install --save-dev @types/react @types/react-dom
```

### 🔹 Create New Vite React App (Optional)

```sh
npm create vite@latest dashboard --template react
cd dashboard
npm install
```

---

(One-line each) (One-line each)

* **fetch:** browser API to call servers.
* **headers:** metadata about the request (type, auth).
* **JSON.stringify:** convert objects to strings for request bodies.
* **localStorage.setItem/getItem:** save & retrieve strings in browser storage.
* **value vs checked:** `value` for strings (text inputs); `checked` for booleans (checkboxes).

---

### End — Notes

If you want this exported as a PDF, or need a React component version of the register form with improved error handling, token storage, and validation — tell me and I will add it in the document.
