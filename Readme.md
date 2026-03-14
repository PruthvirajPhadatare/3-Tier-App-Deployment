# FSPL 3-Tier Application Deployment

### Docker • Docker Compose • Kubernetes • Minikube

---

# 📌 Project Overview

This project demonstrates deploying a **3-Tier Web Application** using modern **DevOps practices**.

The application is composed of three layers:

| Tier     | Technology        | Purpose          |
| -------- | ----------------- | ---------------- |
| Web Tier | React + Nginx     | Frontend UI      |
| App Tier | Node.js (Express) | Backend REST API |
| DB Tier  | MySQL             | Data persistence |

The project demonstrates deployment using:

* Docker containers
* Docker Compose orchestration
* Kubernetes deployments (Minikube)
* Persistent storage
* Horizontal Pod Autoscaling
* Ingress routing

---

# 🏗 Architecture Diagram

```mermaid
flowchart LR

User((User Browser))

subgraph Kubernetes Cluster

Ingress[Ingress Controller]

subgraph Web Layer
WebService[Web Service]
WebPod[Web Tier Pod<br/>Nginx + React]
end

subgraph App Layer
AppService[App Service]
AppPod[App Tier Pod<br/>Node.js API]
end

subgraph Database Layer
DBService[MySQL Service]
DBPod[(MySQL Pod)]
Storage[(Persistent Volume)]
end

end

User --> Ingress
Ingress --> WebService
WebService --> WebPod
WebPod --> AppService
AppService --> AppPod
AppPod --> DBService
DBService --> DBPod
DBPod --> Storage
```

---

# 🐳 Docker Architecture

```mermaid
flowchart LR

User((Browser))

subgraph Docker Host

Web[Nginx + React<br/>Web Container]
App[Node.js API<br/>App Container]
DB[(MySQL Database<br/>Container)]

end

User --> Web
Web --> App
App --> DB
```

Docker components used:

* Dockerfile
* Docker Compose
* Docker networking
* Docker volumes

---

# ☸ Kubernetes Architecture

The application is deployed to a **Kubernetes cluster using Minikube**.

| Component         | Purpose                       |
| ----------------- | ----------------------------- |
| Deployment        | Manage application pods       |
| Service           | Enable internal communication |
| Ingress           | Route external traffic        |
| ConfigMap         | Application configuration     |
| Secret            | Secure credentials            |
| Persistent Volume | Database storage              |
| HPA               | Horizontal scaling            |

---

# 📂 Project Structure

```
FSPL-3Tier
│
├── application-code
│   │
│   ├── web-tier
│   │   ├── Dockerfile
│   │   └── React + Nginx application
│   │
│   └── app-tier
│       ├── Dockerfile
│       └── Node.js API
│
├── db
│   └── init.sql
│
├── docker-compose.yml
│
└── kubernetes
    ├── app-deployment.yaml
    ├── web-deployment.yaml
    ├── mysql-deployment.yaml
    ├── app-service.yaml
    ├── web-service.yaml
    ├── mysql-service.yaml
    ├── mysql-pv.yaml
    ├── mysql-pvc.yaml
    ├── ingress.yaml
    ├── configmap.yaml
    ├── secret.yaml
    └── hpa.yaml
```

---

# 🐳 Docker Deployment

## Build Images

```bash
docker build -t fspl-3tier-app-tier ./application-code/app-tier
docker build -t fspl-3tier-web-tier ./application-code/web-tier
```

---

## Run with Docker Compose

```bash
docker compose up --build
```

Containers created:

| Container | Port |
| --------- | ---- |
| web-tier  | 80   |
| app-tier  | 4000 |
| mysql-db  | 3306 |

---

## Access Application

```
http://localhost
```

---

# ☸ Kubernetes Deployment

## Start Minikube

```bash
minikube start
```

---

## Deploy Database

```bash
kubectl apply -f kubernetes/mysql-pv.yaml
kubectl apply -f kubernetes/mysql-pvc.yaml
kubectl apply -f kubernetes/mysql-deployment.yaml
kubectl apply -f kubernetes/mysql-service.yaml
```

---

## Deploy Backend

```bash
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/secret.yaml
kubectl apply -f kubernetes/app-deployment.yaml
kubectl apply -f kubernetes/app-service.yaml
```

---

## Deploy Frontend

```bash
kubectl apply -f kubernetes/web-deployment.yaml
kubectl apply -f kubernetes/web-service.yaml
```

---

## Enable Ingress

```bash
minikube addons enable ingress
kubectl apply -f kubernetes/ingress.yaml
```

---

## Access Application

Option 1

```
minikube service web-tier
```

Option 2

```
kubectl port-forward svc/web-tier 8080:80
```

Then open:

```
http://localhost:8080
```

---

# 💾 Persistent Storage

The MySQL database uses persistent storage to ensure data is retained across container or pod restarts.

| Environment | Storage                                  |
| ----------- | ---------------------------------------- |
| Docker      | Docker Volume                            |
| Kubernetes  | PersistentVolume + PersistentVolumeClaim |

Mounted path:

```
/var/lib/mysql
```

---

# 📈 Horizontal Pod Autoscaler

Backend services scale automatically based on CPU usage.

Apply:

```bash
kubectl apply -f kubernetes/hpa.yaml
```

Example configuration:

| Parameter     | Value |
| ------------- | ----- |
| Min Pods      | 1     |
| Max Pods      | 5     |
| CPU Threshold | 50%   |

---

# 🧪 Health Check APIs

```
/health
/transaction
```

Example:

```bash
curl http://localhost:4000/health
```

---

# 🚀 DevOps Concepts Implemented

This project demonstrates:

* Containerization with Docker
* Multi-container architecture
* Docker Compose orchestration
* Kubernetes container orchestration
* Microservices architecture
* Persistent storage management
* ConfigMaps & Secrets
* Horizontal Pod Autoscaling
* Ingress-based routing
* Infrastructure as Code

---

# 🛠 Technologies Used

| Technology        | Purpose                       |
| ----------------- | ----------------------------- |
| Docker            | Containerization              |
| Docker Compose    | Multi-container orchestration |
| Kubernetes        | Container orchestration       |
| Minikube          | Local Kubernetes cluster      |
| React             | Frontend                      |
| Node.js / Express | Backend                       |
| MySQL             | Database                      |
| Nginx             | Web server                    |

---

# 👨‍💻 Author

**Pruthviraj Phadatare**

DevOps Engineer
