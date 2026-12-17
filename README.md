# SmartHire AI – AI-Powered Recruitment Platform

SmartHire AI is a full-stack recruitment management platform designed to simplify hiring through resume management, candidate evaluation, AI-assisted screening, and recruitment analytics.

## 🚀 Features

- **Dashboard:** Recruitment overview and statistics.
- **Authentication:** JWT-based login and role-based access for Admin, HR, and Recruiter.
- **Candidate Management:** Create, view, update, delete, filter, and manage candidates.
- **Resume Management:** Upload and parse PDF, DOCX, and TXT resumes.
- **AI-Assisted Screening:** Evaluate candidates using skills, experience, education, and profile completeness.
- **Job Management:** Manage job openings.
- **Interview Management:** Organize interview-related activities.
- **Analytics:** Visualize recruitment trends, candidate scores, and hiring pipelines.
- **Reports:** Generate and view recruitment reports.
- **Admin Panel:** Manage users and platform statistics.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js 18, JavaScript |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| API | REST API |
| Charts | Recharts |
| HTTP Client | Axios |
| Resume Parsing | PDF Parse, Mammoth |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
SmartHire-AI/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── styles/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── uploads/
│   ├── .env.example
│   └── package.json
│
├── uploads/
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB connection (optional if using the in-memory database fallback)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nandanprakash802312-sudo/SmartHire-AI.git
cd SmartHire-AI
```

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Configure your environment variables in `server/.env`.

Start the backend:

```bash
npm run dev
```

The backend uses port `5002` in the current local configuration.

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: http://localhost:3000

### 4. Health Check

Visit:

http://localhost:5002/api/health

Expected response:

```json
{
  "status": "ok",
  "service": "SmartHire API"
}
```

## 🔐 Environment Variables

Configure these variables in `server/.env`:

| Variable | Description |
|---|---|
| PORT | Backend server port (5002 in local setup) |
| MONGO_URI | MongoDB connection URI |
| JWT_SECRET | Secret key for JWT authentication |
| JWT_EXPIRE | Token expiration duration |
| NODE_ENV | Application environment |
| CLIENT_URL | Frontend URL |
| MAX_FILE_SIZE | Maximum resume upload size |
| EMAIL_HOST | SMTP server host (optional) |
| EMAIL_PORT | SMTP server port (optional) |
| EMAIL_USER | Email account (optional) |
| EMAIL_PASSWORD | Email app password (optional) |
| EMAIL_FROM | Sender email address (optional) |

**Security:** Never upload `.env` files, passwords, API keys, or private credentials to GitHub.

## 🤖 Candidate Screening Algorithm

The screening engine calculates a candidate score using weighted components:

| Component | Weight |
|---|---:|
| Skills Matching | 35% |
| Experience | 30% |
| Education | 15% |
| ATS Profile Completeness | 20% |
| **Total** | **100%** |

Candidate scores help recruiters organize and evaluate applications. They should support, not replace, human review.

## 🔌 API Modules

The backend provides REST API modules for:

- Authentication – `/api/auth`
- Resumes – `/api/resumes`
- Candidates – `/api/candidates`
- Screening – `/api/screening`
- Jobs – `/api/jobs`
- Interviews – `/api/interviews`
- Notifications – `/api/notifications`
- Analytics – `/api/analytics`
- Reports – `/api/reports`
- Administration – `/api/admin`

## 🏗️ Production Build

To build the frontend:

```bash
cd client
npm run build
```

The production build is generated inside `client/dist/`.

## 📸 Screenshots

Screenshots of the dashboard, candidate management, resume screening, and analytics can be added here.

## 👨‍💻 Developer

**Nandan Prakash**

B.Tech – Computer Science & Engineering

GitHub: [nandanprakash802312-sudo](https://github.com/nandanprakash802312-sudo)

## 📌 Repository

[SmartHire AI – GitHub Repository](https://github.com/nandanprakash802312-sudo/SmartHire-AI)

---

⭐ If you find this project interesting, consider giving the repository a star!