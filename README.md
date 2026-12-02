# 🌾 KisanSetu — Smart Farmer Platform

<div align="center">

  <img src="https://img.shields.io/badge/🌱_Smart_Agriculture-Farmer_Empowerment-315C3B?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/React-Frontend-6F9564?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-315C3B?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-Database-C99A55?style=for-the-badge&logo=mysql&logoColor=white"/>

  <p><b>Empowering Farmers Through Technology 🌱</b></p>

  <p><i>Connecting farmers with smarter procurement services and building a more accessible agricultural ecosystem.</i></p>

  <a href="https://kisan-setu-blush.vercel.app/">
    <img src="https://img.shields.io/badge/🌾_LIVE_DEMO-Explore_KisanSetu-315C3B?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"/>
  </a>

  <br/><br/>

  <img src="https://capsule-render.vercel.app/api?type=rect&color=0:315C3B,50:6F9564,100:B8CC9B&height=4" width="90%"/>

</div>

## 🌱 About KisanSetu

**KisanSetu** is a full-stack web-based agricultural platform designed to simplify access to procurement services and improve the digital experience for farmers.

In traditional agricultural systems, farmers may face challenges in finding procurement centres, understanding available procurement schedules, managing bookings, and accessing organised agricultural services.

KisanSetu aims to address these challenges by providing a centralised digital platform where farmers can register, authenticate themselves, explore procurement centres, view available slots, and manage their bookings.

Developed using **React.js, Node.js, Express.js, and MySQL**, the platform follows a full-stack architecture that connects an interactive frontend with backend REST APIs and a relational database.

The project focuses on making agricultural services more organised, accessible, and convenient through technology.

> 🌾 **Our Vision:** Bridging the gap between farmers and technology through a smarter, more connected agricultural ecosystem.

## 🚜 Key Features

| Feature | Description |
|---|---|
| 🌱 Farmer Registration | Allows farmers to create an account on the platform |
| 🔐 Secure Authentication | Login functionality with JWT-based authentication |
| 👨‍🌾 Farmer Profile | Retrieves authenticated farmer information |
| 🏢 Procurement Centres | Displays available procurement centre information |
| 📅 Slot Management | Retrieves available procurement slots |
| 📝 Slot Booking | Allows farmers to book procurement slots |
| ❌ Booking Cancellation | Supports cancellation of existing bookings |
| 🗄️ Database Integration | Stores and manages application information using MySQL |
| 📱 User-Friendly Interface | Simple and accessible farmer-oriented interface |

## 🛠️ Technology Stack

<div align="center">

  <img src="https://img.shields.io/badge/React-6F9564?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-B8CC9B?style=for-the-badge&logo=vite&logoColor=315C3B"/>
  <img src="https://img.shields.io/badge/JavaScript-C99A55?style=for-the-badge&logo=javascript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-315C3B?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-6F9564?style=for-the-badge&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-C99A55?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
  <img src="https://img.shields.io/badge/GitHub-315C3B?style=for-the-badge&logo=github&logoColor=white"/>

</div>

### Frontend
- **React.js:** Component-based user interface development.
- **Vite:** Fast development environment and build tool.
- **JavaScript:** Frontend application logic.
- **CSS:** Styling and responsive layouts.

### Backend
- **Node.js:** Server-side JavaScript runtime.
- **Express.js:** REST API development and request handling.
- **JWT:** Token-based authentication.
- **bcrypt:** Secure password hashing.
- **CORS:** Cross-origin resource sharing.
- **dotenv:** Environment variable management.

### Database
- **MySQL:** Relational database management.
- Database connection pooling.
- Structured storage for farmers, procurement centres, slots, bookings, and related records.

### Development & Deployment
- **Git & GitHub:** Version control and source code management.
- **VS Code:** Development environment.
- **Vercel:** Frontend hosting.
- **Railway:** Backend and database infrastructure setup.

## 🏗️ System Architecture

KisanSetu follows a three-layer full-stack architecture.

<div align="center">

  <img src="https://img.shields.io/badge/01-PRESENTATION_LAYER-315C3B?style=for-the-badge"/>
  
  <h3>🌿 React.js + Vite</h3>
  <p>Farmer Interface · Registration · Login · Dashboard</p>

  <br/>

  ⬇️ HTTP Requests / REST APIs ⬇️

  <br/>

  <img src="https://img.shields.io/badge/02-APPLICATION_LAYER-6F9564?style=for-the-badge"/>

  <h3>⚙️ Node.js + Express.js</h3>
  <p>Authentication · API Routes · Business Logic</p>

  <br/>

  ⬇️ Database Queries ⬇️

  <br/>

  <img src="https://img.shields.io/badge/03-DATA_LAYER-C99A55?style=for-the-badge"/>

  <h3>🗄️ MySQL Database</h3>
  <p>Farmers · Centres · Slots · Bookings · Payment Records</p>

