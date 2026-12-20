# 🏠 RentSpace – AI-Powered Apartment Rental Management Platform

A full-stack AI-assisted apartment rental management platform that connects tenants with landlords. Tenants can discover rental properties, search listings, receive property recommendations and submit rental requests. Landlords can publish properties, manage listings, handle rental requests and generate professional property descriptions using Google Gemini AI.

Built with **React.js, TypeScript, Python, FastAPI, MongoDB Atlas and Google Gemini API**.

---

## 1. Project Overview

RentSpace provides a centralized digital platform for apartment rental discovery and management.

### Main Objectives

- Secure user registration and login.
- Separate Tenant and Landlord roles.
- Browse available rental properties.
- Search properties by city, area and title.
- Filter properties by maximum monthly rent.
- Allow landlords to manage their own properties.
- Allow tenants to submit rental requests.
- Generate AI-powered property descriptions.
- Recommend relevant rental properties.
- Provide a responsive and user-friendly interface.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | User interface |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive UI |
| Build Tool | Vite | Frontend development |
| Backend | Python | Application logic |
| API Framework | FastAPI | REST API development |
| Database | MongoDB Atlas | Cloud database |
| Database Driver | Motor | Asynchronous MongoDB access |
| Authentication | JWT | Token-based authentication |
| Password Security | Bcrypt | Password hashing |
| AI Integration | Google Gemini API | AI property descriptions |
| AI SDK | Google Gen AI SDK | Gemini API communication |
| API Server | Uvicorn | Runs FastAPI |
| API Communication | Axios | Frontend-backend integration |

---

## 3. User Roles

### Tenant

- Register and log in.
- Browse available apartments.
- Search and filter properties.
- View property details.
- Submit rental requests.
- Explore property recommendations.

### Landlord

- Register and log in.
- Create property listings.
- Manage their own properties.
- Publish rental properties.
- View incoming tenant requests.
- Accept or reject rental requests.
- Generate AI-powered property descriptions.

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
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── docs/
├── README.md
└── .gitignore
```

---

## 5. Backend Setup

### Requirements

- Python 3.11 or later.
- Node.js 20 or later.
- npm.
- MongoDB Atlas account.
- Google Gemini API key.
- Visual Studio Code (recommended).

### Step 1: Navigate to backend

```powershell
cd backend
```

### Step 2: Create virtual environment

```powershell
python -m venv .venv
```

### Step 3: Activate environment

```powershell
.venv\Scripts\Activate.ps1
```

### Step 4: Install dependencies

```powershell
python -m pip install -r requirements.txt
```

### Step 5: Configure environment variables

```powershell
Copy-Item .env.example .env
```

Configure the backend `.env` file:

```env
MONGODB_URL=your_mongodb_atlas_connection_string
DATABASE_NAME=apartment_rental
JWT_SECRET=your_secure_random_secret
JWT_EXPIRE_MINUTES=60
FRONTEND_ORIGIN=http://localhost:5173

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_configured_gemini_model
```

Replace the example values with your actual credentials and configuration.

**Security:** Never commit `.env` files, API keys, database passwords or JWT secrets to GitHub.

### Step 6: Seed demo data

```powershell
python -m app.seed
```

### Step 7: Start backend server

```powershell
python -m uvicorn app.main:app --reload
```

Backend:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

---

## 6. Frontend Setup

Open another PowerShell terminal.

### Step 1: Navigate to frontend

```powershell
cd frontend
```

### Step 2: Install dependencies

```powershell
npm install
```

### Step 3: Configure environment

Create `.env` using `.env.example`.

Example:

```env
VITE_API_URL=http://localhost:8000
```

### Step 4: Start frontend

```powershell
npm run dev
```

Frontend:

http://localhost:5173

---

## 7. Authentication and Security

RentSpace implements authentication and access control for tenants and landlords.

Security features include:

- User registration and login.
- JWT-based authentication.
- Bcrypt password hashing.
- Role-based authorization.
- Protected API endpoints.
- Landlord property ownership restrictions.
- Environment-based secret management.

Landlords should only be able to manage their own properties and associated rental requests.

---

## 8. AI Integration – Google Gemini

RentSpace integrates Google Gemini AI to generate professional property descriptions.

### AI Property Description Generator

The AI feature helps landlords create attractive property descriptions using property information such as:

- Property title.
- Location.
- Number of bedrooms.
- Monthly rent.
- Property details.

### AI Processing Workflow

```text
Landlord
   |
   v
React Frontend
   |
   v
