# Mini CRM Lead Manager

A full-stack customer relationship management demo for creating, searching, and tracking customer leads. Built with React, Vite, Node.js, Express, and jQuery.

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js and Express" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/jQuery-AJAX-0769AD?style=for-the-badge&logo=jquery&logoColor=white" alt="jQuery" />
</p>

## Overview

Mini CRM Lead Manager provides a small workspace for managing a sales lead pipeline. The React dashboard uses an Express REST API, while a separate legacy page demonstrates jQuery AJAX against the same API.

## Features

- Create leads with name, email, phone, company, source, and status.
- Search leads by name, email, or company.
- Filter leads by status.
- Update a lead's status and delete leads.
- View summary counts for New, Contacted, Qualified, and Converted leads.
- Use a separate jQuery AJAX page to create and list leads.

## Tech stack

| Area | Technologies |
|---|---|
| Frontend | React 18, JavaScript, HTML, CSS, Vite |
| Legacy integration | jQuery AJAX |
| Backend | Node.js, Express |
| API | REST, JSON |
| Demo data storage | Local JSON file |

## Project structure

```text
CRM_project/
├── backend/
│   ├── data/
│   │   └── leads.json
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
├── .gitignore
├── LICENSE
└── README.md
```

## Run locally

### Requirements

- Node.js (LTS)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AkshaySatam79/CRM_project.git
cd CRM_project
```

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`. Check it at `http://localhost:5000/api/health`.

### 3. Start the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in your terminal (usually `http://localhost:5173`).

The frontend uses `VITE_API_BASE_URL` to select the API address. The default is `http://localhost:5000`. To change it, copy `.env.example` to `.env` in the frontend folder and update the value.

### 4. Try the jQuery page

Open `http://localhost:5173/legacy-import.html`. This page uses jQuery AJAX to call the same Express API. It currently uses the local API address in its script; update that address for a deployed environment.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/leads` | List leads; supports `?q=` and `?status=` |
| GET | `/api/leads/:id` | Get one lead |
| POST | `/api/leads` | Create a lead |
| PATCH | `/api/leads/:id` | Update lead fields or status |
| DELETE | `/api/leads/:id` | Delete a lead |
| GET | `/api/stats` | Get dashboard counts |

Allowed statuses: `New`, `Contacted`, `Qualified`, and `Converted`.

## Deployment notes

This repository is arranged as a small monorepo and can be deployed as two services:

- **Frontend:** Vercel, with the project root set to `frontend`, build command `npm run build`, and output directory `dist`.
- **Backend:** Render Web Service, with the root directory set to `backend`, build command `npm install`, and start command `npm start`.

Set `VITE_API_BASE_URL` in the frontend hosting environment to the deployed backend URL. Configure the legacy jQuery page to use that same backend URL before deploying.

> **Storage limitation:** The current backend stores data in `backend/data/leads.json`. This is suitable for local learning and demos, but an ephemeral hosting filesystem may reset the data. Use a managed database such as PostgreSQL with persistent storage for a reliable deployed application.

## Learning outcomes

- Building React components and handling application state.
- Connecting a frontend to a REST API with Fetch.
- Implementing CRUD operations in Express.
- Validating request data on the server.
- Using jQuery AJAX independently from React.
- Organizing a frontend/backend repository and using Git.

## Author

**Akshay Satam**

- GitHub: [@AkshaySatam79](https://github.com/AkshaySatam79)

---

<p align="center">Built as a full-stack web development learning project.</p>