</div>

### How It Works

1. Farmers interact with the application through the React frontend.
2. The frontend communicates with the backend using HTTP requests.
3. Express.js handles incoming API requests and application logic.
4. JWT middleware verifies authentication for protected operations.
5. The backend communicates with MySQL to retrieve or update records.
6. The backend sends responses to the frontend.
7. The frontend displays the information to the farmer.

## ⚙️ Core Modules

### 1. 👨‍🌾 Farmer Authentication

The authentication module manages farmer accounts and secure access.

- Farmer registration.
- Password hashing using bcrypt.
- Login credential verification.
- JWT token generation.
- Protected API routes.
- Authenticated farmer profile retrieval.

### 2. 🏢 Procurement Centre Management

Provides access to procurement centre information.

- Retrieves procurement centre records.
- Displays centre details.
- Helps farmers explore available procurement locations.

### 3. 📅 Procurement Slot Management

Handles procurement slot information.

- Retrieves available slots.
- Connects slots with procurement centres.
- Provides information required for booking.

### 4. 📝 Booking Management

Allows farmers to manage their procurement bookings.

- Create new bookings.
- Store booking information in MySQL.
- Retrieve existing bookings.
- Cancel bookings.

### 5. 🗄️ Database Management

MySQL is used to organise and maintain application data.

| Database Entity | Purpose |
|---|---|
| Farmers | Stores farmer account information |
| Staff | Stores staff-related information |
| Procurement Centres | Stores procurement centre details |
| Procurement Slots | Stores slot and scheduling information |
| Bookings | Maintains farmer booking records |
| Payment Records | Supports future payment-related functionality |

## 🔄 Application Workflow

<div align="center">

  <img src="https://img.shields.io/badge/01-Farmer_Registration-315C3B?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/02-Login-6F9564?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/03-Authentication-B8CC9B?style=flat-square"/>

  <br/><br/>

  <img src="https://img.shields.io/badge/04-View_Centres-315C3B?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/05-Select_Slot-6F9564?style=flat-square"/>
  →
  <img src="https://img.shields.io/badge/06-Book_Slot-C99A55?style=flat-square"/>

  <br/><br/>

  <img src="https://img.shields.io/badge/07-Manage_Bookings-315C3B?style=flat-square"/>

</div>

## 🗄️ Database Design

KisanSetu uses MySQL as its relational database management system.

The database organises information into related entities to support the platform's operations.

**Main database entities:**

- Farmers
- Staff
- Procurement Centres
- Procurement Slots
- Bookings
- Payment-related records

The relational database structure helps maintain consistency between farmer accounts, procurement centres, slots, and booking records.

## 💻 Installation & Setup

Follow these steps to run KisanSetu on your local machine.

### Prerequisites

- Node.js and npm.
- MySQL Server 8.0 or compatible.
- Git.
- VS Code or another code editor.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Asthabisht299/KisanSetu.git

cd KisanSetu
```

### Step 2: Install Frontend Dependencies

Navigate to the frontend directory containing `package.json`.

```bash
cd frontend

npm install
```

### Step 3: Configure the Frontend

Create or update the frontend environment configuration if required.

Example:

```env
VITE_API_URL=http://localhost:5000
```

Use the actual environment variable name expected by your frontend API configuration.

### Step 4: Install Backend Dependencies

Open another terminal and navigate to the backend directory.

```bash
cd backend

npm install
```

### Step 5: Configure Environment Variables

Create a `.env` file inside the backend directory.

Example:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=kisansetu
DB_PORT=3306

JWT_SECRET=your_secure_secret_key
```

**Important:** These are example environment variable names. Match them with your actual backend configuration. Never upload database passwords or JWT secrets to GitHub.

### Step 6: Create the MySQL Database

Open MySQL Workbench or your MySQL terminal.

```sql
CREATE DATABASE kisansetu;
```

Import or execute the project's SQL schema to create the required tables.

### Step 7: Start the Backend

From the backend directory, run the command configured in your `package.json`.

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

### Step 8: Start the Frontend

From the frontend directory:

```bash
npm run dev
```

### Step 9: Verify the Application

Open the local frontend URL displayed by Vite in your browser.

Verify the backend health endpoint:

```text
http://localhost:5000/api/health
```

If the frontend, backend, and database are configured correctly, KisanSetu should be ready to use locally.

## 🌐 Live Application

