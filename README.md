# 🌾 KisanSetu — Smart Farmer Platform

<div align="center">

  <img src="https://img.shields.io/badge/Smart_Agriculture-Farmer_Empowerment-B19CD9?style=for-the-badge&logo=leaflet&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-Frontend-E8A0BF?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-C8B6E2?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-Database-B19CD9?style=for-the-badge&logo=mysql&logoColor=white"/>

  <p><i>୨୧ Connecting farmers with smarter agricultural services, simpler procurement, and a better digital future. ♡</i></p>

  <a href="https://kisan-setu-blush.vercel.app/">
    <img src="https://img.shields.io/badge/♡_LIVE_DEMO-Explore_KisanSetu-B19CD9?style=for-the-badge&logo=vercel&logoColor=white" alt="Live KisanSetu Demo"/>
  </a>

  <br/><br/>

  <img src="https://capsule-render.vercel.app/api?type=rect&color=0:C8B6E2,50:E8A0BF,100:B19CD9&height=3" width="85%"/>

</div>

## 🌸 About the Project

**KisanSetu — Smart Farmer Platform** is a web-based agricultural management platform designed to simplify the interaction between farmers and agricultural procurement services.

Farmers often face difficulties accessing organised procurement information, finding nearby procurement centres, managing booking schedules, and keeping track of their agricultural service activities. KisanSetu aims to bring these essential services together through a simple and accessible digital platform.

Built using React, Node.js, Express.js, and MySQL, the application provides a farmer-oriented interface with authentication, profile management, procurement centre information, slot management, and booking functionality.

The project follows a full-stack architecture, connecting a responsive frontend with backend APIs and a relational database to manage farmer information and procurement activities.

**Project Tagline:** Your Digital Bridge to Smarter Farming. 🌱

## ✨ Key Features

| Feature | Description |
|---|---|
| 🌾 Farmer Registration | Allows farmers to create an account on the platform |
| 🔐 Secure Login | Authentication using JWT and password hashing |
| 👤 Farmer Profile | Access authenticated farmer profile information |
| 🏢 Procurement Centres | View available agricultural procurement centres |
| 📅 Procurement Slots | Retrieve available procurement slots |
| 📝 Slot Booking | Book available procurement slots |
| ❌ Booking Cancellation | Manage and cancel existing bookings |
| 🗄️ Database Management | Store farmer, centre, booking, and slot information |
| 📱 User-Friendly Interface | Simple interface designed around farmer requirements |

## 🛠️ Technology Stack

<div align="center">

  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white"/>

</div>

### Frontend
- React.js – Component-based user interface.
- Vite – Development environment and build tool.
- JavaScript – Application logic.
- CSS – Styling and responsive layouts.

### Backend
- Node.js – Server-side JavaScript runtime.
- Express.js – REST API development.
- JWT – Authentication and authorization.
- bcrypt – Password hashing.
- CORS – Cross-origin resource sharing.
- dotenv – Environment variable management.

### Database
- MySQL – Relational database management.
- Database connection pooling for handling queries.
- Structured tables for farmers, staff, procurement centres, procurement slots, bookings, and payment records.

### Development & Deployment
- Git and GitHub – Version control.
- Vercel – Frontend hosting.
- Railway – MySQL database hosting and infrastructure setup.

## 🏗️ System Architecture

KisanSetu follows a three-layer full-stack architecture.

<div align="center">

  <img src="https://img.shields.io/badge/01-Presentation_Layer-C8B6E2?style=for-the-badge"/>
  <br/>
  **React.js + Vite**
  <br/>
  <i>Farmer Interface · Login · Registration · Dashboard</i>

  <br/><br/>
  ⬇️ API Requests (HTTP/JSON)
  <br/><br/>

  <img src="https://img.shields.io/badge/02-Application_Layer-E8A0BF?style=for-the-badge"/>
  <br/>
  **Node.js + Express.js**
  <br/>
  <i>Authentication · Business Logic · REST APIs</i>

  <br/><br/>
  ⬇️ Database Queries
  <br/><br/>

  <img src="https://img.shields.io/badge/03-Data_Layer-B19CD9?style=for-the-badge"/>
  <br/>
  **MySQL Database**
  <br/>
  <i>Farmers · Centres · Slots · Bookings · Payments</i>

</div>

### How the System Works

1. The farmer interacts with the React frontend.
2. The frontend sends requests to the Express backend.
3. The backend validates incoming requests and processes application logic.
4. JWT authentication protects authorized operations.
5. The backend communicates with MySQL to retrieve or update information.
6. The response is returned to the frontend and displayed to the farmer.

## ⚙️ Core Modules

### 1. Farmer Authentication Module

Provides account registration and login functionality.

