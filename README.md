<div align="center">

# 🛡️ CoraAI

### AI-Powered Digital Public Safety Intelligence Platform

**Detect • Predict • Prevent**

Empowering **Citizens**, **Financial Institutions**, and **Law Enforcement** with AI-driven intelligence to combat digital fraud, counterfeit currency, and organized scam networks.

![Status](https://img.shields.io/badge/Status-In%20Development-blue)
![Hackathon](https://img.shields.io/badge/Hackathon-Project-orange)
![Python](https://img.shields.io/badge/Python-3.11-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![License](https://img.shields.io/badge/License-MIT-yellow)

</div>

---

# 📖 About CoraAI

CoraAI is an **AI-powered Digital Public Safety Intelligence Platform** designed to proactively detect, analyze, and prevent digital fraud, counterfeit currency circulation, and organized scam operations.

Unlike traditional systems that begin investigations **after a victim reports fraud**, CoraAI shifts the approach from **reactive investigation** to **predictive threat neutralization** using Multi-Agent AI, Graph Intelligence, Computer Vision, and Machine Learning.

---

# 🚨 Problem Statement

Cyber fraud is rapidly increasing through:

- 📱 Digital Arrest Scams
- 🌐 Phishing Websites
- 💳 Fake Payment Requests
- 📞 Scam Phone Calls
- 💵 Counterfeit Currency
- 🕸️ Organized Fraud Networks

Current systems investigate **after the fraud has occurred**, resulting in financial losses and delayed investigations.

---

# 💡 Our Solution

CoraAI provides an integrated AI platform that:

- Detects scam messages and phishing attempts
- Identifies counterfeit currency
- Maps organized fraud networks
- Generates explainable fraud risk scores
- Visualizes crime hotspots
- Assists citizens, banks, and law enforcement with real-time intelligence

---

# 🎯 Key Features

### 👤 Citizen Fraud Shield

- Scam SMS Detection
- URL Verification
- QR Code Verification
- Phone Number Risk Check
- UPI Verification
- Fraud Reporting

---

### 💵 Counterfeit Currency Detection

- Currency Image Analysis
- Fake Note Identification
- Security Feature Verification

---

### 🕸️ Fraud Network Intelligence

- Fraud Relationship Graph
- Scam Network Discovery
- Neo4j Graph Analysis

---

### 🗺️ Geospatial Crime Intelligence

- Fraud Heatmaps
- Crime Hotspots
- Regional Threat Analysis

---

### 📊 Risk Intelligence Engine

- Dynamic Risk Score
- Threat Classification
- AI-generated Recommendations

---

# 🤖 AI Architecture

CoraAI follows a **Multi-Agent AI Architecture**.

```
                    Coordinator Agent
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
 Communication      Counterfeit        Fraud Graph
     Agent             Agent              Agent
        │                  │                  │
        └──────────────────┼──────────────────┘
                           ▼
                  Geo Intelligence Agent
                           │
                           ▼
                 Threat Intelligence Agent
                           │
                           ▼
                    Risk Fusion Engine
                           │
                           ▼
                Dashboard & Real-time Alerts
```

---

# 🏗️ Tech Stack

## Frontend

- React
- Tailwind CSS
- Leaflet
- Chart.js

## Backend

- FastAPI
- Python

## Databases

- PostgreSQL
- Neo4j

## AI & Machine Learning

- PyTorch
- Hugging Face
- OpenCV
- Scikit-learn
- XGBoost

## Deployment

- Docker
- GitHub Actions

---

# 📂 Project Structure

```
CoraAI/
│
├── frontend/
├── backend/
├── agents/
├── datasets/
├── database/
├── diagrams/
├── docs/
├── presentation/
├── tests/
└── README.md
```

---

# 👥 Team

| Role                     | Responsibility                                  |
| ------------------------ | ----------------------------------------------- |
| AI Architect & Team Lead | System Architecture, AI Integration, Deployment |
| Backend Engineer         | APIs, Database, Authentication                  |
| Frontend Engineer        | Dashboard, UI/UX                                |
| AI Engineer              | AI Models & Training                            |

---

# 🚀 Development Roadmap

- ✅ Project Planning
- ✅ Repository Setup
- 🔄 Research & Documentation
- ⏳ System Architecture
- ⏳ AI Agent Development
- ⏳ Backend APIs
- ⏳ Frontend Dashboard
- ⏳ Testing & Integration
- ⏳ Deployment
- ⏳ Final Presentation

---

# Local Development

The development environment runs the React frontend and FastAPI backend in Docker with live reload enabled.

```bash
docker compose -f docker-compose.alloy.yaml up -d
```

Once both services are healthy:

- Frontend: http://localhost:5173
- API health: http://localhost:8000/api/v1/health
- Interactive API docs: http://localhost:5173/api/docs

Follow service output with:

```bash
docker compose -f docker-compose.alloy.yaml logs -f
```

---

# 📌 Project Status

🚧 Currently under active development as part of a hackathon project.

---

# 📜 License

This project is licensed under the MIT License.

---

<div align="center">

## ⭐ If you like this project, consider giving it a star!

Built with ❤️ by Team CoraAI

</div>
