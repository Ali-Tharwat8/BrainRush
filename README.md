<div align="center">

<img src="./assets/banner.svg" width="100%" alt="BRAINRUSH MULTIPLAYER"/>

<a href="https://github.com/Ali-Tharwat8/BrainRush">
<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1100&color=A78BFA&center=true&vCenter=true&width=880&height=36&lines=Real-Time+8-Player+Lobbies+Powered+by+Socket.io+4.8+%26+Express+5;React+19+%2B+Vite+7+%2B+Tailwind+CSS+%2B+Radix+UI+%2B+TanStack+Query;14+PostgreSQL+Prisma+Models+%7C+In-Game+Shop+%7C+Social+%7C+Admin+Dashboard" alt="Typing animation"/>
</a>

<br/>

<img src="https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite%207-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
<img src="https://img.shields.io/badge/Backend-Express%205%20%2B%20Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Express"/>
<img src="https://img.shields.io/badge/Real--Time-Socket.io%204.8-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.io"/>
<img src="https://img.shields.io/badge/Database-PostgreSQL%20%2B%20Prisma-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>

<br/>

<table align="center">
<tr>
<td align="center"><h2>2</h2><sub>Live Game Modes<br/>Quiz &amp; Hangman</sub></td>
<td align="center"><h2>8 Players</h2><sub>Synchronized<br/>Party Lobbies</sub></td>
<td align="center"><h2>14</h2><sub>Prisma Models<br/>PostgreSQL Schema</sub></td>
<td align="center"><h2>9</h2><sub>Quiz Categories<br/>+ Custom Packs</sub></td>
<td align="center"><h2>3 Roles</h2><sub>Player · Moderator<br/>&amp; Admin Panel</sub></td>
</tr>
</table>

<br/>