- Farmer registration.
- Secure password hashing using bcrypt.
- Login credential verification.
- JWT token generation.
- Token-based authentication for protected routes.
- Authenticated profile retrieval.

### 2. Farmer Profile Module

Allows authenticated farmers to access their registered profile information.

- Retrieves farmer information from the database.
- Uses JWT verification for protected profile requests.
- Restricts access to authenticated users.

### 3. Procurement Centre Module

Provides information about agricultural procurement centres.

- Retrieves procurement centre records.
- Displays centre information through the frontend.
- Helps farmers explore available procurement locations.

### 4. Procurement Slot Module

Manages procurement slot information.

- Retrieves available procurement slots.
- Connects slot information with procurement centres.
- Supports the booking workflow.

### 5. Booking Management Module

Provides booking-related functionality for farmers.

- Create procurement bookings.
- Store booking information in MySQL.
- Retrieve booking records.
- Cancel existing bookings.

### 6. Database Management Module

The MySQL database maintains structured information required by the application.

| Database Table | Purpose |
|---|---|
| farmers | Stores farmer account information |
| staff | Stores staff-related information |
| procurement_centres | Stores procurement centre details |
| procurement_slots | Stores available procurement slots |
| bookings | Stores farmer booking information |
| payment-related tables | Database foundation for future payment functionality |

## 🔄 Application Workflow

<div align="center">

  <img src="https://img.shields.io/badge/01-Farmer_Registration-C8B6E2?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/02-Login-E8A0BF?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/03-Authentication-B19CD9?style=flat-square"/>

  <br/><br/>

  <img src="https://img.shields.io/badge/04-View_Centres-C8B6E2?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/05-Select_Slot-E8A0BF?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/06-Create_Booking-B19CD9?style=flat-square"/>

  <br/><br/>

  <img src="https://img.shields.io/badge/07-Manage_Bookings-C8B6E2?style=flat-square"/>

</div>

## 🗄️ Database Design

KisanSetu uses MySQL to organise and maintain application data.

The database is designed around the following entities:

- **Farmers:** Stores user registration and account details.
- **Staff:** Maintains staff-related records.
- **Procurement Centres:** Contains centre information.
- **Procurement Slots:** Stores slot availability and scheduling information.
- **Bookings:** Maintains booking records and their associated farmer and slot information.
- **Payment Records:** Provides the initial database foundation for future payment integration.

The relational structure helps maintain consistency between farmers, procurement centres, slots, and bookings.

## 💻 Installation and Setup

Follow these steps to run KisanSetu locally.

### Prerequisites

- Node.js (LTS version recommended).
- npm package manager.
- MySQL Server 8.0 or compatible.
- Git.
- VS Code or another code editor.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Asthabisht299/KisanSetu.git

cd KisanSetu
```

### Step 2: Open the Project

Open the cloned repository in VS Code.

```bash
code .
```

### Step 3: Install Frontend Dependencies

Navigate to the frontend directory containing `package.json`.

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

### Step 4: Configure the Backend

Open a new terminal and navigate to the backend directory containing its `package.json`.

```bash
cd backend
npm install
```

### Step 5: Configure Environment Variables

Create a `.env` file in the backend directory.

Example configuration:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=kisansetu
DB_PORT=3306

JWT_SECRET=your_secure_secret_key
```

**Important:** These are example variable names. Match them with the actual names referenced in your backend configuration. Never upload your real `.env` file or database credentials to GitHub.

### Step 6: Configure the MySQL Database

Open MySQL Workbench or your MySQL terminal.

Create the database:

```sql
CREATE DATABASE kisansetu;
```

Import or execute the project's database schema to create the required tables.

Make sure the backend database configuration matches your local MySQL credentials.

### Step 7: Start the Backend Server

From the backend directory, execute the development command defined in your backend `package.json`.

For example, if a `dev` script is configured:

```bash
npm run dev
```

Alternatively, if the project uses a start script:

```bash
npm start
```

### Step 8: Verify the Backend

Open the following endpoint in your browser:

```text
http://localhost:5000/api/health
```

A successful response indicates that the backend health endpoint is responding.

### Step 9: Open KisanSetu

Once both frontend and backend servers are running, open the local Vite URL displayed in your terminal.

The application should now be accessible locally.

## 🌐 Live Demo

<div align="center">

  <img src="https://img.shields.io/badge/INTERACTIVE_APPLICATION-Live_Demo-B19CD9?style=for-the-badge&logo=vercel&logoColor=white"/>

  <p><b>Explore the KisanSetu Farmer Platform!</b></p>

  <a href="https://kisan-setu-blush.vercel.app/">
    <img src="https://img.shields.io/badge/♡_OPEN_KISANSETU-Visit_Live_Project-E8A0BF?style=for-the-badge&logo=vercel&logoColor=white" alt="Open KisanSetu"/>
  </a>

  <p><i>୨୧ Experience the farmer-oriented interface and explore the platform. 🌱</i></p>

