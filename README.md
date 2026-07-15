# Explore Tamil Nadu - Smart AI Travel Companion ⭐⭐⭐⭐⭐

A premium, production-ready, full-stack tourism platform built for exploring Tamil Nadu. This system allows travelers to explore all 38 districts of Tamil Nadu, book location-specific hotels, reserve express bus coach seating, calculate travel expenses, compile custom day-by-day itineraries using the AI Travel Planner, and interact with a live AI Chatbot.

---

## 🚀 Key Features

* **Tamil Nadu Geographic Coverage**: Full support for all 38 districts with local histories, culture profiles, food suggestions, climates, and best times to visit.
* **Interactive SVG Map**: A geographic network map showing all districts. Clicking a district loads its details page.
* **AI Travel Planner**: Day-wise hourly itineraries, estimated budgets, local culinary choices, and packing tips based on user starting hubs, interests, and budgets.
* **Hotel Booking System**: Location-specific hotel matching, price estimations, guest parameters, mock payment confirmations, and ledger linking.
* **Bus Ticket Reservation**: Express sleeper seat selections, interactive deck layout grids, front-row premium options, and simulated printable boarding passes.
* **Expense Tracker**: Real-time spending calculators, category distribution graphs, budget alerts, and complete logs.
* **AI Chatbot**: Slide-out assistant with voice query recognition capabilities (Web Speech API).
* **Multi-Language Support**: Complete translations in English & Tamil.
* **SOS Emergency Button**: Instant access to tourism boards, ambulance, and police dispatch contacts.
* **Admin Control Center**: Dashboard metrics tracking processed revenue, system health, active user logs, and schema tools.
* **Premium Glassmorphism Design**: Fluid dark/light theme options, customized scrollbars, and vibrant gradients.

---

## 🛠️ Technology Stack

* **Frontend**: React.js, TypeScript, Tailwind CSS v4, Lucide Icons, HTML5 Web Speech API
* **Backend**: Spring Boot (Java 17/21), Spring Security, JWT (JSON Web Tokens), JPA (Java Persistence API) / Hibernate
* **Database**: MySQL (5.7 / 8.0)

---

## 📂 Project Structure

```text
me/
├── frontend/                  # React Application
│   ├── src/
│   │   ├── components/        # Reusable UI Elements (TamilNaduMap, BusSeating, etc.)
│   │   ├── App.tsx            # Main layout and routing
│   │   ├── index.css          # Tailwind CSS v4 and Glassmorphic Theme configuration
│   │   └── main.tsx           # Entrypoint script
│   └── vite.config.ts         # Vite bundler options
│
└── backend/                   # Spring Boot REST API Application
    ├── src/main/java/com/exploretn/backend/
    │   ├── config/            # Web security, CORS filters, JWT utilities, DataSeeder
    │   ├── controllers/       # REST controllers (Auth, District, Hotels, Bus, AI, Expenses)
    │   ├── models/            # JPA data entities (User, District, Hotel, Booking, Expense)
    │   ├── repositories/      # Database JPA repositories
    │   ├── dto/               # Data Transfer Objects for Auth
    │   └── BackendApplication.java
    └── src/main/resources/
        └── application.properties # Database connection settings
```

---

## ⚙️ How to Get Started

### 1. Database Configuration
1. Open your MySQL client (Command line or Workbench).
2. The database settings are configured in `backend/src/main/resources/application.properties`:
   * Database URL: `jdbc:mysql://localhost:3306/explore_tn` (Auto-creates the database if it doesn't exist)
   * Username: `root`
   * Password: `[Blank]`
3. Ensure MySQL is running on port `3306`. If your password is not empty, modify the properties file accordingly.

### 2. Launch the Backend API
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Run the Spring Boot application using the Gradle wrapper:
   ```bash
   # On Windows (Command Prompt or PowerShell)
   .\gradlew.bat bootRun

   # On Linux/macOS
   ./gradlew bootRun
   ```
3. The server will launch on port `8081` and automatically seed default users, districts, attractions, and hotels into MySQL.

### 3. Launch the Frontend Dev Server
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Launch the Vite development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173/` in your browser.

---

## 🔐 Seeding Credentials

The database seeder automatically creates the following default accounts on startup:
* **Admin**:
  * Username: `admin`
  * Password: `admin123`
* **Regular User**:
  * Username: `karthik`
  * Password: `user123`
