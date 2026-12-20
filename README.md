# 🏠 Apartment Rental Management Platform

A full-stack apartment rental management application that connects tenants with landlords. Tenants can discover rental properties, search listings, and submit rental requests. Landlords can publish properties and manage incoming requests.

Built using **React, TypeScript, Python, FastAPI, and MongoDB Atlas**, with AI-assisted property descriptions and a property recommendation system.

---

## 1. Project Overview

The Apartment Rental Management Platform provides a centralized digital solution for managing apartment rentals.

### Main Objectives

- Secure user registration and login.
- Separate Tenant and Landlord roles.
- Browse available rental properties.
- Search properties by city, area, or title.
- Filter properties by maximum monthly rent.
- Allow landlords to manage their own properties.
- Allow tenants to submit rental requests.
- Generate AI-assisted property descriptions.
- Recommend relevant properties to tenants.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | User interface |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive UI design |
| Build Tool | Vite | Frontend development |
| Backend | Python | Application logic |
| API Framework | FastAPI | REST API development |
| Database | MongoDB Atlas | Cloud database |
| Database Driver | Motor | Asynchronous MongoDB access |
| Authentication | JWT | Secure authentication |
| Password Security | bcrypt / passlib | Password hashing |
| API Server | Uvicorn | Runs FastAPI |

---

## 3. User Roles

### Tenant

A tenant is someone looking for a rental property.

Features:
- Register and log in.
- Browse available apartments.
- Search and filter properties.
- View property details.
- Submit rental requests.
- Explore property recommendations.

### Landlord

A landlord is someone who owns or manages rental properties.

Features:
- Register and log in.
- Add rental properties.
- Edit property information.
- Delete their own listings.
- View tenant rental requests.
- Manage their properties.

**Security requirement:** Landlords should only be able to manage their own properties and access requests associated with those properties.

---

## 4. Project Structure

```text
apartment-rental-platform/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routers/
│   │   ├── services/
│   │   └── seed.py
│   │
│   ├── requirements.txt
│   ├── .env.example
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── .env.example
│   └── .env
│
└── README.md
```

*Note: This is a high-level structure. Refer to the actual project folders for the complete file structure.*

---

## 5. Requirements

Install the following software:

- Python 3.11 or later.
- Node.js 20 or later.
- npm.
- MongoDB Atlas account or local MongoDB.
- Visual Studio Code (recommended).

---

## 6. Backend Installation

Open PowerShell:

```powershell
cd backend
```

### Step 1: Create a virtual environment

```powershell
python -m venv .venv
```

### Step 2: Activate the environment

```powershell
.venv\Scripts\Activate.ps1
```

### Step 3: Install dependencies

```powershell
python -m pip install -r requirements.txt
```

### Step 4: Configure environment variables

```powershell
Copy-Item .env.example .env
```

Configure your `.env` file:

```env
MONGODB_URL=your_mongodb_atlas_connection_string
DATABASE_NAME=apartment_rental
JWT_SECRET=your_secure_random_secret
JWT_EXPIRE_MINUTES=60
FRONTEND_ORIGIN=http://localhost:5173
```

Replace the example values with your actual configuration.

**Security:** Never upload `.env` files, database passwords, or JWT secrets to GitHub.

### Step 5: Seed demo data

```powershell
python -m app.seed
```

This inserts sample users and properties into the database.

### Step 6: Start the backend server

```powershell
python -m uvicorn app.main:app --reload
```

Backend address:

http://127.0.0.1:8000

---

## 7. Frontend Installation

Open a second PowerShell terminal:

```powershell
cd frontend
```

### Step 1: Install dependencies

```powershell
npm install
```

### Step 2: Configure frontend environment

```powershell
Copy-Item .env.example .env
```

Ensure the API base URL points to your backend:

```env
VITE_API_URL=http://localhost:8000
```

Use the exact environment variable name expected by the frontend code.

### Step 3: Start the frontend

```powershell
npm run dev
```

Frontend address:

http://localhost:5173

---

## 8. Demo Login Credentials

The seed script provides demo accounts:

| Role | Email | Password |
|---|---|---|
| Landlord | landlord@example.com | Landlord123! |
| Tenant | tenant@example.com | Tenant123! |

Use these accounts for local testing after successfully running the seed script.

Do not use demo passwords in a production deployment.

---

## 9. API Documentation

FastAPI automatically generates interactive API documentation.

**Swagger UI:**

http://127.0.0.1:8000/docs

