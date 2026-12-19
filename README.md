# Employee Management System

A starter full-stack Employee Management System using React + Vite, Axios, Bootstrap 5,
Spring Boot, Spring Data JPA, and MySQL.

## Requirements
- Node.js 20+ and npm
- Java 21+
- Maven 3.9+
- MySQL 8+

## Project structure
- `frontend/` — React + Vite application
- `backend/` — Spring Boot REST API

## 1. Configure MySQL
Create the database:

```sql
CREATE DATABASE employee_management;
```

Update `backend/src/main/resources/application.properties` with your MySQL username
and password. The defaults are `root` and an empty password; change them to match
your local MySQL setup.

## 2. Run the backend
Open a terminal in `backend/`:

```bash
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

## 3. Run the frontend
Open another terminal in `frontend/`:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List employees |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

## Notes
- Hibernate uses `ddl-auto=update` to create/update the `employees` table.
- Email addresses are unique.
- This is a learning starter project. Add authentication, authorization,
  pagination, and production database migrations before deploying publicly.
