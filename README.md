# 🚀 Mini CRM Lead Manager

### A Simple, Modern & Full-Stack Customer Relationship Management Application

A fresher-friendly full-stack project built to demonstrate practical web development skills using **HTML, CSS, JavaScript, React, Node.js, Express.js and jQuery**.

Mini CRM Lead Manager helps users manage customer leads, organize lead information, track statuses and monitor their lead pipeline through a simple dashboard.

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white" alt="jQuery"/>
  <img src="https://img.shields.io/badge/REST_API-02569B?style=flat-square" alt="REST API"/>
</p>

---

## 📌 Project Overview

Mini CRM Lead Manager is a lightweight customer relationship management application designed to demonstrate how frontend and backend technologies work together.

The application provides a centralized interface to:

- Manage customer leads.
- Add and organize lead information.
- Search leads by name, email or company.
- Update lead statuses.
- Delete existing leads.
- View CRM dashboard statistics.
- Integrate a separate jQuery-based legacy page with the same backend API.

## ✨ Features

| Feature | Description |
|---|---|
| 📊 Dashboard | View CRM summary counts |
| 👤 Lead Management | Add and manage customer leads |
| 🔍 Search | Search by name, email or company |
| 🔄 Status Management | Update lead statuses |
| 🗑️ Delete Leads | Remove unwanted records |
| 🌐 REST API | Communicate with the Express backend |
| ⚡ jQuery Integration | Manage leads through a separate legacy page |
| 💾 Data Persistence | Store demo records in a local JSON file |

## 🛠️ Tech Stack

### Frontend
- HTML5 – Application structure.
- CSS3 – Styling and layouts.
- JavaScript – Application logic.
- React.js – Component-based user interface.
- jQuery – AJAX-based legacy page.
- Vite – Frontend development server and build tool.

### Backend
- Node.js – JavaScript runtime.
- Express.js – Backend framework.
- REST API – Client-server communication.
- JSON File Storage – Local demo data persistence.

### Development Tools
- Git & GitHub
- Visual Studio Code
- npm
- Postman (optional API testing)

## 📁 Project Structure

```text
mini-crm-lead-manager/
│
├── backend/
│   ├── data/
│   │   └── leads.json
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   ├── legacy-import.html
│   │   └── legacy.css
│   │
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── .env.example
│   ├── index.html
│   └── package.json
│
├── README.md
└── .gitignore
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js (LTS)](https://nodejs.org/)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/mini-crm-lead-manager.git
```

### 2. Navigate to the Project

```bash
cd mini-crm-lead-manager
```

### 3. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend server:

```text
http://localhost:5000
```

Test the API:

```text
http://localhost:5000/api/health
```

### 4. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

### 5. Try the jQuery Integration

Open:

```text
http://localhost:5173/legacy-import.html
```

This page uses jQuery AJAX to communicate with the same Express backend API.

## 🔗 API Documentation

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server status |
| GET | `/api/leads` | Get all leads |
| GET | `/api/leads/:id` | Get a specific lead |
| POST | `/api/leads` | Create a new lead |
| PATCH | `/api/leads/:id` | Update lead information |
| DELETE | `/api/leads/:id` | Delete a lead |
| GET | `/api/stats` | Get dashboard statistics |

### Lead Statuses

The application supports four lead statuses:

- 🟢 New
- 🔵 Contacted
- 🟡 Qualified
- 🟣 Converted

## 🧠 What I Learned

Through this project, I practised:

- Building user interfaces using React.
- Creating REST APIs using Node.js and Express.js.
- Handling HTTP requests between frontend and backend.
- Working with JavaScript asynchronous operations.
- Implementing CRUD operations.
- Using jQuery AJAX for API communication.
- Managing local JSON data.
- Organizing frontend and backend project structures.
- Using Git and GitHub for version control.

## 🔮 Future Improvements

- [ ] Integrate PostgreSQL or MySQL.
- [ ] Implement user authentication and authorization.
- [ ] Add lead filtering and sorting.
- [ ] Add follow-up reminders.
- [ ] Create an admin dashboard.
- [ ] Add automated testing.
- [ ] Deploy the application online.

## ⚠️ Project Limitations

This is a learning and demonstration project, not production-ready CRM software.

The current application uses local JSON-file storage. A production application would require a proper database, authentication, authorization, stronger validation, logging and testing.

## 👨‍💻 Author

**Akshay Satam**

Junior Developer | Frontend & Full-Stack Development

Interested in building responsive websites and practical web applications.

- GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn Profile](YOUR_LINKEDIN_URL)

---

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>

<p align="center">
  Made with ❤️ by Akshay Satam
</p>
