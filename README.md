Notes IA 📝

Notes IA is an AI-powered note-taking application that helps users create, manage, organize, and improve their notes using Artificial Intelligence.

## Features

- **Authentication** — Sign in and sign up using Clerk.
- **Notes Management** — Create, view, edit, and delete notes.
- **AI Summarization** — Generate summaries from note content.
- **AI Translation** — Translate content between Arabic and English.
- **AI Rewriting** — Rewrite text using different styles.
- **Bilingual Interface** — English and Arabic support.
- **RTL/LTR Support** — Adapt the layout based on the selected language.
- **Responsive UI** — Designed for different screen sizes.
- **Notifications** — User feedback through Sonner.
- **Modern UI Components** — Built using shadcn/ui.

## AI Features

Maswada AI integrates Google's Gemini API to provide AI-powered writing tools.

- Summarize notes
- Translate between English and Arabic
- Rewrite text in different styles

**AI Model:** Gemini 3.5 Flash Lite

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- shadcn/ui
- Lucide React
- Clerk React SDK
- react-intl
- Sonner

### Backend

- Node.js
- Express.js
- TypeScript
- SQLite
- Sequelize ORM
- Zod
- Clerk SDK
- Google Gemini API

## Project Structure

```text
maswada-ai/
├── backend/
│   └── src/
│       ├── config/
│       ├── db/
│       ├── models/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       ├── validators/
│       ├── app.ts
│       └── server.ts
│
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── contexts/
│       ├── hooks/
│       ├── i18n/
│       ├── lib/
│       ├── pages/
│       └── main.tsx
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Clerk account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd notea-ai
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure the required environment variables:

```env
PORT=3001
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

SQLITE_PATH=./data/maswada.db

GEMINI_API_KEY=your_gemini_api_key
```

Initialize the database:

```bash
npm run db:sync
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=http://localhost:3001
```

Start the frontend:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## Environment Variables

Never commit API keys, Clerk secret keys, or other sensitive credentials to GitHub.

- Gemini API key must remain on the backend.
- Clerk Secret Key must remain on the backend.
- Frontend environment variables must never contain secret credentials.

## Deployment

The frontend can be deployed to Vercel.

The backend requires a hosting environment that supports the Express server and persistent database storage. SQLite requires persistent storage, so deployment configuration must account for database persistence.

Production environment variables and authentication settings must be configured separately for the frontend and backend.

## Project Background

Maswada AI was developed using an existing React and full-stack starter template as a foundation. The project is being customized, improved, and extended while exploring React, TypeScript, full-stack architecture, authentication, AI integration, and modern UI development.

Original starter template:  
https://github.com/yaya1426/maswada-ai-template/tree/complete

## License

This project uses the MIT-licensed starter template. Please review the original template license and retain the required license attribution.