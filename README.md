#  ServerGuard
### Linux Server Monitoring & Management System

**Monitor. Analyze. Protect.**

ServerGuard is a lightweight Linux server monitoring system designed to collect system performance metrics, track server health, and display monitoring data through a web-based dashboard.

---

## Project Overview

ServerGuard helps administrators monitor important server resources and track system performance through a Python-based monitoring agent, a SQLite database, and a web dashboard.

The system collects resource usage information, stores historical reports, and provides an interface to view current server statistics and previous monitoring records.

##  Key Features

- **CPU Monitoring:** Track processor utilization.
- **Memory Monitoring:** Monitor RAM usage.
- **Disk Monitoring:** Track disk space utilization.
- **Network Monitoring:** Track sent and received network data.
- **Process Monitoring:** Identify the top 5 CPU-consuming and RAM-consuming processes.
- **Network Interface Status:** Display network interface availability.
- **Threshold Alerts:** Display warnings when CPU, RAM, or disk usage exceeds configured thresholds.
- **Historical Reports:** Store and retrieve monitoring reports using SQLite.
- **Web Dashboard:** View server statistics through a web interface.
- **Monitoring Page:** Visualize resource utilization and network statistics.
- **Reports Page:** Browse historical system reports.

##  System Architecture

ServerGuard consists of four main components:

1. **Python Monitoring Agent:** Collects system metrics using `psutil`.
2. **SQLite Database:** Stores collected monitoring reports.
3. **Node.js & Express API:** Provides endpoints to retrieve monitoring data.
4. **React Dashboard:** Displays system statistics and historical reports.

### Data Flow

```text
Linux Server
     |
     v
Python Monitoring Agent
     |
     v
SQLite Database
     |
     v
Node.js / Express API
     |
     v
React Web Dashboard
     |
     +---- Dashboard
     +---- Monitoring
     +---- Reports
```

##  Technologies Used

| Technology | Purpose |
|---|---|
| Linux / Ubuntu | Operating environment |
| Python | Monitoring agent |
| psutil | System resource monitoring |
| Node.js | Backend runtime |
| Express.js | REST API |
| SQLite | Data storage |
| React.js | Frontend interface |
| JavaScript | Application logic |
| Vite | Frontend development server |
| Git & GitHub | Version control |

##  Project Structure

```text
ServerGuard/
│
├── agent.py
├── database.py
├── server.js
├── serverguard.db
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   └── App.css
    ├── package.json
    └── ...
```

*Note: The database file is generated locally at runtime and should not be committed to GitHub.*

##  Installation & Setup

### Prerequisites

Make sure you have installed:

- Ubuntu or another Linux distribution.
- Python 3.
- Node.js and npm.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/MennaAtteya/ServerGuard.git
cd ServerGuard
```

### 2. Install Python Dependencies

```bash
pip install psutil
```

### 3. Install Backend Dependencies

From the project root:

```bash
npm install
```

### 4. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

##  Running ServerGuard

Run each component in a separate terminal.

### Terminal 1: Start the Backend API

```bash
node server.js
```

The API will run at:

`http://localhost:3000`

### Terminal 2: Start the Monitoring Agent

```bash
python3 agent.py
```

The agent continuously collects system metrics and saves monitoring reports.

### Terminal 3: Start the Frontend

```bash
cd frontend
npm run dev
```

Open the Vite development URL displayed in the terminal, usually:

`http://localhost:5173`

##  API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/reports` | Retrieve the latest 10 reports |
| GET | `/api/reports/all` | Retrieve all historical reports |

##  Dashboard Pages

### Dashboard
Displays the latest server statistics and a summary of the latest system report.

### Monitoring
Displays CPU, memory, disk, and network monitoring information.

### Reports
Displays historical monitoring records, including timestamps and resource usage.

##  Alert Thresholds

The monitoring agent currently checks the following thresholds:

| Resource | Threshold | Warning |
|---|---:|---|
| CPU | Above 80% | High CPU Usage |
| RAM | Above 90% | High RAM Usage |
| Disk | Above 90% | Low Disk Space |

Warnings are currently displayed in the monitoring agent's terminal.

##  Data & Security Notes

- Monitoring reports are stored in a local SQLite database.
- Runtime database files are excluded from Git tracking.
- The current API provides report retrieval endpoints.
- Authentication and access control are not currently documented as implemented features.

##  Future Improvements

- Centralized alert management.
- Web-based alert notifications.
- User authentication and role-based access control.
- Advanced performance charts and analytics.
- Remote server monitoring.
- Automated administrative tasks.

##  Project Status

**Core Features Implemented – Final Review**

ServerGuard has its core monitoring agent, database, API, and web dashboard implemented. Further testing, security review, and documentation improvements remain part of the finalization process.

##  Author

**Menna Atteya Farag**

Computer Science Student | Benha University

[GitHub](https://github.com/MennaAtteya)

---

*ServerGuard — Monitor your server. Understand its performance. Stay informed.*