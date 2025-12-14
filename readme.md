## 🍬 Sweet Shop Management System

A robust, full-stack **MERN (MongoDB, Express, React, Node.js)** application for managing and selling sweets, featuring secure authentication and Role-Based Access Control (RBAC).

## 🚀 Key Features

* **Role-Based Access Control (RBAC):** Users are assigned one of two roles upon registration:
    * **Admin:** Full inventory control (CRUD). Requires a secret key (`superman`) during registration.
    * **Customer:** Can search, view stock, and purchase items.
* **Full Inventory Management:**
    * Add, Edit, and Delete sweets (Admin only).
    * Dedicated **Restock** functionality to update specific quantities (Admin only).
* **Localization:** Pricing displayed in **Rupees (₹)** with support for different **units (kg/pc)**.
* **Search & Filtering:** Real-time search by sweet **Name** or **Category**.
* **Secure Authentication:** Token-based authorization using **JSON Web Tokens (JWT)** protects all protected API routes.
* **Modern UI:** Visually engaging design with thematic colors, shadows, and transitions (designed with Tailwind CSS).
* **Simplified Deployment:** Managed by a single `docker-compose.yml` file.

## 🛠️ Tech Stack and Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React (Vite), Tailwind CSS | Single-Page Application (SPA) for dynamic UI and Admin/Customer views. |
| **Backend** | Node.js, Express.js | RESTful API endpoints for authentication and inventory management. |
| **Database** | MongoDB | Persistent storage for Users and Sweet Inventory. |
| **Deployment** | Docker & Docker Compose | Containerization for consistent, single-command setup. |

## 📦 Setup & Installation

The fastest way to run this application is using Docker Compose.

### Prerequisites

* Node.js (v18+)
* npm
* Docker and Docker Compose installed

### 1. Clone the Repository

```bash
git clone [YOUR REPOSITORY URL HERE]
cd sweet-shop-mern


2. Run the Application
Execute this single command from the root directory to build all services (MongoDB, Backend, Frontend) and run them:

Bash

docker compose up --build

3. Access the Application
Once the services are running

Service,Access     URL
Frontend         UI,http://localhost:5173
Backend          API,http://localhost:5001
MongoDB,         mongodb://localhost:27017

🔒 User Roles and Credentials
Registration
Customer: Use the /register page without entering the Secret Key.

Admin: Use the /register page and enter the Secret Key: superman

Testing
You can use the following default credentials to test both roles:
Role	    Email	                Password	    Secret Key (for Registration)
Admin	    admin@sweets.com	    password	    superman
Customer	user@sweets.com	        password	    (Leave Blank)


🤖 AI Usage Statement
This project was developed using Gemini (Flash 2.5) as a pair programmer to facilitate a robust, test-driven, and time-efficient workflow.

Contributions by AI-Assisted Development:
Security & RBAC Implementation: Guided the creation of the JWT logic, Admin middleware, and conditional rendering based on user roles.

Complex Feature Implementation: Assisted in updating controllers and forms for advanced features like the Restock (Quantity input), Edit (PUT), and the Unit (kg/pc) localization.

Infrastructure: Generated the complete docker-compose.yml and Dockerfile setup for simplified deployment.

Aesthetics: Provided specific, targeted Tailwind CSS classes and structures to enhance the UI presentation (e.g., themed backgrounds, translucent cards, and modern animations) under tight time constraints.

