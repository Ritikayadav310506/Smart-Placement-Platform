# Smart Placement Platform

A full-stack web application designed to provide a centralized platform for students and placement-related activities.

## 📌 Project Overview

Smart Placement Platform is a full-stack web application built to simplify and organize the placement process for students.

The application provides a structured platform where students can interact with placement-related services through a modern web interface, while the backend handles API requests, authentication, and database operations.

## ✨ Features

* Student registration
* User authentication and authorization
* Student-related data management
* REST API based backend
* MySQL database integration
* React-based frontend
* Responsive user interface
* Separate frontend and backend architecture

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* HTML5
* CSS3
* Axios
* React Router

### Backend

* Node.js
* Express.js
* JavaScript
* REST APIs
* JWT
* bcryptjs
* CORS
* dotenv

### Database

* MySQL
* mysql2

### Development Tools

* VS Code
* Git
* GitHub
* Git Bash

## 🏗️ Project Structure

```text
Smart-Placement-Platform/
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── Database/
│
├── .gitignore
└── README.md
```

> **Note:** `.env`, `node_modules`, and generated build files are excluded from GitHub using `.gitignore`.

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ritikayadav310506/Smart-Placement-Platform.git
cd Smart-Placement-Platform
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder.

Example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart-placement-platform
DB_PORT=3306
PORT=5000
```

Replace `your_password` with your local MySQL password.

Start the backend:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## 🗄️ Database Setup

1. Install and open MySQL / MySQL Workbench.
2. Create the database:

```sql
CREATE DATABASE `smart-placement-platform`;
```

3. Select the database:

```sql
USE `smart-placement-platform`;
```

4. Run the SQL files available in the `Database` folder.
5. Make sure the database credentials in `backend/.env` match your MySQL configuration.

## 🔐 Environment Variables

The backend uses environment variables for database and server configuration.

Example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart-placement-platform
DB_PORT=3306
PORT=5000
```

**Never commit the actual `.env` file or database password to GitHub.**

## 🔌 API

The backend exposes REST API endpoints that are consumed by the React frontend.

Backend base URL:

```text
http://localhost:5000
```

The API structure is organized using:

* Routes
* Controllers
* Models
* Middleware
* Database configuration

## 🧪 Production Build

To create a production build of the frontend:

```bash
cd frontend
npm run build
```

The generated production files are placed inside the `dist` directory.

## 🚀 Running the Complete Application

You need two terminals.

### Terminal 1: Backend

```bash
cd backend
node server.js
```

### Terminal 2: Frontend

```bash
cd frontend
npm run dev
```

Then open:

```text
http://localhost:5173
```

## 🔮 Future Improvements

* Placement drive management
* Job and internship listings
* Student profile management
* Resume upload and management
* Application tracking
* Admin dashboard
* Placement statistics and analytics
* Company management
* Email notifications
* Role-based dashboards
* Deployment using cloud services

## 📸 Screenshots



## 🏠 Home Page

![Home Page](\screenshot\home.png)

## 🔐 Login Page

![Login Page](screenshot\login page.png)

## 👨‍🎓 Student Dashboard

![Student Dashboard](screenshot\student dashboard.png)

## 💼 Jobs

![Jobs Page](screenshot\student dashboard.png)


## 🏢 Recruiter Dashboard

![Recruiter Dashboard](screenshot\recruiter dashboard.png)

## 🛠️ Admin Dashboard

![Admin Dashboard](screenshot\admin dashboard.png)

## 👩‍💻 Author

**Ritika Yadav**

B.Tech Information Technology Student

GitHub: [Ritikayadav310506](https://github.com/Ritikayadav310506)

---

⭐ If you find this project useful, consider giving it a star!
