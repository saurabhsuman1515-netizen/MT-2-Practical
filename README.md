# Set A – Student Management System

A full-stack CRUD application built with React + Vite, Node.js, Express, Mongoose and MongoDB Atlas.

## Set A requirements
- Database: `studentDB`
- Collection: `students`
- Fields: `name` (String), `age` (Number), `course` (String), `branch` (String)
- `POST /students` – create (201)
- `GET /students` – list all (200)
- `PUT /students/:id` – update using `findByIdAndUpdate`, `$set`, `{ new: true, runValidators: true }`
- `DELETE /students/:id` – delete
- Invalid IDs return 400; missing records return 404.

## 1. MongoDB Atlas setup
1. Create a free cluster at https://cloud.mongodb.com/.
2. Create a database user (username and password).
3. In Network Access, add your current IP address. For temporary local testing only, you may allow `0.0.0.0/0`; restrict it again after testing.
4. Select Connect > Drivers > Node.js and copy the connection string.
5. Replace the username, password and cluster host in the connection string. Keep `/studentDB` as the database name.
6. Never share your real connection string or commit `.env` to GitHub.

## 2. Run the backend
Open a terminal:
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then paste your Atlas URI:
```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/studentDB?retryWrites=true&w=majority
```
Start the server:
```bash
npm run dev
```
Expected messages: `Connected to MongoDB Atlas` and `Server running at http://localhost:5000`.

## 3. Run the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local Vite URL shown in the terminal (normally http://localhost:5173).

## 4. API testing in Postman
Base URL: `http://localhost:5000`

Create – `POST /students`, Body > raw > JSON:
```json
{ "name": "Aarav Sharma", "age": 20, "course": "B.Tech", "branch": "CSE" }
```
List – `GET /students`

Update – `PUT /students/REPLACE_WITH_ID`, Body > raw > JSON:
```json
{ "age": 21, "branch": "IT" }
```
Delete – `DELETE /students/REPLACE_WITH_ID`

Create three sample records to test the API. Also test missing fields, invalid age, malformed ID and a valid but nonexistent ID.

## Folder structure
- `frontend/` – React dashboard with create, list, search, update and delete.
- `backend/models/Student.js` – Mongoose schema.
- `backend/routes/studentRoutes.js` – CRUD API routes.
- `backend/server.js` – Express app and Atlas connection.

## Notes
- Backend API URL can be changed with `frontend/.env` using `VITE_API_URL=http://localhost:5000`.
- This project intentionally does not include `node_modules` or real database credentials.
