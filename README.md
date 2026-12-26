# Mini CRM Lead Manager

A small fresher-friendly full-stack project that demonstrates every technology mentioned in the Junior Software Engineer vacancy.

## Technology mapping

- **HTML**: `frontend/index.html` and the standalone legacy page.
- **CSS**: `frontend/src/styles.css` and `frontend/public/legacy.css`.
- **JavaScript**: React state/API logic and the Node.js backend.
- **jQuery**: `frontend/public/legacy-import.html` uses jQuery AJAX to call the same backend API. It is intentionally separate from React so jQuery does not manipulate React-owned DOM.
- **React**: Main CRM dashboard and lead management UI.
- **Node.js + Express**: REST API, validation, and local JSON-file persistence.
- **CRM concepts**: Leads, lead sources, lead statuses, follow-up pipeline, search, and dashboard counts.

## Features

1. View leads in a dashboard.
2. Add a lead with name, email, phone, source, and status.
3. Search by name, email, or company.
4. Change a lead's status.
5. Delete a lead.
6. View CRM summary counts.
7. Open a separate jQuery-powered legacy page to add and list leads using the same API.

## Project structure

```text
mini-crm-lead-manager/
├── backend/
│   ├── data/leads.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── legacy-import.html
│   │   └── legacy.css
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
└── README.md
```

## Run locally

You need Node.js (LTS) and npm.

### 1. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`. Test it at `http://localhost:5000/api/health`.

### 2. Start the React frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` if you want to customise the API URL. The default is already `http://localhost:5000`.

```bash
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

### 3. Try the jQuery page

Open `http://localhost:5173/legacy-import.html`. It posts a lead to the same Express API and then refreshes the lead list with jQuery AJAX. The page loads jQuery from its official CDN, so internet access is needed for that page.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/leads` | List leads; supports `?q=` and `?status=` |
| GET | `/api/leads/:id` | Get one lead |
| POST | `/api/leads` | Create a lead |
| PATCH | `/api/leads/:id` | Update lead fields/status |
| DELETE | `/api/leads/:id` | Delete a lead |
| GET | `/api/stats` | CRM dashboard counts |

## Data model

A lead contains:

```json
{
  "id": "generated-uuid",
  "name": "Aarav Shah",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "company": "Bright Labs",
  "source": "Website",
  "status": "New",
  "createdAt": "2026-12-07T10:00:00.000Z"
}
```

Allowed statuses: `New`, `Contacted`, `Qualified`, `Converted`.

## Interview explanation (30–45 seconds)

"I built a Mini CRM Lead Manager to practise a complete web application flow. The React frontend displays leads, supports search, creates new leads, and updates their status. It sends HTTP requests to a Node.js and Express REST API. The backend validates incoming data and stores the demo records in a JSON file. I also created a separate legacy page using jQuery AJAX that calls the same API. I kept that page separate because React should own the DOM inside its components. The CRM workflow is based on leads, sources, statuses, and follow-ups."

## Important limitations

This is a learning/demo app, not production CRM software. JSON-file storage is suitable for local practice only; it is not safe for concurrent multi-user production workloads. A production version should use PostgreSQL or another database, authentication, authorization, stronger validation, logging, tests, and deployment secrets.