FastAPI AI Endpoint
   |
   v
Google Gemini API
   |
   v
AI-Generated Description
   |
   v
Frontend Display
   |
   v
Landlord Reviews Description
```

### AI Reliability

The integration includes:

- Gemini API communication.
- Asynchronous request handling.
- Retry handling for temporary service errors.
- Timeout management.
- Logging and exception handling.
- Template-based fallback description generation.

The fallback mechanism helps the application continue generating descriptions when the external AI service is temporarily unavailable.

**Note:** Gemini-generated descriptions should be reviewed by the landlord before publication.

---

## 9. Property Recommendation Engine

RentSpace includes a property recommendation feature to help tenants discover relevant rental properties.

The current recommendation baseline uses available property information and popularity signals.

Recommendation improvements could incorporate:

- Tenant rental budget.
- Preferred location.
- Bedroom requirements.
- Property popularity.
- Tenant preferences.
- Personalized ranking.

The current implementation is a baseline recommendation approach, not a trained machine-learning recommendation model.

---

## 10. Rental Management Workflow

### Tenant Workflow

1. Register or log in.
2. Browse available properties.
3. Search by location or property title.
4. Filter by maximum monthly rent.
5. View property information.
6. Submit a rental request.
7. Explore recommended properties.

### Landlord Workflow

1. Register or log in.
2. Access the landlord dashboard.
3. Create a property listing.
4. Generate an AI-assisted description.
5. Publish the property.
6. View incoming rental requests.
7. Accept or reject rental requests.

---

## 11. Database Design

MongoDB Atlas stores the application's information.

### Users Collection

- User ID.
- Name.
- Email.
- Hashed password.
- User role.

### Properties Collection

- Property ID.
- Property title.
- Description.
- Location.
- Monthly rent.
- Bedrooms.
- Owner ID.

### Rental Requests Collection

- Request ID.
- Property ID.
- Tenant ID.
- Request status.
- Creation date.

---

## 12. API Documentation

FastAPI provides interactive API documentation.

**Swagger UI:**

http://127.0.0.1:8000/docs

**ReDoc:**

http://127.0.0.1:8000/redoc

**Health Check:**

http://127.0.0.1:8000/health

The application includes API operations for:

- Authentication.
- Property management.
- Property search.
- Rental request management.
- AI description generation.
- Property recommendations.

Refer to Swagger UI for the exact implemented routes and request schemas.

---

## 13. Testing and Validation

The following functionality has been exercised during development:

| Component | Observed Status |
|---|---|
| MongoDB Atlas connection | Working |
| Database seeding | Successful |
| FastAPI backend | Running |
| React frontend | Running |
| Property listings | Working |
| Property recommendations | Working |
| Gemini description generation | Successful |
| Rental request submission | Successful |
| AI fallback handling | Implemented |
| GitHub repository connection | Successful |

A rental request submission returned HTTP `201 Created`.

Gemini integration also successfully generated a property description and returned the source as `gemini`.

Additional regression testing should cover registration, authentication, landlord authorization, property editing and deletion, rental request acceptance/rejection, responsive layouts and API error handling.

---

## 14. Future Improvements

Potential improvements include:

- Personalized machine-learning recommendations.
- Tenant-landlord messaging.
- Property image uploads.
- Online rental payment integration.
- Email and notification services.
- Advanced analytics dashboard.
- More detailed property search filters.
- Automated backend and frontend testing.
- Cloud deployment and monitoring.
- Property performance analytics.

---

## 15. Project Summary

RentSpace demonstrates the integration of modern full-stack development technologies with generative AI.

The project combines:

- Python backend development.
- FastAPI REST API development.
- React.js and TypeScript frontend development.
- MongoDB Atlas database integration.
- JWT authentication and authorization.
- CRUD operations.
- Google Gemini AI integration.
- AI-assisted content generation.
- Property recommendation functionality.
- Full-stack application architecture.

RentSpace demonstrates how AI capabilities can be integrated into a practical business application to improve user experience and simplify rental property management.

---

## Project Information

**Project:** RentSpace – AI-Powered Apartment Rental Management Platform

**Frontend:** React.js + TypeScript + Vite + Tailwind CSS

**Backend:** Python + FastAPI

**Database:** MongoDB Atlas

**AI Integration:** Google Gemini API

**Version Control:** Git + GitHub

**Development Environment:** Visual Studio Code + PowerShell

**GitHub Repository:**

https://github.com/sankeraswin579-crypto/Apartment_rental_platform