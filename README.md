# EduSphere ERP - Enterprise Student Management System

EduSphere ERP is a production-ready, enterprise-grade Student ERP Management System designed for universities. It provides role-based portal access (RBAC) to handle course enrollments, attendance registers, scheduling conflict detection, grading marks, invoice fees, and library/hostel/transport campus services.

---

## 🚀 Tech Stack

### Backend
- **Java 21 / 26** & **Spring Boot 3.4**
- **Spring Security** & **Spring Data JPA**
- **Hibernate** (PostgreSQL normalization mappings)
- **JWT (Json Web Tokens)** stateless session provider
- **Redis Cache** (Token blacklists and OTP codes)
- **OpenPDF** (Receipt formatting)
- **Apache POI** (Excel exporting)

### Frontend
- **React 19** & **TypeScript**
- **Vite** bundler
- **Tailwind CSS v4** layouts
- **Material UI v6** component libraries
- **Framer Motion** screen animations
- **Chart.js** dashboard metrics

### Infrastructure
- **PostgreSQL 16**
- **Redis 7**
- **Nginx** reverse proxy router
- **Docker & Docker Compose**

---

## 🛠️ Design Patterns & Best Practices

- **SOLID Principles:** Separation of concerns using clean domain modeling.
- **Domain Driven Design (DDD):** Isolating domain entities (Core) from database mapping layers (Infrastructure) and business handlers (Application).
- **Strategy Pattern:** Decoupling report generation formats (PDF vs. Excel exporters).
- **Repository & DTO Pattern:** Preventing database circular serialization issues and lazy-initialization errors.

---

## 📂 Project Directory Structure

```
edusphere-erp/
├── backend/
│   ├── pom.xml
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/edusphere/
│   │   │   │   ├── EduSphereApplication.java  # Main Class & Boot Seed Logic
│   │   │   │   ├── core/
│   │   │   │   │   ├── domain/               # JPA Normalization Entities & Enums
│   │   │   │   │   ├── repository/           # Spring Data JPA Interfaces
│   │   │   │   │   └── service/              # Usecase Service Contracts
│   │   │   │   ├── application/
│   │   │   │   │   ├── dto/                  # Data Transfer Objects
│   │   │   │   │   └── service/              # Usecase Implementations
│   │   │   │   ├── infrastructure/
│   │   │   │   │   ├── config/               # Redis & Security Configuration
│   │   │   │   │   ├── security/             # JWT & Custom UserDetails Filters
│   │   │   │   │   ├── scheduler/            # Spring Scheduled Alert Tasks
│   │   │   │   │   └── reports/              # PDF & Excel Generators
│   │   │   │   └── presentation/
│   │   │   │       ├── controller/           # REST APIs (with Method @PreAuthorize)
│   │   │   │       └── exception/            # Global Exception Handler
│   │   │   └── resources/
│   │   │       ├── application.yml           # Database & JWT properties
│   │   │       └── schema.sql                # Raw DDL for PostgreSQL setup
│   └── Dockerfile
│
├── frontend/
│   ├── package.json
│   ├── vite.config.ts
│   ├── nginx.conf
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── theme.ts                          # MUI light/dark theme profiles
│   │   ├── context/                          # Auth & Theme Provider context
│   │   ├── services/                         # Axios client with JWT interceptor
│   │   ├── components/                       # Layout sidebar & guarded routes
│   │   └── pages/                            # Auth screens, portals & charts
│   └── Dockerfile
│
└── docker-compose.yml
```

---

## 🐳 Quick Start: Running via Docker

To spin up the entire application including PostgreSQL database, Redis, Spring Boot API, and Nginx served React UI, run:

```bash
docker-compose up --build -d
```

### Accessing the Ports
- **Frontend Dashboard:** [http://localhost](http://localhost) (Proxied to port 80)
- **Backend API Docs (Swagger UI):** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

---

## 🔑 Default Seed Account

The database bootstrapper automatically configures default roles and seeds a primary super administrator account on startup:

- **Email:** `admin@edusphere.com`
- **Password:** `adminpassword`

---

## 🔁 Deployments

- **Render:** Use `render.yaml` (or `render.json`) to create two services: a Docker web service for the backend (uses `backend/Dockerfile`) and a static site for the frontend (builds `frontend` and serves `frontend/dist`). Set database and secret env vars via the Render dashboard after linking the repo.
- **Vercel:** `vercel.json` is configured to deploy the frontend from the `frontend` folder using `@vercel/static-build` (`npm run build` → `dist`). Connect the repository in Vercel and enable the Git integration for automatic deployments.

Files added:
- [render.yaml](render.yaml)
- [render.json](render.json)
- [vercel.json](vercel.json)

If you want, I can add GitHub Actions to automate deploys to Render/Vercel and example environment variable templates. What would you like next?
