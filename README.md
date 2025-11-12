# Student API – Kalvium Deployment Task

## 🧩 Overview
This API allows adding and retrieving student records with validation, CORS support, and JSON file persistence.

## 🚀 Run Locally
```bash
git clone https://github.com/[yourusername]/student-api.git
cd student-api
npm install
npm start
```
Then open http://localhost:3000 in browser.

## 🌐 Deployed URL
https://student-api-yourname.onrender.com

## 📚 API Endpoints
### 1. Add Student (POST)
`POST /api/students`
Body:
```json
{
  "name": "John Doe",
  "age": 22,
  "course": "AI & DS",
  "year": "3"
}
```

### 2. Get Students (GET)
`GET /api/students`

## 🧪 Testing
Use Postman or any REST client.

## 🧱 Technologies
- Node.js
- Express.js
- Render (Deployment)
- JSON for storage

## ⚙️ Challenges
- Configuring proper CORS for frontend requests.
- Managing file read/write errors.
- Delay during Render free-tier deployment.
