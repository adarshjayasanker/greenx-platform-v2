# Greenx Platform V2

### Full-Stack Business Website and Lead Management Platform

Greenx Platform V2 is a real-client production web application developed for Greenx Pest Control & Bird Netting Services.

The platform supports public-facing business operations, customer enquiry collection and internal lead management.

The application was developed to improve the company's online presence and provide a centralized workflow for managing incoming business enquiries.

**Project Type:** Real-Client Production Application  
**Developer:** Adarsh Babu Jayasanker  
**Engagement:** Independent Full-Stack Developer  
**Development Since:** September 2023  
**Status:** Operational, with ongoing development

**Live Website:** https://www.greenxpcs.com

---

## 1. Technology Stack

### Frontend
- React
- JavaScript
- Vite
- Tailwind CSS
- React Router
- Embla Carousel
- Lucide React

### Backend
- Node.js
- Express.js
- REST APIs
- Session-Based Authentication
- Middleware
- Layered Backend Architecture

### Database
- MongoDB Atlas
- Mongoose

### Deployment
- Vercel
- Render
- MongoDB Atlas

---

## 2. Core Features

### Public Website

- Responsive business website.
- Service presentation.
- About and Contact pages.
- Customer enquiry submission.
- WhatsApp integration.

### Authentication and Administration

- Administrative authentication.
- Protected administrative routes.
- Session-based authentication.
- Existing content-management functionality.

### Lead Management

- Customer enquiry management.
- Lead search and filtering.
- Pagination.
- Lead status management.
- Internal activity history.
- Internal notes.
- Follow-up scheduling.
- Follow-up tracking.

### Dashboard

- Enquiry statistics.
- Lead pipeline overview.
- Follow-up monitoring.
- Needs-attention indicators.

### Content Management

- Existing service-management functionality.
- Existing testimonial management and approval workflow.
- Ongoing development of backend-managed dynamic services.

---

## 3. System Architecture

The application follows a client-server architecture.

The React frontend communicates with the Express backend through REST APIs.

The backend uses a layered architecture to separate routing, request handling, business logic and database operations.

### High-Level Architecture

```text
                  PUBLIC USERS
                       |
                       v
                REACT FRONTEND
                  VERCEL
                       |
                       | HTTPS / REST
                       |
                       v
                EXPRESS BACKEND
                   RENDER
                       |
              -------------------
              |        |        |
              v        v        v
            Routes  Controllers Services
                                |
                                v
                           Mongoose
                                |
                                v
                         MONGODB ATLAS
```

### Authentication Architecture

The administrative authentication system uses server-side sessions.

- Express handles authentication and session management.
- MongoDB-backed session storage maintains session persistence.
- The browser maintains the session through its session cookie.
- Protected backend routes verify authentication before processing administrative requests.

---

## 4. Backend Architecture

The backend follows a layered structure:

**Routes → Controllers → Services → Database**

### Routes
Define API endpoints and connect requests to the appropriate controllers.

### Controllers
Handle HTTP requests and responses.

### Services
Contain business logic and coordinate application operations.

### Database Layer
Uses Mongoose models to interact with MongoDB Atlas.

This separation improves maintainability and keeps HTTP handling separate from business logic.

---

## 5. Production Deployment

The production application uses the following deployment flow:

```text
Browser
   |
   v
Vercel Frontend
   |
   v
api.greenxpcs.com
   |
   v
Render Backend
   |
   v
MongoDB Atlas
```

The frontend and backend are independently deployed and communicate through the production API.

---

## 6. Engineering Decisions

### React-Based Frontend

The application was rebuilt from an earlier EJS-based implementation into a React-based frontend.

This provides component-based UI development and improved separation of frontend responsibilities.

### REST API Architecture

Backend functionality is exposed through REST APIs, separating frontend presentation from server-side business logic.

### MongoDB and Mongoose

MongoDB provides document-based persistence, while Mongoose provides schema definitions and data access.

### Session-Based Authentication

Administrative authentication uses server-managed sessions rather than JWT-based authentication.

### Production Separation

The frontend, backend and database operate as separate production components.

---

## 7. Current Development Status

### Operational Functionality

- Public business website.
- Customer enquiry workflow.
- Administrative authentication.
- Lead management.
- Search and filtering.
- Activity tracking.
- Follow-up management.
- Dashboard functionality.
- Existing content-management workflows.
- Production deployment.

### Active Development

- Backend-managed dynamic services.
- Dynamic service creation and editing.
- Public rendering of backend-managed service content.
- Further reliability and security improvements.

---

## 8. Repository Structure

The project is organized into separate frontend and backend applications.

```text
greenx-platform/
|
|-- frontend/
|   |-- src/
|   |-- public/
|   |-- package.json
|   |
|
|-- backend/
|   |-- src/
|   |-- package.json
|   |
|
|-- docs/
|   |-- architecture.md
|
|-- README.md
```

The exact internal structure should be updated to match the current repository.

---

## 9. Running the Project Locally

Local setup instructions should be maintained separately for the frontend and backend.

Both applications require their respective environment variables.

Never commit production credentials, session secrets, database connection strings or API secrets.

Use `.env.example` files containing placeholder values.

---

## 10. Engineering Evidence

This project demonstrates practical experience with:

- Full-stack web application development.
- React component development.
- REST API implementation.
- MongoDB integration.
- Authentication and protected routes.
- Business workflow development.
- Frontend/backend integration.
- Production deployment.
- Ongoing application maintenance.

---

## Author

**Adarsh Babu Jayasanker**

Independent Full-Stack Developer

Email: dev.adarshjayasanker@gmail.com

GitHub: adarshjayasanker
