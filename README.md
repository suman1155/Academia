# 🎓 Academia–Industry Collaboration Portal

A unified, AI-powered platform where **students, colleges, and companies read from and write to the same live dataset**, turning campus recruitment into a continuous, self-correcting loop.

> **Note:** This is a full-stack app (React + Express). Opening `index.html` directly in the browser will **not** work. Follow the steps below to run it locally.
url:https://academia.suamndev1155.workers.dev
---

## 📸 What You Will See

| Portal | What it does |
|--------|--------------|
| 🎓 **Student Hub** | Living student profile, skill gap analyzer, personalized recommendations, skill verification quizzes, ranked job matches |
| 🏢 **Industry Portal** | Post jobs with weighted skill requirements, explainable candidate ranking, post-hiring feedback |
| 🏛️ **University Dashboard** | Readiness vs. demand heatmap, live industry skill demand, evidence-based curriculum recommendations |
| 🔄 **Closed-Loop Simulator** | Interactive 7-stage visual of how the whole ecosystem feeds itself |
| 🌓 **Dark / Light mode** | Toggle from the top navbar |

---

## ✅ Prerequisites

Install these before you start:

- **Node.js 18 or newer** (includes npm) → https://nodejs.org
- **Git** (optional, only if you clone instead of downloading the ZIP) → https://git-scm.com

Check your versions:

```bash
node -v
npm -v
```

---

## 🚀 Quick Start (5 steps)

### 1. Get the code

**Option A: Download ZIP**
1. On the GitHub repository page, click the green **Code** button.
2. Click **Download ZIP**.
3. Extract the ZIP to any folder.

**Option B: Clone with Git**
```bash
git clone https://github.com/<your-username>/academia-industry-portal.git
```

### 2. Open a terminal in the project folder

```bash
cd academia-industry-portal
```

> On Windows, you can also open the folder in File Explorer, click the address bar, type `powershell`, and press Enter.

### 3. Install dependencies

```bash
npm install
```

You may see warnings about "vulnerabilities" or "install-scripts". They are harmless for a local demo. **Do not** run `npm audit fix --force`.

### 4. Start the application

```bash
npm run dev
```

This starts two things together:

| Service | URL |
|---------|-----|
| Backend API (Express) | http://localhost:5000 |
| Frontend (Vite) | http://localhost:5173 |

### 5. Open it in your browser

👉 **http://localhost:5173**

That's it. The portal is now running. To stop it, press `Ctrl + C` in the terminal.

---

## 🏭 Alternative: Run as a Single Server (Production Build)

If you prefer one port and no Vite dev server:

```bash
npm install
npm run build
node server/index.js
```

Then open 👉 **http://localhost:5000**

---

## 🧭 First-Time Walkthrough

Follow this to see the main features in about two minutes:

1. **Pick a student.** Use the dropdown in the top navbar and select **Rahul M.**
2. **Open the Student Hub** and look at the **Python Backend Intern** role at *Nexus Cloud Systems*.
3. **Read the skill gap analysis.** Rahul matches Python ✅ and SQL ✅ but is missing REST API ❌ and Docker ❌, giving a **78% match score**.
4. **Take a quiz.** Click *Take Skill Verification Quiz* for REST API and answer all questions correctly. Watch the score jump to **90%**.
5. **Switch to the Industry Portal.** See candidates ranked by match (Priya S. first, then Rahul, then Ankit), with estimated onboarding hours.
6. **Switch to the University Dashboard.** View the curriculum recommendation (for example, adding REST API & Docker to a Semester 5 lab) and click **Approve for Next Semester Syllabus**.
7. **Try the Closed-Loop Simulator** to see how all of this connects.

---

## 🗂️ Project Structure

```
academia-industry-portal/
├── index.html              # Vite entry HTML (loads src/main.jsx)
├── package.json            # Scripts and dependencies
├── vite.config.js          # Vite config (proxies /api to port 5000)
├── tailwind.config.js      # Tailwind CSS config
├── server/
│   ├── index.js            # Express API server
│   ├── db.js               # Database engine and seed data
│   └── database.json       # Persisted data (auto-updated)
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # App shell and role switching
│   ├── components/         # StudentHub, IndustryPortal, UniversityDashboard, etc.
│   └── context/            # Theme (dark/light) context
└── dist/                   # Pre-built production frontend
```

---

## 🛠️ Available Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Runs backend and frontend together (recommended) |
| `npm run dev:server` | Runs only the Express API (port 5000) |
| `npm run dev:client` | Runs only the Vite frontend (port 5173) |
| `npm run build` | Builds the production frontend into `dist/` |
| `npm run preview` | Previews the production build |

---

## 🧰 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Recharts, Lucide icons
- **Backend:** Node.js, Express, CORS
- **Storage:** JSON file persistence (`server/database.json`)

---

## 🔄 Resetting the Demo Data

The app saves your changes (quiz results, approvals, new jobs) to `server/database.json`. To return to the original demo state, use the **Reset Database** option in the app, or call:

```bash
curl -X POST http://localhost:5000/api/reset-db
```

---

## ❓ Troubleshooting

| Problem | Fix |
|---------|-----|
| Blank page or "Failed to fetch" | The backend isn't running. Use `npm run dev`, not only `npm run dev:client`. |
| `npm: command not found` | Install Node.js and restart your terminal. |
| Port 5000 or 5173 already in use | Close the other program using it, or stop any older copy of this app. |
| esbuild / install-scripts error | Run `npm install-scripts approve esbuild` then `npm rebuild esbuild`. |
| Styles or fonts look off | Fonts load from Google Fonts, so an internet connection is needed. |
| Changes don't show after editing the server | Stop (`Ctrl + C`) and run `npm run dev` again. |
| Double-clicking `index.html` shows nothing | Expected. The app must be started with `npm run dev`. |

---

## 📄 License

Me

---

Built with ❤️ to connect classrooms and careers.