</div>

**GitHub Repository:**  
https://github.com/Asthabisht299/KisanSetu

*Note: The frontend live demo and backend/database availability are separate. Features requiring a running backend and database depend on the corresponding deployment configuration.*

## 🔐 Security Considerations

Security is an important part of KisanSetu's backend implementation.

- Passwords are hashed using bcrypt rather than stored as plain text.
- JWT tokens are used for authentication.
- Protected endpoints require valid authentication.
- Environment variables are used to manage sensitive configuration.
- CORS is configured for frontend-backend communication.
- Database operations are handled through the backend.

## ⚠️ Current Development Status & Limitations

KisanSetu is an evolving full-stack project and is currently developed as a working prototype.

Some features are implemented, while other features are still under development.

**Current implementation:**
- Farmer registration and login.
- JWT-based authentication.
- Farmer profile retrieval.
- Procurement centre and slot APIs.
- Booking management foundation.
- MySQL database integration.
- Frontend and backend application structure.

**Areas still requiring further development:**
- Complete end-to-end deployment and production verification.
- Aadhaar connectivity and identity verification.
- Payment gateway integration.
- Complete staff-side dashboard and management functionality.
- Additional validation, error handling, and security testing.
- Comprehensive automated testing.

**Disclaimer:** KisanSetu is an educational and developmental project. It is not an officially certified government agricultural platform, and Aadhaar verification or payment processing should not be considered operational until the corresponding integrations are implemented and verified.

## 🚀 Future Enhancements

The project can be expanded with the following features:

- **Aadhaar Integration:** Explore secure identity verification through authorised integration services.
- **Online Payments:** Implement a secure payment gateway when required.
- **Staff Dashboard:** Provide staff with tools to manage procurement centres, slots, and bookings.
- **Booking Notifications:** Send booking confirmations and status updates.
- **Multilingual Support:** Introduce regional language options for better accessibility.
- **Weather Integration:** Provide useful weather information for farmers.
- **Advanced Analytics:** Generate reports and insights from procurement activities.
- **Improved Accessibility:** Optimise the platform for different devices and users with varying technical abilities.

## 📂 Project Structure

The project is organised into frontend, backend, database, and supporting resources.

```text
KisanSetu/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Home
│   │   │   ├── Booking
│   │   │   ├── Centres
│   │   │   ├── Register
│   │   │   └── Login
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── README.md
└── .gitignore
```

*Note: This is a logical representation of the project structure. Adjust directory and file names to match the actual repository.*

## 🌷 Project Objectives

The main objectives of KisanSetu are:

1. To develop a digital platform that simplifies access to agricultural procurement services.
2. To provide farmers with an organised booking mechanism.
3. To implement secure user authentication and profile management.
4. To connect frontend and backend services using REST APIs.
5. To manage application data using a relational MySQL database.
6. To explore how full-stack web technologies can address practical agricultural problems.

## 🎓 Academic Project Information

| Detail | Information |
|---|---|
| Project Name | KisanSetu |
| Domain | Full-Stack Web Development |
| Application Type | Web-Based Agricultural Platform |
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcrypt |
| Development Tools | VS Code, Git, GitHub |
| Project Status | Working Prototype / In Development |

## 🤝 Contributing

Contributions and suggestions are welcome!

If you would like to improve KisanSetu:

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test the changes locally.
5. Submit a pull request.

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "Add: your feature description"

git push origin feature/your-feature-name
```

## 💗 Acknowledgements

This project represents an effort to explore how technology can make essential agricultural services more accessible and organised.

Special thanks to the learning resources, developer communities, and open-source technologies that support the development of this project.

---

## 🎀 Project Note

KisanSetu is developed as a B.Tech Computer Science and Engineering project with the goal of applying full-stack development concepts to a practical agricultural use case.

It represents an exploration of frontend development, backend API integration, database management, authentication, and real-world problem-solving.

<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=rect&color=0:C8B6E2,50:E8A0BF,100:B19CD9&height=3" width="85%"/>

  <br/>

  <i>୨୧ Building bridges between farmers and technology, one step at a time. ♡</i>

  <br/><br/>

  <img src="https://img.shields.io/badge/♡_KISANSETU-Smart_Farming_Better_Future-B19CD9?style=for-the-badge&logo=leaflet&logoColor=white"/>

  <br/><br/>

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:C8B6E2,50:E8A0BF,100:B19CD9&height=120&section=footer" width="100%" alt="Pastel pink and lavender footer"/>

</div>
