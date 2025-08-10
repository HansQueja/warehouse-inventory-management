# Fullstack AI-Driven Delivery Dashboard with Profiling & Analytics

## 📌 Overview  
The **Fullstack AI-Driven Delivery Dashboard** is a multi-service platform designed for **driver, mechanic, and helper profiling** with integrated **AI-powered analytics**. It includes a **Laravel backend API**, **Next.js frontend UI**, a **Flask AI microservice**, and **Metabase dashboards** for visual analytics — all orchestrated via Docker.

<img width="2310" height="1414" alt="image" src="https://github.com/user-attachments/assets/470c4d02-b0e2-4fc4-97c7-182a66e07dc1" />
<img width="1910" height="1186" alt="image" src="https://github.com/user-attachments/assets/02483ac2-1bfa-4952-a35f-bbc12554462c" />



The system tracks:  
- Real-time inventory tracking via barcode/RFID scans
- Loading & unloading activity monitoring
- Visualizing inventory movement with Chart.js and Metabase
- PostgreSQL storage with queryable history

---

## 🗂 Project Structure

```bash
smart-warehouse/
├── scanner-service/              # Flask microservice for barcode scanning
│   ├── app.py
│   └── requirements.txt
│
├── backend/                      # Laravel API backend
│   ├── app/
│   │   ├── Models/
│   │   └── Http/Controllers/
│   ├── database/migrations/
│   └── .env
│
├── frontend/                     # Next.js + Chart.js dashboard
│   ├── pages/
│   │   └── dashboard.js
│   └── styles/
│
├── docker-compose.yml            # Orchestration for all services
└── README.md
```

---

## ⚙ Services
### 1️⃣ Backend (Laravel API)
- Exposes REST endpoints for:
  - Fetching inventory data
  - Interfacing with the scanner microservice
- Stores inventory changes in PostgreSQL
- Handles IN/OUT transaction logging

**Key Model:**
```php
Inventory {
  id,
  sku,
  product_name,
  quantity,
  last_scanned,
  status // IN or OUT
}
```

### 2️⃣ Frontend (Next.js + Chart.js)
- `/dashboard` page displays:
  - Line chart of quantity over time
  - Minimalist, responsive UI with plain CSS

<img width="1910" height="1186" alt="image" src="https://github.com/user-attachments/assets/9932d485-570c-4531-9908-d46100684b67" />


### 3️⃣ Metabase
- Connects directly to PostgreSQL
- Provides analytics dashboards:
  - Time series: Inventory scans over time
  - Pie chart: Status IN vs OUT
  - Bar chart: Top moved SKUs

---

## 🐳 Docker Orchestration
Root docker-compose.yml orchestrates all services:
- PostgreSQL (DB)
- Laravel backend
- Next.js frontend
- Flask AI microservice
- Metabase analytics

Example:

```bash
docker-compose up --build
```
This launches all microservices and makes them available locally.

To enable hot-reload on Next.js, run the following:
```bash
docker-compose up --watch
```

---

## 📦 Installation & Setup
### 1. Clone Repository
```bash
git clone [<REPO_URL>](https://github.com/HansQueja/warehouse-inventory-management)
cd fullstack-ai-dashboard
```
### 2. Configure Environment Variables
Update `.env` files in any other required service.
> Note: Use placeholders here — your own credentials and API keys will go.

### 3. Build & Run with Docker
```bash
docker-compose up --build
```
### 4. Run Laravel Migrations
```bash
docker exec -it fullstack-ai-dashboard-backend-1 bash
php artisan migrate
```

---

## 📊 Sample API Endpoint
GET `/api/inventory`

Response:
```json
[
  {
    "sku": "ABC123",
    "product_name": "Widget A",
    "quantity": 10,
    "last_scanned": "2025-08-10T10:15:00",
    "status": "IN"
  }
]
```
POST `/api/scan`

Body:
```json
{
  "sku": "XYZ789",
  "product_name": "Widget B",
  "quantity": 5,
  "status": "OUT"
}
```

---

## 📈 Metabase Dashboards
Available Visualizations:
- **Inventory Over Time:** Line chart of quantity
- **Movement Breakdown:** IN vs OUT ratio
- **Top SKUs:** Most moved products

---

🛠 Tech Stack
- **Backend:** Laravel 10, PHP 8.x
- **Frontend:** Next.js 13, Chart.js
- **AI Service:** Flask, scikit-learn, pandas
- **Database:** PostgreSQL
- **Analytics:** Metabase
- **Containerization:** Docker & Docker Compose

---

## 📜 License
MIT License — Feel free to modify and distribute.
