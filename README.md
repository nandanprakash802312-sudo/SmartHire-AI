# SmartHire AI – AI-Powered Recruitment Platform

An intelligent recruitment management platform designed to simplify and improve the hiring process using AI-powered resume screening, candidate evaluation, and recruitment analytics.

## 🚀 About the Project

SmartHire AI is a full-stack web application that helps recruiters and HR teams manage candidates, job openings, resumes, interviews, and recruitment activities from one centralized dashboard.

The platform aims to make recruitment more efficient by organizing candidate information and supporting AI-assisted screening and evaluation.

## ✨ Key Features

- **Dashboard:** Overview of recruitment activities and statistics.
- **Candidate Management:** Add, view, and manage candidate profiles.
- **Job Management:** Create and manage job openings.
- **Resume Management:** Upload and organize candidate resumes.
- **AI Resume Screening:** Support for automated resume parsing and candidate evaluation.
- **Interview Management:** Manage interview schedules and candidate progress.
- **Recruitment Pipeline:** Track candidates through different hiring stages.
- **Analytics & Reports:** View recruitment insights and performance data.
- **Admin Panel:** Manage platform users and administrative activities.
- **Authentication:** Role-based access for Admin, HR, and Recruiter users.

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| API | REST API |
| Version Control | Git & GitHub |

## 📁 Project Structure

```text
SmartHire-AI/
│
├── Smarthire/
│   ├── client/
│   │   ├── src/
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── pages/
│   │   │   └── styles/
│   │   ├── package.json
│   │   └── vite.config.js
│   │
│   ├── server/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── controllers/
│   │   │   ├── middleware/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   └── utils/
│   │   ├── .env.example
│   │   └── package.json
│   │
│   └── README.md
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/nandanprakash802312-sudo/SmartHire-AI.git
```

### 2. Navigate to the Project

```bash
cd SmartHire-AI/Smarthire
```

### 3. Backend Setup

```bash
cd server
npm install
```

Create your local environment file:

```bash
cp .env.example .env
```

Configure the required environment variables in `.env`.

Start the backend:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd SmartHire-AI/Smarthire/client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

**Note:** Configure the database connection and required environment variables before running the application. Never commit real passwords, API keys, or secret credentials.

## 🔐 Security

- Environment variables are stored locally in `.env`.
- `.env` files are excluded through `.gitignore`.
- Use your own database credentials and API keys.
- Do not use demo credentials in production.

## 📸 Application Screenshots

Screenshots of the dashboard, candidate management, resume screening, and analytics pages can be added here.

## 🎯 Project Objective

The objective of SmartHire AI is to simplify recruitment workflows, reduce manual effort, improve candidate organization, and support data-driven hiring decisions.

## 👨‍💻 Developer

**Nandan Prakash**

B.Tech – Computer Science & Engineering

GitHub: [@nandanprakash802312-sudo](https://github.com/nandanprakash802312-sudo)

## 📌 Repository

[SmartHire AI – GitHub Repository](https://github.com/nandanprakash802312-sudo/SmartHire-AI)

---

⭐ If you find this project interesting, consider giving the repository a star!