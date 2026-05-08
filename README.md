<div align="center">
  <h1>🌟 HSA Admin Dashboard</h1>
  <p>A highly polished, premium Frontend Technical Assessment built for performance, security, and exceptional user experience.</p>

  [![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
  [![Material UI](https://img.shields.io/badge/Material--UI-v5-007FFF?logo=mui)](https://mui.com/)
  [![Zustand](https://img.shields.io/badge/Zustand-State_Management-764ABC?logo=react)](https://docs.pmnd.rs/zustand/)
  [![NextAuth](https://img.shields.io/badge/NextAuth.js-Security-green?logo=next.js)](https://next-auth.js.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript)](https://www.typescriptlang.org/)
</div>

<br />

## 🔐 Quick Access: Login Credentials
To evaluate the dashboard, please use the following verified DummyJSON credentials on the login screen. You can also use the convenient **"Autofill"** button provided on the login page.

- **Username:** `emilys`
- **Password:** `emilyspass`

---

## 🚀 Getting Started (How to Run)

Follow these simple steps to run the project locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed.

### 1. Clone the Repository
If you haven't already, clone the project and navigate into the directory:
```bash
git clone <your-repo-link-here>
cd hsa-frontend
```

### 2. Install Dependencies
Install all required NPM packages:
```bash
npm install
```

### 3. Configure Environment Variables
This project requires a `NEXTAUTH_SECRET` for secure session encryption. Create a local environment file based on the example:
```bash
cp .env.example .env.local
```
*(Note: If you are using Windows Command Prompt, you can manually copy `.env.example` and rename the copy to `.env.local`. Ensure `NEXTAUTH_SECRET` has a value).*

### 4. Run the Development Server
Start the Next.js development server:
```bash
npm run dev
```

### 5. Open the Application
Open your browser and navigate to:
**[http://localhost:3000](http://localhost:3000)**

---

## ✨ Key Features & Architecture

### 🎨 Premium Modern UI / UX
- **Stripe-like Aesthetics:** A beautifully crafted, modern light theme featuring crisp backgrounds, vibrant gradients, and soft elevated shadows.
- **Glassmorphism:** Sleek `backdrop-filter` effects deployed on the navigation shell.
- **Fully Responsive:** The entire application (Login, Dashboard, Data Tables) perfectly scales to all device dimensions, from desktop to mobile.
- **Visual Feedback:** All asynchronous actions feature skeleton loading states, fading transitions, and automatic scroll-to-top logic during pagination.

### 🛡️ Authentication & Security
- **NextAuth.js Integration:** Secure credentials provider interacting with DummyJSON's Auth API.
- **Route Protection:** Next.js Middleware automatically safeguards all `/dashboard` routes, ensuring unauthenticated users are seamlessly redirected.
- **Global State Synchronization:** The active session token is mirrored into a persistent **Zustand** store for global accessibility.

### 📊 Advanced Data Management
- **Intelligent Products Grid:** Features server-side pagination, live search, and category filtering. 
  *Logic implemented: Selecting a category automatically clears the global search, and searching globally clears active categories to prevent API request conflicts.*
- **Comprehensive Users List:** Data tables featuring server-side pagination and targeted searching.
- **Zustand Caching Layer:** Paginated network responses are memoized inside the Zustand store using uniquely generated query keys. This drastically reduces redundant API calls when a user navigates backward or revisits the same page state.

## 🧠 Why Zustand?
Zustand was explicitly chosen over Redux to minimize boilerplate while maximizing performance. It seamlessly supports async API actions directly inside the store, keeping all DummyJSON data fetching logic perfectly organized and cleanly separated from the UI components. 

## ✅ Assessment Status
All frontend technical assessment requirements have been completely fulfilled. Significant focus was placed on code cleanliness, modern architectural patterns, and delivering a truly production-ready user interface.
