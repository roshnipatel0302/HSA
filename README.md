# HSA Admin Dashboard

A highly polished, premium Frontend technical assessment built with Next.js App Router, Material UI, Zustand, NextAuth, and DummyJSON REST APIs.

## 🚀 Key Features

### 1. Premium Modern UI
- **Stripe-like Light Mode**: A beautifully crafted light theme with a crisp background, vibrant gradients, and soft, elevated shadows.
- **Glassmorphism**: Sleek `backdrop-filter` effects on the App Shell and navigation.
- **Responsive Layouts**: The entire application, including the newly overhauled Login and Dashboard, is 100% responsive for all device screens.
- **Custom Typography**: Integration of the `Outfit` font for a modern SaaS aesthetic.

### 2. Authentication & Security
- DummyJSON admin login securely managed via **NextAuth** credentials provider.
- Next.js Middleware protects all `/dashboard` routes.
- The session token is seamlessly synced and mirrored into a persistent **Zustand** store.

### 3. Advanced Data Management
- **Users**: API-side paginated list, live search, and a detailed user profile view.
- **Products**: Advanced grid with API-side pagination, live search, and category filtering. 
  *(Note: Selecting a category automatically clears search to prevent API conflicts, and searching globally clears categories).*
- **Performance**: Cached paginated responses stored inside Zustand to prevent redundant network calls when navigating backward.

## 💻 Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Material UI (MUI v5)
- **State Management**: Zustand
- **Auth**: NextAuth.js
- **Backend API**: DummyJSON

## ⚙️ Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   *Make sure `NEXTAUTH_SECRET` is set to a secure string in `.env.local`.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   *Visit `http://localhost:3000` to view the application.*

## 🔐 Login Credentials

Use the following valid DummyJSON auth credentials to access the dashboard:
- **Username**: `emilys`
- **Password**: `emilyspass`
*(You can also use the convenient "Autofill" button on the login screen).*

## 🧠 Why Zustand?

Zustand was chosen because it is incredibly lightweight and operates with zero boilerplate compared to Redux. 
It supports async actions directly inside the store, which keeps the DummyJSON data fetching logic perfectly organized. The app also heavily utilizes Zustand to memoize and cache paginated list responses by query parameters, drastically reducing API calls and improving user experience.

## ✅ Project Status
All assessment requirements have been completely fulfilled, alongside massive UI/UX enhancements to make the app feel like a premium, production-ready product!
