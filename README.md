
# Siddiqui Fashion Marks

A modern, responsive, ultra-fast landing page and catalog website for **Siddiqui Fashion Marks**—a premier garments accessories manufacturer based in Bangladesh. Built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

*   **Fully Responsive Layout:** Optimized across desktop, tablet, and mobile screens (including a custom fluid-scaling hero banner).
*   **Modern Navigation:** Fixed sticky navigation bar with automated glassmorphic background scroll styling.
*   **Production Built:** Optimized compilation via Vite for lightning-fast server load times.

## 🛠️ Tech Stack

*   **Framework:** React 18+ (with TypeScript)
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS
*   **Routing:** Wouter (Lightweight router alternative)
*   **Icons:** Lucide React

---

## 💻 Local Development

Follow these steps to set up and run the codebase locally on your machine.

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your computer.

### 2. Installation
Clone or navigate to the repository path and install the node dependencies:
```bash
npm install

```

### 3. Run Development Server

Boot up the local Vite engine:

```bash
npm run dev

```

Open your browser and navigate to `http://localhost:5173` to view the live site.

---

## 📦 Production & Hosting Deployment (Hostinger)

This project compiles into zero-dependency, static assets ready to be served from any standard Linux web architecture.

### 1. Build Compilation

Compile and optimize the source code for production:

```bash
npm run build

```

This script will output clean web modules into the target folder structure: `dist/public/`.

### 2. Hostinger Upload Process

1. Navigate to your computer's local file explorer inside `dist/public/`.
2. Select all items (`index.html`, `favicon.png`, and the `assets/` directory) and compress them into a `.zip` archive.
3. Access your **Hostinger File Manager**.
4. Create or navigate inside your root web directory: **`public_html`**.
5. Upload your `.zip` archive, extract its contents directly into `public_html`, and remove the placeholder zip file.
6. The website will immediately go live on your domain.

---

## 📂 Project Structure

```text
├── Photo for siddiqui/    # Raw source media assets
├── public/                # Static compilation assets (Favicon, etc.)
├── src/
│   ├── components/        # Reusable global UI blocks (Header, Footer)
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Route-specific view components (Home, Products)
│   ├── App.tsx            # Application entry configuration 
│   ├── index.css          # Core Tailwind configuration directives
│   └── main.tsx           # Global DOM injection point
├── index.html             # Application landing wrapper & metadata
├── vite.config.ts         # Vite bundler asset rule parameters
└── tsconfig.json          # TypeScript engine compiler preferences