**[Overview](#overview) · [Architecture](#architecture) · [Features](#features) · [Database Schema](#schema) · [Quick Start](#quickstart) · [Repository Structure](#structure) · [Team](#team)**

<br/>

<img src="./assets/multiplayer-arena-sim.svg" width="100%" alt="BrainRush Real-Time Multiplayer Socket.io Game Arena Simulation"/>

</div>

---

<a id="overview"></a>
## Overview

**BrainRush** is a full-stack, real-time multiplayer gaming platform where up to 8 friends compete head-to-head in synchronized **Quiz** and **Hangman** matches. Built with a **React 19 + Vite** frontend and an **Express 5 + Socket.io + Prisma (PostgreSQL)** backend, it pairs low-latency WebSocket game loops with an in-game cosmetic economy, social messaging, community quiz packs, and full moderation/admin analytics dashboards.

---

<a id="architecture"></a>
## System Architecture

```mermaid
flowchart LR
    subgraph CLIENT["React 19 + Vite 7 Frontend (client/)"]
        UI["Radix UI + Tailwind CSS<br/>React Router + TanStack Query"]
        SCLIENT["Socket.io-Client<br/>Live Presence &amp; Game State"]
    end

    subgraph SERVER["Node.js + Express 5 Backend (server/)"]
        API["REST Controllers + Zod<br/>Auth · Friends · Shop · Admin"]
        SOCK["socketManager.js<br/>partyHandler.js · gameDispatcher.js"]
        STORE["In-Memory Party &amp; Rematch<br/>State Store"]
    end

    subgraph DATA["Persistence & Media"]
        PG[("PostgreSQL<br/>Prisma ORM (14 Models)")]
        CLOUD["Cloudinary<br/>Avatars &amp; Assets"]
    end

    UI <-->|"Axios + JWT Cookies"| API
    SCLIENT <-->|"WebSockets (Socket.io 4.8)"| SOCK
    SOCK <--> STORE
    API & SOCK <--> PG
    API --> CLOUD

    style SOCK fill:#1E1B4B,stroke:#A78BFA,color:#FFFFFF
    style PG fill:#0D1117,stroke:#34D399,color:#E2E8F0
    style UI fill:#0D1117,stroke:#38BDF8,color:#E2E8F0
```

---

<a id="features"></a>
## Core Features

| Domain | Capabilities |
| :--- | :--- |
| **Real-Time Multiplayer** | Public & private parties (`MAX_PARTICIPANTS = 8`), 6-char room codes, 5s countdown, 30s round timers, 3-round matches, 3s transitions & instant rematch (`partyHandler.js`, `gameDispatcher.js`, `rematchStore.js`) |
| **Game Modes & Content** | **Quiz Battles** across 9 categories (`General`, `Technology`, `Science`, `History`, `Geography`, `Sports`, `Movies`, `Music`, `Gaming`) and **Hangman** word challenges with official & community-submitted packs |
| **Social & Presence** | Live status tracking (`online`, `offline`, `inParty`, `inGame`), friend requests, party invites, private messaging, and real-time notifications |
| **In-Game Economy & Progression** | XP/reward payout engine (`gameRewards.js`), cosmetic shop (`Accessory`), achievements, and global/party leaderboards |
| **Moderation & Admin Suite** | 3-tier role system (`PLAYER`, `MODERATOR`, `ADMIN`), user ban/report workflows, quiz-pack approval queue, word bank management, and live platform statistics |

---

<a id="schema"></a>
## Relational Schema (`server/prisma/schema.prisma`)

14 normalized PostgreSQL models managed via Prisma + auto-generated Zod schemas (`zod-prisma-types`):

- **Identity & Auth:** `User`, `UserProfile`, `RefreshToken`
- **Multiplayer & Games:** `Party`, `PartyParticipant`, `QuizPack`, `QuizQuestion`, `Word`
- **Economy & Social:** `Accessory`, `Achievement`, `PrivateMessage`, `Notification`
- **Governance:** `Request`, `Report`

---

<a id="quickstart"></a>
## Quick Start

### Prerequisites
- **Node.js** v18+ and **npm**
- **PostgreSQL** instance (local or hosted)

### 1. Start the Backend (`server/`)
```bash
cd server
npm install

# Configure server/.env (DATABASE_URL, JWT secrets, Cloudinary credentials)
npx prisma migrate deploy   # or: npx prisma db push
npx prisma db seed

npm run dev
```

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```

---

<a id="structure"></a>
## Repository Structure

```text
BrainRush/
├── client/                     # React 19 + Vite 7 + Tailwind CSS + Radix UI frontend
│   └── src/
│       ├── pages/              # Auth, Lobby, Game Arenas, Profile, Shop, Admin
│       ├── components/         # Reusable UI, game widgets, leaderboards
│       ├── context/ & hooks/   # Auth, Socket.io & React Query hooks
│       └── validations/        # Zod form schemas
├── server/                     # Express 5 + Socket.io 4.8 + Prisma backend
│   ├── index.js                # HTTP + WebSocket server entry point
│   ├── prisma/schema.prisma    # 14 PostgreSQL models + enums
│   └── src/
│       ├── sockets/            # socketManager, partyHandler, gameDispatcher
│       ├── controllers/        # Auth, Party, Game, Shop, Friends, Admin, Mod
│       ├── routes/             # Modular Express routers
│       ├── validators/         # Zod request validation schemas
│       └── utils/game/         # Rewards, shared helpers, party & rematch stores
└── assets/                     # Animated README architecture showcase
```

---

<a id="team"></a>
## Development Team

<div align="center">
<table>
<tr>
<td align="center"><a href="https://github.com/Ali-Tharwat8"><img src="https://github.com/Ali-Tharwat8.png?size=96" width="64" height="64" alt="Ali Tharwat"/><br/><sub><b>Ali Tharwat</b></sub></a><br/><sub><code>@Ali-Tharwat8</code></sub></td>
<td align="center"><a href="https://github.com/Hassan7Eladl"><img src="https://github.com/Hassan7Eladl.png?size=96" width="64" height="64" alt="Hassan Eladl"/><br/><sub><b>Hassan Eladl</b></sub></a><br/><sub><code>@Hassan7Eladl</code></sub></td>
<td align="center"><a href="https://github.com/Hussein-M-H"><img src="https://github.com/Hussein-M-H.png?size=96" width="64" height="64" alt="Hussain"/><br/><sub><b>Hussain</b></sub></a><br/><sub><code>@Hussein-M-H</code></sub></td>
<td align="center"><a href="https://github.com/adham-19"><img src="https://github.com/adham-19.png?size=96" width="64" height="64" alt="Adham"/><br/><sub><b>Adham</b></sub></a><br/><sub><code>@adham-19</code></sub></td>
</tr>
</table>
</div>

---

<div align="center">
<sub>Database Management Systems &amp; Full-Stack Project · Faculty of Engineering, Cairo University</sub>
</div>
