# DONE — Todo App Landing Page

The landing page for the **DONE Todo App**, built with React, TypeScript, and Vite.

🔗 **Live Demo:** [https://sarahnessa.github.io/done-landing-page/](https://sarahnessa.github.io/done-landing-page/)

---

## Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite (with React Compiler enabled)
- **Unit Testing:** Vitest
- **E2E Testing:** Playwright + BrowserStack
- **Linting & Formatting:** Oxlint, Prettier, and Husky
- **CI/CD:** GitHub Actions & GitHub Pages

---

## Preview

<img width="360" height="203" alt="DONE-5" src="https://github.com/user-attachments/assets/2d5ef49d-1ced-402b-ad28-30e2f732a93e" />

---



## Project Structure

```text
done-landing-page/
├── .github/workflows/   # CI/CD pipelines and deployment workflows
├── .husky/              # Git hooks for pre-commit checks
├── public/              # Static assets
├── src/                 # Application source code and Vitest unit tests
├── tests/               # Playwright end-to-end tests
├── .env.example         # Example environment variables
├── .oxlintrc.json       # Oxlint configuration
├── browserstack.yml     # BrowserStack cross-browser testing config
├── index.html           # Entry HTML file
├── package.json         # Project dependencies and scripts
├── playwright.config.ts # Playwright test configuration
└── vite.config.ts       # Vite & Vitest configuration
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/sarahnessa/done-landing-page.git
   cd done-landing-page
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

---

## Scripts & Testing

### Build & Preview

- **Production build:** `npm run build`
- **Preview production build:** `npm run preview`

### Linting

- **Run Oxlint:** `npx oxlint`

### Unit Tests (Vitest)

- **Run unit tests in watch mode:**
  ```bash
  npx vitest
  ```
- **Run unit tests once (CI mode):**
  ```bash
  npx vitest run
  ```

### End-to-End Tests (Playwright)

- **Run E2E tests:**
  ```bash
  npx playwright test
  ```

---

## Deployment

This project is configured for deployment on **GitHub Pages** and is live at [https://sarahnessa.github.io/done-landing-page/](https://sarahnessa.github.io/done-landing-page/).

---

## Author

**Sarah Nessa** — Front-End Developer

- GitHub: [@sarahnessa](https://github.com)
- Email: sarahnessaa@gmail.com
