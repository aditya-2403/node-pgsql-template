# 🚀 Node.js + PostgreSQL Backend Template

A clean and scalable backend starter using Express + PostgreSQL + Sequelize ORM.

Designed to help you quickly bootstrap REST APIs with a proper folder structure, reusable response utilities, and working CRUD examples.

---

## ✨ Features

* Express.js backend
* PostgreSQL database using Sequelize ORM
* Centralized error handling middleware
* Reusable success & error response formatting
* MVC architecture (models, controllers, routes)
* Auto database table sync on startup
* Example Contact CRUD API included
* Nodemon for development

---

## 📁 Project Structure

```
nodejs-pgsql-template/
│
├── controllers/
│   └── contactController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── contactModel.js
├── routes/
│   └── contactRoutes.js
├── utils/
│   └── response.js
├── db.js
├── server.js
├── constants.js
├── .env (ignored in git)
└── package.json
```

---

## 🛠 Installation & Setup

### 1️⃣ Clone repo

```bash
git clone https://github.com/<your-username>/nodejs-pgsql-template.git
cd nodejs-pgsql-template
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create a PostgreSQL database

Example:

```
createdb contactsdb
```

### 4️⃣ Add environment variables

Create a `.env` file in root:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=contactsdb
DB_USER=postgres
DB_PASS=your_password

NODE_ENV=development
```

### 5️⃣ Start the server

```bash
npm run dev
```

> The database tables are automatically created using Sequelize.

---

## 🔌 Available REST APIs

| Method | Endpoint          | Description             |
| ------ | ----------------- | ----------------------- |
| GET    | /api/contacts     | Fetch all contacts      |
| GET    | /api/contacts/:id | Fetch a single contact  |
| POST   | /api/contacts     | Create a new contact    |
| PUT    | /api/contacts/:id | Update existing contact |
| DELETE | /api/contacts/:id | Delete a contact        |

---

## 🧪 Example Requests

### Create Contact

**POST** `/api/contacts`

```json
{
  "name": "Bruce Wayne",
  "email": "bruce@wayne.com",
  "phone": "9876543210"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Contact created successfully",
  "data": {
    "id": 1,
    "name": "Bruce Wayne",
    "email": "bruce@wayne.com",
    "phone": "9876543210",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

## ❗Error Response Example

```json
{
  "success": false,
  "title": "Validation Error",
  "message": "All fields are mandatory!"
}
```

---

## 🔧 Customize Further

You can extend this template by adding:

* User authentication (JWT)
* More models & routes
* Pagination, Filtering, Search
* Docker support
* Swagger API docs
* Seeder scripts
* RBAC / Permissions

---

## 🧑‍💻 Contributions Welcome!

If this template helped you,
⭐ **star the repo** and feel free to improve it!

---

## 📬 Support

Have an issue or suggestion?
Open a GitHub issue — happy to assist! 😊
