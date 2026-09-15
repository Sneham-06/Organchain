# 🔥 OrganChain — Decentralized, AI-Powered Organ Allocation & Cold-Chain Tracking Platform

![OrganChain Banner](https://img.shields.io/badge/OrganChain-v1.0.0-0ea5e9?style=for-the-badge&logo=ethereum&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express.js](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)
![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

> **OrganChain** is a state-of-the-art, decentralized medical platform designed for hospital transplant coordinators. It combines **multi-factor AI matching algorithms**, **Ethereum smart contract ledgers**, **real-time IoT cold-chain telemetry**, and **strict HIPAA/GDPR data privacy** to ensure transparent, fair, and tamper-proof organ allocation.

---

## 🌟 Core Features & Highlights

### 🧬 1. Multi-Factor AI Organ Compatibility Engine
* **Blood Group Matching**: Strict ABO compatibility rules (O⁻ universal donor, AB⁺ universal recipient).
* **HLA Tissue Cross-Matching**: Compares 6 critical Human Leukocyte Antigen loci to minimize post-transplant rejection.
* **Medical Urgency & Time Scoring**: Integrates MELD/LAS scores and status indicators (e.g., Status 1A priority) with waitlist duration.
* **Logistics & Size Optimization**: Calculates organ-to-body size ratio limits and transport travel distance.

### 🔗 2. Immutable Blockchain Allocation Ledger
* **Smart Contracts (Ethereum Sepolia)**: Every allocation approval and milestone is permanently sealed on-chain.
* **Anti-Tampering & Auditability**: Cryptographic Keccak-256 hashes prevent queue skipping, black-market corruption, or unauthorized edits.
* **Verification Receipts**: Instant lookup of transaction hashes (`txHash`), block numbers, and timestamped receipts.

### 📦 3. Real-Time IoT Cold-Chain Transport Tracking
* **Environmental Telemetry**: Smart container sensors track internal temperature (safe 2°C–8°C range), humidity, and pressure.
* **Live GPS Tracking**: Continuous location updates, transport vehicle speed, and estimated arrival times (ETA).
* **Automated Cold-Chain Alerts**: Triggers real-time alerts if temperature strays from safe ischemia windows.

### 🔒 4. Patient Security & HIPAA/GDPR Privacy
* **Anonymized Patient Identifiers**: No raw patient names or SSNs are published to the public blockchain.
* **Supabase Row-Level Security (RLS)**: PostgreSQL databases are encrypted at rest with granular Role-Based Access Control (RBAC).

### 🤖 5. Built-in AI Assistant Chatbot
* **Interactive Medical & Platform Guide**: Answers donor/recipient compatibility rules, blockchain allocation mechanics, cold-chain telemetry parameters, and provides step-by-step portal navigation.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend UI** | Next.js 14, React 18, TailwindCSS, TypeScript, Lucide Icons, Recharts, Sonner Toasts |
| **Backend API** | Node.js, Express.js, TypeScript, CORS, Helmet, Rate Limiter |
| **Blockchain** | Solidity, Ethereum Sepolia Testnet, Ethers.js v6 |
| **Database & Auth** | Supabase (PostgreSQL), Row-Level Security (RLS), JWT Authentication |

---

## 📂 Repository Architecture

```text
organchain/
├── frontend/                  # Next.js 14 Web Application
│   ├── src/
│   │   ├── app/               # App Router pages (/login, /register, /hospital-dashboard, /ai-matching-dashboard)
│   │   ├── components/        # UI components (Chatbot, Tables, Charts, Navigation)
│   │   ├── lib/               # Utility functions, Supabase & Ethers clients
│   │   ├── services/          # Backend API services
│   │   └── styles/            # Dark/Light mode Tailwind styling
│   ├── public/                # Static images & branding assets
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/                   # Node.js + Express REST API Server
│   ├── src/
│   │   ├── controllers/       # Donor, Recipient, Match & Blockchain controllers
│   │   ├── middleware/        # JWT Authentication & RBAC middleware
│   │   ├── routes/            # API endpoints (/api/donors, /api/recipients, /api/chat)
│   │   └── index.ts           # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── blockchain/                # Smart Contract Definitions
│   ├── contracts/             # OrganAllocation.sol
│   └── scripts/               # Sepolia deployment scripts
│
├── database/                  # PostgreSQL Database Schemas
│   ├── schema.sql             # Full database DDL & RLS policies
│   └── update_profiles.sql    # Schema updates
│
├── .gitignore                 # Protected environment variables & build artifacts
└── README.md                  # Project documentation
```

---

## 🚀 Quick Start & Installation

### Prerequisites
* **Node.js** v18.0.0 or higher
* **npm** v9.0.0 or higher
* **MetaMask** browser extension (configured for Ethereum Sepolia Testnet)

---

### 1️⃣ Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from template
cat <<EOT > .env
PORT=5000
SUPABASE_URL=https://your-supabase-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
JWT_SECRET=your-super-secret-jwt-key
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
CONTRACT_ADDRESS=0xYourSepoliaSmartContractAddress
EOT

# Start backend server in development mode
npm run dev
```
*Backend runs on `http://localhost:5000`*

---

### 2️⃣ Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file
cat <<EOT > .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_API_URL=http://localhost:5000/api
EOT

# Run frontend development server
npm run dev
```
*Frontend runs on `http://localhost:3000`*

---

## 🩺 Portal Navigation Guide

| Feature | Path | Description |
| :--- | :--- | :--- |
| **Login / Sign In** | `/login` | Hospital staff login with transparent split-panel branding |
| **Donor Registration** | `/register/donor` | Register new organ donors (Blood Group, HLA, Organ Type) |
| **Recipient Registration** | `/register/recipient` | Register transplant recipients (Urgency Status, MELD/LAS) |
| **Hospital Dashboard** | `/hospital-dashboard` | Overview of verified donors, recipients, organ distribution charts, and ledger logs |
| **AI Matching** | `/ai-matching-dashboard` | Execute AI matching engine, view 0-100% compatibility breakdown, and commit allocation |
| **Blockchain Audit** | `/hospital-dashboard/blockchain` | View verified Sepolia smart contract transaction hashes and receipts |
| **Organ Tracking** | `/hospital-dashboard/tracking` | Monitor real-time cold-chain IoT temperature and GPS transit |
| **Settings** | `/hospital-dashboard/settings` | Password management, dark/light theme, and hospital preferences |

---

## ⚙️ Environment Variables Reference

### Backend (`backend/.env`)
```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_key_optional
GEMINI_API_KEY=your_gemini_key_optional
SEPOLIA_RPC_URL=your_sepolia_rpc
CONTRACT_ADDRESS=your_contract_address
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🛡️ License & Acknowledgments

* Designed for transparent, life-saving organ allocation.
* Built with ❤️ using **Next.js**, **Ethereum**, **TypeScript**, and **Supabase**.