<div align="center">

  <img src="https://img.shields.io/badge/SMART_AGRICULTURE-ONLINE_PLATFORM-315C3B?style=for-the-badge&logo=vercel&logoColor=white"/>

  <p><b>Explore the KisanSetu Farmer Platform</b></p>

  <a href="https://kisan-setu-blush.vercel.app/">
    <img src="https://img.shields.io/badge/🌾_OPEN_KISANSETU-Visit_Live_Project-6F9564?style=for-the-badge&logo=vercel&logoColor=white"/>
  </a>

  <br/><br/>

  <p><i>Bringing farmers and technology closer, one connection at a time. 🌱</i></p>

</div>

**GitHub Repository:**  
https://github.com/Asthabisht299/KisanSetu

*Note: The frontend demo is hosted separately from the backend and database. Features requiring backend connectivity depend on the deployed services being available.*

## 🔐 Security Considerations

Security is an important part of the KisanSetu backend.

- Passwords are hashed using bcrypt.
- JWT is used for token-based authentication.
- Protected routes require valid authentication.
- Environment variables are used for sensitive configuration.
- CORS is configured for frontend-backend communication.
- Database queries are handled through the backend.

## ⚠️ Current Development Status

KisanSetu is a working prototype that is still evolving.

### Implemented Functionality
- Farmer registration and login.
- JWT-based authentication.
- Password hashing.
- Farmer profile retrieval.
- Procurement centre APIs.
- Procurement slot APIs.
- Booking-related backend functionality.
- MySQL database connectivity.
- React frontend and Express backend integration.

### Further Development
- Complete end-to-end production deployment verification.
- Aadhaar-based identity verification through authorised services.
- Secure payment gateway integration.
- Complete staff-side management dashboard.
- Additional automated testing.
- Improved validation and error handling.

**Disclaimer:** KisanSetu is an educational project and is not an officially certified government agricultural platform. Aadhaar verification and payment processing should not be considered operational until their integrations are completed and verified.

## 🚀 Future Enhancements

KisanSetu can be expanded with additional features to improve its usefulness for farmers.

- 🌾 **Aadhaar Integration:** Explore secure identity verification using authorised services.
- 💳 **Online Payments:** Integrate a secure payment gateway.
- 🏢 **Staff Dashboard:** Allow staff to manage procurement centres, slots, and bookings.
- 📲 **Notifications:** Introduce booking confirmations and status updates.
- 🌐 **Multilingual Support:** Support regional languages for better accessibility.
- ☀️ **Weather Integration:** Display useful weather information.
- 📊 **Analytics Dashboard:** Generate procurement and booking reports.
- 📱 **Mobile Optimisation:** Improve accessibility across mobile devices.
- 🌱 **Expanded Agricultural Services:** Explore additional digital services for farmers.

## 📂 Project Structure

The project follows a frontend-backend architecture.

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

*Note: This is a representative structure. Update it to reflect the exact files and directories in your repository.*

## 🎯 Project Objectives

1. Develop a digital platform to simplify access to agricultural procurement services.
2. Provide farmers with an organised booking mechanism.
3. Implement secure authentication and profile management.
4. Connect frontend and backend using REST APIs.
5. Manage application data through a relational MySQL database.
6. Apply full-stack development concepts to a real-world agricultural problem.
7. Explore how digital technology can support agricultural accessibility and efficiency.

## 🎓 Academic Project Information

| Detail | Information |
|---|---|
| Project Name | KisanSetu |
| Domain | Smart Agriculture |
| Project Type | Full-Stack Web Application |
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcrypt |
| Deployment | Vercel, Railway infrastructure |
| Status | Working Prototype / In Development |

## 🤝 Contributing

Suggestions and contributions are welcome!

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Test the implementation.
5. Submit a pull request.

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "Add: your feature description"

git push origin feature/your-feature-name
```

## 🌿 Acknowledgements

KisanSetu is inspired by the importance of agriculture and the opportunities technology provides to make essential services more accessible.

Special thanks to the open-source developer community and the technologies that make this project possible.

---

## 🌾 Growing a Smarter Agricultural Future

KisanSetu represents an effort to connect traditional agricultural needs with modern digital solutions.

Through full-stack development, database integration, and secure authentication, the project explores how technology can simplify procurement services and support farmers.

<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=rect&color=0:315C3B,50:6F9564,100:B8CC9B&height=4" width="90%"/>

  <br/><br/>

  <h3>🌱 KisanSetu</h3>

  <p><b>Empowering Farmers. Connecting Communities. Growing Together.</b></p>

  <i>From the soil to the digital world, building a better tomorrow. 🌾</i>

  <br/><br/>

  <a href="https://kisan-setu-blush.vercel.app/">
    <img src="https://img.shields.io/badge/🌾_EXPLORE_KISANSETU-315C3B?style=for-the-badge&logo=vercel&logoColor=white"/>
  </a>

  <br/><br/>

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:315C3B,50:6F9564,100:B8CC9B&height=120&section=footer" width="100%" alt="Forest green and sage green footer"/>

</div>