**ReDoc:**

http://127.0.0.1:8000/redoc

**Health Check:**

http://127.0.0.1:8000/health

### Main API Operations

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/properties` | Retrieve property listings |
| POST | `/api/properties` | Create a property |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

Additional endpoints handle property management, rental requests, AI descriptions, and recommendations. Check Swagger UI for the exact implemented routes.

---

## 10. Database Design

MongoDB stores application information in collections.

### Users Collection

Stores:
- User ID.
- Name.
- Email.
- Hashed password.
- User role.

### Properties Collection

Stores:
- Property ID.
- Property title.
- Description.
- Location.
- Monthly rent.
- Bedrooms.
- Owner ID.

### Rental Requests Collection

Stores:
- Request ID.
- Property ID.
- Tenant ID.
- Request status.
- Creation date.

---

## 11. AI-Powered Features

### AI Property Description Generator

Helps landlords generate readable and professional property descriptions using property information.

The starter implementation uses a template-based fallback unless an external AI provider is configured.

### Property Recommendation Engine

Helps tenants discover relevant properties.

The current baseline uses available property content and popularity signals.

A more advanced version could incorporate:
- Tenant preferences.
- Rental budget.
- Location preferences.
- Bedroom requirements.
- Property popularity.
- Recommendation ranking.

---

## 12. Application Architecture

```text
                 TENANT / LANDLORD
                         |
                         v
                  REACT FRONTEND
                 TypeScript + Vite
                         |
                         v
                    REST APIs
                         |
                         v
                  FASTAPI BACKEND
                         |
            +------------+------------+
            |            |            |
            v            v            v
       AUTHENTICATION  SERVICES   VALIDATION
            |            |            |
            +------------+------------+
                         |
                         v
                   MONGODB ATLAS
                         |
                         v
                    API RESPONSE
                         |
                         v
                  REACT FRONTEND
                         |
                         v
                  USER INTERFACE
```

---

## 13. Testing Checklist

Before submitting the project, verify the following:

### Authentication
- [ ] Tenant registration.
- [ ] Landlord registration.
- [ ] Login functionality.
- [ ] Password hashing.
- [ ] JWT authentication.
- [ ] Role-based access control.

### Property Management
- [ ] Display available properties.
- [ ] Create property listings.
- [ ] Update property details.
- [ ] Delete property listings.
- [ ] Verify property ownership.

### Tenant Workflow
- [ ] Search properties.
- [ ] Filter by monthly rent.
- [ ] View property details.
- [ ] Submit rental requests.

### Landlord Workflow
- [ ] View owned properties.
- [ ] View rental requests.
- [ ] Manage property listings.

### AI Features
- [ ] Generate property descriptions.
- [ ] Verify fallback behavior.
- [ ] Test property recommendations.

### UI and Performance
- [ ] Responsive desktop layout.
- [ ] Responsive mobile layout.
- [ ] Test at 375px screen width.
- [ ] Handle API errors.
- [ ] Display loading states.
- [ ] Validate form inputs.

---

## 14. Future Improvements

Potential improvements include:

- Integration with an external generative AI provider.
- More personalized recommendation algorithms.
- Property image uploads.
- Tenant-landlord messaging.
- Rental payment integration.
- Email notifications.
- Advanced property filters.
- Analytics dashboard for landlords.
- Cloud deployment.
- Automated backend and frontend testing.

---

## 15. Current Development Status

The following development milestones have been reached:

| Component | Status |
|---|---|
| Python dependencies | Installed |
| MongoDB Atlas connection | Working |
| Database seeding | Successful |
| FastAPI server | Running |
| React frontend | Running |
| Property listings API | Responding |
| Frontend display | Working |

Authentication, rental workflows, authorization, and AI features still require individual functional testing before final submission.

---

## 16. Project Summary

The Apartment Rental Management Platform is a full-stack web application that simplifies the rental property discovery and management process.

It demonstrates practical implementation of:

- Frontend development.
- Backend API development.
- Python programming.
- React and TypeScript.
- MongoDB database integration.
- Authentication and authorization.
- CRUD operations.
- AI-assisted application features.
- Full-stack application architecture.

**The goal is to build a functional, secure, responsive, and AI-assisted rental management application.**

---

**Project:** Apartment Rental Management Platform  
**Frontend:** React + TypeScript + Vite + Tailwind CSS  
**Backend:** Python + FastAPI  
**Database:** MongoDB Atlas  
**Development Environment:** Visual Studio Code + PowerShell