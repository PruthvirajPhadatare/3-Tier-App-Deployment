# FSPL 3-Tier Application Deployment via Docker

A production-style **3-tier web application deployment** using **Docker, Docker Compose, Nginx, Node.js, and MySQL**.
This project demonstrates how to containerize and orchestrate a full application stack with proper service separation, health checks, and automated database initialization.

---

# Architecture

The application follows a **3-tier architecture pattern**.

```
Browser
   │
   ▼
Nginx (Web Tier)
   │
   ▼
Node.js API (Application Tier)
   │
   ▼
MySQL Database (Database Tier)
```

### Components

| Tier          | Technology        | Purpose                        |
| ------------- | ----------------- | ------------------------------ |
| Web Tier      | Nginx             | Reverse proxy and UI hosting   |
| App Tier      | Node.js + Express | Backend API and business logic |
| Database Tier | MySQL             | Stores transaction data        |

---

# Features

* Containerized application using **Docker**
* Multi-container orchestration using **Docker Compose**
* **3-tier microservice architecture**
* Reverse proxy using **Nginx**
* Backend REST API using **Node.js (Express)**
* **MySQL database with automatic initialization**
* Persistent storage using **Docker volumes**
* Container health checks
* Environment variable configuration
* Automated service startup ordering

---

# Project Structure

```
FSPL-3Tier
│
├── application-code
│   ├── app-tier
│   │   ├── Dockerfile
│   │   ├── index.js
│   │   ├── TransactionService.js
│   │   ├── DbConfig.js
│   │   └── package.json
│   │
│   └── web-tier
│       ├── Dockerfile
│       ├── nginx.conf
│       └── frontend files
│
├── db
│   └── init.sql
│
├── docker-compose.yml
└── README.md
```

---

# Prerequisites

Make sure the following tools are installed:

* Docker
* Docker Compose
* Git

Check installation:

```
docker --version
docker compose version
```

---

# Setup & Deployment

Clone the repository:

```
git clone https://github.com/<your-username>/FSPL-3Tier.git
cd FSPL-3Tier
```

Start the application:

```
docker compose down -v
docker compose up --build
```

Docker Compose will automatically:

1. Start the **MySQL database container**
2. Run the **database initialization script**
3. Start the **Node.js backend service**
4. Start the **Nginx web server**

---

# Database Initialization

The database is automatically created using:

```
db/init.sql
```

It performs:

* Table creation
* Sample transaction data insertion

Example table:

| id | amount | description     |
| -- | ------ | --------------- |
| 1  | 400    | groceries       |
| 2  | 100    | class           |
| 3  | 200    | other groceries |
| 4  | 10     | brownies        |

---

# Application Endpoints

### Health Check

```
GET /health
```

Example:

```
curl http://localhost:4000/health
```

Response:

```
"This is the health check"
```

---

### Get All Transactions

```
GET /transaction
```

Example:

```
curl http://localhost:4000/transaction
```

Response:

```json
{
  "result": [
    { "id": 1, "amount": 400, "description": "groceries" },
    { "id": 2, "amount": 100, "description": "class" },
    { "id": 3, "amount": 200, "description": "other groceries" },
    { "id": 4, "amount": 10, "description": "brownies" }
  ]
}
```

---

# Accessing the Application

Backend API:

```
http://localhost:4000
```

Frontend UI:

```
http://localhost/#/db
```

---

# Docker Containers

Check running containers:

```
docker ps
```

Expected services:

* mysql-db
* app-tier
* web-tier

---

# Technologies Used

* Docker
* Docker Compose
* Nginx
* Node.js
* Express
* MySQL
* Linux

---

# DevOps Concepts Demonstrated

* Containerization
* Multi-service orchestration
* Service dependency management
* Health checks
* Database seeding
* Reverse proxy architecture
* Microservice separation

---

# Future Improvements

Possible enhancements:

* Deploy on **AWS using Terraform**
* CI/CD pipeline with **GitHub Actions**
* Kubernetes deployment
* Monitoring with **Prometheus + Grafana**
* Container registry integration

---

# Author

**Pruthviraj Phadatare**

DevOps Engineer 
