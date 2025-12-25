# 📘 Subjects & Trainers Management

A simple web application to manage **Subjects** and their associated **Trainers**.  

The project is divided into:

- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **Frontend**: HTML, CSS, JavaScript
- **Features**: Add, list, delete trainers & subjects, fetch trainers by subject, fetch subject with trainers

---

## 🚀 Features

- Create and list **Subjects**
- Create and list **Trainers**
- Fetch trainers by **Trainer ID**
- Fetch trainers by **Subject**
- Fetch subject details along with assigned trainers
- Delete trainers
- Frontend with separate pages:
  - `index.html` → Home
  - `subject.html` → Manage & view subjects
  - `trainer.html` → Manage & view trainers

---

## ⚙️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Frontend**: HTML, CSS, JavaScript (Vanilla JS + Fetch API)
- **Environment Management**: dotenv

---

```
## 📂 Project Structure
project-folder/
│── backend/
| ├── node_modules
│ ├── .env
│ ├── .gitignore
| ├── database.js
│ ├── main.js
│ ├── package-lock.json
│ ├── package.json
│
|
│── frontend/
│ ├── index.html
│ ├── subject.html
│ ├── trainer.html
│ ├── script.js
│ └── style.css
│
│── README.md
```

---

## 🔑 API Endpoints

### **Subjects**
- `POST /subject` → Create new subject
- `GET /subject` → Get all subjects
- `GET /subject/:id` → Get subject with trainers

### **Trainers**
- `POST /trainer` → Create new trainer
- `GET /trainer` → Get all trainers
- `GET /trainer/:id` → Get trainer by ID
- `DELETE /trainer/:id` → Delete trainer

---

## 🖥️ Frontend Pages

- **index.html** → Homepage
- **subject.html** → Add subjects, view subjects, fetch subject with trainers
- **trainer.html** → Add trainers, view trainers, delete trainers

---

## 🔧 Installation & Setup

1. Clone the Repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

2. Backend Setup

Navigate to backend folder:
cd backend


Install dependencies:
npm install


Create a .env file inside the backend folder:
MONGO_URL=your_mongodb_connection_string
PORT=3000


Start the backend server:
node server.js

---

📌 Tech Stack

Backend: Node.js, Express.js, MongoDB, Mongoose
Frontend: HTML, CSS, Vanilla JavaScript
Tools: Nodemon, Dotenv