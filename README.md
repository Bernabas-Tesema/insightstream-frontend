# ✨ InsightStream Frontend

### *Obsidian Intelligence: The Premium Insights Dashboard*

InsightStream Frontend is a state-of-the-art web application built to provide a futuristic and intuitive interface for exploring AI-generated insights. Featuring a **"Obsidian Intelligence"** design language, it utilizes glassmorphism, dynamic animations, and a sleek dark mode to deliver a premium user experience.

---

## 📸 Visual Showcase

### 🪐 Landing Page
![Landing Page](./public/screenshots/landing%20page.jpg)

### 📊 Intelligence Dashboard
![Dashboard](./public/screenshots/dashboard.jpg)

### 🔥 Trending Insights
![Trending](./public/screenshots/trending.jpg)

### 🔔 Alerts & Notifications
![Alerts](./public/screenshots/alerts%20page.jpg)

### 🔐 Auth & Profile
![Login](./public/screenshots/login%20page.jpg)
![Profile](./public/screenshots/user%20profile.jpg)

---

## 📂 Project Structure

```bash
insightstream-frontend/
├── src/
│   ├── components/      # Reusable UI components (Glassmorphic cards, inputs, etc.)
│   ├── views/           # Main page components (Landing, Dashboard, Alerts)
│   ├── layouts/         # Page layout templates
│   ├── stores/          # Pinia state management (Auth, Insights)
│   ├── services/        # API communication layer (Axios)
│   ├── assets/          # Static assets, styles, and icons
│   ├── router/          # Vue Router configuration
│   └── types/           # TypeScript interfaces and types
├── public/
│   └── screenshots/     # Project preview images
├── tailwind.config.ts   # Custom design system configuration
└── vite.config.ts       # Build tool configuration
```

---

## 🛠️ Tech Stack

- **Core**: [Vue.js 3](https://vuejs.org/) (Composition API)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom Glassmorphism utilities
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Icons**: [Lucide Vue](https://lucide.dev/)

---

## 🎨 Design Philosophy

InsightStream follows the **Obsidian Intelligence** aesthetic:
- **Glassmorphism**: Frosted glass effects with subtle borders.
- **Futuristic Accents**: Deep blacks, vibrant glowing blues, and neon highlights.
- **Micro-animations**: Smooth transitions and hover effects that make the interface feel alive.
- **Visual Hierarchy**: Data-first layout with high-contrast typography.

---

## ⚙️ Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL of the backend API (e.g., `http://127.0.0.1:8081/insight/api/v1`) |

---

## 🚦 Getting Started

### 📦 Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 🚀 Installation

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser**:
   Navigate to [http://localhost:5174](http://localhost:5174)

---

## 🏗️ Build for Production

```bash
npm run build
```
The production-ready files will be available in the `dist/` directory.
