# Skyppy Order Tracker

[![Node.js](https://img.shields.io/badge/Node.js-22+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-Caching%20%26%20Queues-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--Time-010101?logo=socket.io&logoColor=white)](https://socket.io/)
[![BullMQ](https://img.shields.io/badge/BullMQ-Background%20Jobs-E11D48)](https://docs.bullmq.io/)
[![Nginx](https://img.shields.io/badge/Nginx-Load%20Balancer-009639?logo=nginx&logoColor=white)](https://nginx.org/)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI%203.0-85EA2D?logo=swagger&logoColor=black)](https://swagger.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

A full-stack, real-time food/parcel delivery order tracking platform inspired by Swiggy/Zomato/Uber. It features an **Admin Dispatch Dashboard**, a **Live Customer Tracking Map**, a **layered Node.js + Express backend**, **PostgreSQL** persistence, **Redis** caching, **BullMQ** background queues, **Socket.IO** real-time updates, **Nginx** load balancing, and **k6** load testing.

---

## Overview

- **What it is:** A real-time order lifecycle management and live rider GPS tracking system.
- **Problem it solves:** Customers want instant visibility into where their order is—without refreshing or polling—while operations teams need a controlled way to transition orders through valid states (`PLACED → ACCEPTED → PICKED_UP → DELIVERED`) and dispatch riders.
- **Why I built it:** To move beyond simple CRUD tutorials and engineer a clean, horizontally scalable backend paired with a modern real-time dashboard.
- **Goal:** Build a production-style full-stack architecture demonstrating layered design, caching, queues, WebSockets, reverse proxying, observability, and load testing.

---

## My Journey

I started **Skyppy Order Tracker** as a minimal Express + PostgreSQL server that could create orders and update their status. Once the basics worked, I turned it into an engineering project focused on real-world backend architecture:

1. **Layered Refactor:** I migrated away from fat controllers and magic strings into a strict **Routes → Controllers → Services → Repositories → PostgreSQL** architecture with `ORDER_STATUS` constants and a state machine validator.
2. **Real-Time Tracking:** I added **Socket.IO** and built a rider location simulator so customers could watch live GPS updates on an interactive **React Leaflet** map instead of polling the server.
3. **Production Hardening:** I introduced **Zod** request validation, **Pino** + `pino-http` structured logging, centralized `errorMiddleware` with `asyncHandler`, **Helmet**, environment-driven **CORS**, **express-rate-limit**, **API versioning (`/api/v1`)**, **Swagger** OpenAPI docs, and a `/api/v1/health` check endpoint.
4. **Performance & Async Work:** I added **Redis** caching for `GET /api/v1/orders` and **BullMQ** (`ioredis`) background job processing.
5. **Scaling & Load Testing:** I ran multiple Node.js instances behind **Nginx** (Docker) with `keepalive` upstream connections, configured **PM2** (`ecosystem.config.cjs`), and benchmarked everything with **k6**—uncovering real-world issues along the way like IPv4/IPv6 port `8080` conflicts, rate-limiter saturation under synthetic load, and upstream timeouts from an inactive backend port.

---

## Features

- **Order Management:** Create orders, list all orders, fetch by ID, and enforce valid state transitions (`PLACED → ACCEPTED → PICKED_UP → DELIVERED`).
- **Live Order Status & Rider Tracking:** Real-time `locationUpdated` and `orderStatusUpdated` events via **Socket.IO** with a live **React Leaflet** map.
- **Rider Simulator:** Built-in simulation endpoint (`POST /api/v1/simulate/:orderId`) that periodically persists and broadcasts moving GPS coordinates.
- **Redis Caching:** Cache-aside pattern on `GET /api/v1/orders` (60s TTL).
- **BullMQ Background Jobs:** `orderQueue` + `orderWorker` backed by `ioredis`.
- **API Versioning & Swagger Docs:** All endpoints prefixed with `/api/v1` and documented at `/api-docs`.
- **Security & Reliability:** Helmet headers, environment-driven CORS allowlist, `express-rate-limit` (with `trust proxy`), Zod input validation, global `errorMiddleware`, and `asyncHandler`.
- **Structured Logging:** Pino + `pino-http` request/response and business-event logging.
- **Health Check:** `GET /api/v1/health` verifies database connectivity, uptime, and memory usage.
- **Horizontal Scaling:** Nginx reverse proxy load balancing across multiple Node.js instances with `keepalive` connections, plus PM2 config (`ecosystem.config.cjs`).
- **Load Testing:** k6 stress-test script (`load-test/test.js`).
- **Modern SaaS Frontend:** React 19 + Vite + Tailwind CSS + Framer Motion + React Icons + React Hot Toast with Dark Mode, responsive collapsible sidebar, analytics cards, search/filter/sort/pagination, animated delivery timeline, and lazy-loaded routes.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS, React Router DOM, Axios, Socket.IO Client, React Leaflet, Framer Motion, React Icons, React Hot Toast |
| **Backend** | Node.js (ESM), Express 5, Socket.IO, Zod, Pino, `pino-http`, Helmet, CORS, `express-rate-limit` |
| **Database** | PostgreSQL (`pg` connection pool) |
| **Cache** | Redis (`redis` client) |
| **Queue** | BullMQ, `ioredis` |
| **Deployment & Scaling** | Docker, Docker Compose, Nginx, PM2 (`ecosystem.config.cjs`) |
| **Testing** | k6 (load testing), Node test files (`src/tests/`) |
| **API Documentation** | Swagger UI (`swagger-ui-express`), OpenAPI 3.0 (`swagger-jsdoc`) |

---

## System Architecture

```mermaid
flowchart TD
    Client["React + Vite Client / k6"] --> Nginx["Nginx Load Balancer (:8080)"]
    Nginx --> S1["Node.js Instance 1 (:5000)"]
    Nginx --> S2["Node.js Instance 2 (:5001)"]
    Nginx --> S3["Node.js Instance 3 (:5002)"]
    S1 & S2 & S3 --> Redis["Redis (:6379) Cache & BullMQ"]
    S1 & S2 & S3 --> PG["PostgreSQL (:5432)"]
    S1 & S2 & S3 -. "Socket.IO Events" .-> Client
```

- **Request Flow:** `Route → Validation (Zod) → Controller (asyncHandler) → Service → Repository → PostgreSQL`
- **Cache Flow:** `GET /api/v1/orders` checks Redis key `"orders"`. On cache hit, returns parsed JSON immediately; on miss, queries PostgreSQL and stores in Redis for 60 seconds (`setEx`).
- **Queue Flow:** Background jobs are dispatched to `orderQueue` (BullMQ + `ioredis`) and processed asynchronously by `order.worker.js`.
- **Socket Flow:** Services emit real-time events through `SocketService` (`emitLocationUpdated`, `emitOrderStatusUpdated`) so Socket.IO stays decoupled from controllers and repositories.

---

## Folder Structure

```text
skyppy-order-tracker/
├── docker-compose.yml
├── load-test/
│   └── test.js
├── nginx/
│   └── nginx.conf
├── client/
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── components/
│       │   ├── admin/          (OrderRow, OrderTable, StatusController)
│       │   ├── common/         (Navbar, Sidebar, Footer, Loader, StatusBadge)
│       │   └── customer/       (OrderDetails, LiveStatus, RideMap)
│       ├── hooks/              (useSocket.js)
│       ├── pages/              (AdminPage, CustomerPage, Notfound)
│       ├── services/           (api.js, socket.js)
│       └── utils/              (statusColor.js)
└── server/
    ├── .env.example
    ├── Dockerfile
    ├── ecosystem.config.cjs
    ├── server.js
    └── src/
        ├── app.js
        ├── config/             (bullmq, cors, db, logger, rateLimiter, redis, socket, swagger)
        ├── constants/          (orderStatus.js)
        ├── controllers/        (asyncHandler, health, order, rider, simulation)
        ├── middleware/         (error, logger, validate, validateStatus)
        ├── queues/             (order.queue.js, order.worker.js)
        ├── repositories/       (order.repository.js, rider.repository.js)
        ├── routes/             (health, order, rider, simulation)
        ├── services/           (order, rider, simulation, socket, stateMachine)
        ├── socket/             (socket.js)
        ├── tests/              (order.test.js, transition.test.js)
        ├── utils/              (allowedTransition.js, response.js)
        └── validators/         (order.validator.js)
```

---

## API Documentation

Interactive Swagger UI is available at: `http://localhost:5000/api-docs`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Basic backend health string |
| `GET` | `/api/v1/health` | Database connectivity, uptime, and memory status |
| `POST` | `/api/v1/orders` | Create a new order (`customerName` or `customer_name`) |
| `GET` | `/api/v1/orders` | Get all orders (Redis cached, 60s TTL) |
| `GET` | `/api/v1/orders/:id` | Get a single order by ID |
| `PATCH` | `/api/v1/orders/:id/status` | Update order status (validated by state machine) |
| `POST` | `/api/v1/orders/:id/location` | Save rider latitude/longitude & emit `locationUpdated` |
| `GET` | `/api/v1/orders/:id/location` | Get latest rider location for an order |
| `POST` | `/api/v1/simulate/:orderId` | Start rider GPS simulation for an order |

---

## Database Design

- **`orders`** — `id`, `customer_name`, `status` (`PLACED | ACCEPTED | PICKED_UP | DELIVERED`), `rider_id`, `latitude`, `longitude`, `created_at`, `updated_at`
- **`rider_location`** — `id`, `order_id` (references `orders.id`), `latitude`, `longitude`, `updated_at`

---

## Redis Usage

- **What is cached:** Full order list under key `"orders"` with a **60-second TTL**.
- **Why:** Reduces repeated PostgreSQL reads on high-traffic dashboard refreshes.
- **Invalidation strategy:** TTL-based expiration (`setEx("orders", 60, ...)`).

---

## Queue Processing

- Configured in `server/src/config/bullmq.js` using `ioredis` with `maxRetriesPerRequest: null`.
- `server/src/queues/order.queue.js` defines `orderQueue`.
- `server/src/queues/order.worker.js` consumes and processes queued order jobs asynchronously.

---

## Security Features

- **Helmet:** Sets secure HTTP response headers.
- **CORS:** Allowlist-based origin validation (`http://localhost:5173` + `process.env.CLIENT_URL`) with credentials enabled.
- **Rate Limiting:** `express-rate-limit` with `app.set("trust proxy", 1)` and env-configurable `RATE_LIMIT_MAX` / `DISABLE_RATE_LIMIT`.
- **Input Validation:** Zod schemas validate request bodies and route params.
- **Error Handling:** Global `errorMiddleware` hides stack traces in production (`NODE_ENV === "production"`).

---

## Scalability & Performance

Nginx (`nginx/nginx.conf`) load balances across multiple Node.js instances (`5000`, `5001`, `5002`) with `keepalive 64` upstream connections.

### k6 Load Test Results (`load-test/test.js`)

| Scenario | VUs | Throughput | Success Rate | Avg Latency | p95 Latency |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Baseline | 10 VUs (10s) | `243.19 req/s` | `100.00%` | `40.42 ms` | `99.14 ms` |
| Stress (before `keepalive` / removing `5003`) | 500 VUs (30s) | `272.59 req/s` | `63.73%` | `1.42 s` | `4.88 s` |
| Stress (with `keepalive 64`, inactive `5003` removed) | 500 VUs (30s) | `284.18 req/s` | `75.96%` | `1.16 s` | `3.55 s` |

---

## Environment Variables

See [server/.env.example](server/.env.example) and [client/.env.example](client/.env.example).

| Variable | Side | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | Server | `development` or `production` |
| `PORT` | Server | Port for the HTTP/Socket.IO server (default `5000`) |
| `RATE_LIMIT_MAX` | Server | Max requests per 15-min window per IP |
| `DISABLE_RATE_LIMIT` | Server | Set `true` to bypass rate limiter during k6 tests |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Server | PostgreSQL connection settings |
| `CLIENT_URL` | Server | Allowed frontend origin(s), comma-separated |
| `REDIS_URL`, `REDIS_HOST`, `REDIS_PORT` | Server | Placeholder Redis config for production migration |
| `VITE_API_URL`, `VITE_SOCKET_URL` | Client | Placeholder Vite API & Socket.IO URLs |

---

## Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd skyppy-order-tracker
   ```
2. **Backend setup:**
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
3. **Frontend setup:**
   ```bash
   cd ../client
   cp .env.example .env
   npm install
   npm run dev
   ```
4. **Ensure PostgreSQL (`5432`) and Redis (`6379`) are running.**

---

## Running with Docker

To start Nginx / containerized services:
```bash
docker compose up -d
```

---

## Future Improvements

- JWT Authentication & Role-Based Access Control (Admin / Customer / Rider)
- Cache invalidation on `POST /orders` and `PATCH /orders/:id/status`
- Wire `REDIS_URL` and `VITE_API_URL` / `VITE_SOCKET_URL` into runtime configs
- CI/CD pipeline (GitHub Actions)
- Prometheus & Grafana observability + OpenTelemetry tracing
- Kubernetes deployment with autoscaling and PostgreSQL read replicas

---

## Screenshots

- `[Add Admin Dashboard Screenshot]`
- `[Add Live Customer Tracking Map Screenshot]`
- `[Add Dark Mode Screenshot]`
- `[Add Swagger Docs Screenshot]`

---

## Lessons Learned

- Clean layered architecture (`Routes → Controllers → Services → Repositories`) keeps Express apps maintainable as complexity grows.
- Always configure `trust proxy` when running rate limiters behind Nginx.
- On Windows, port conflicts across IPv4 (`127.0.0.1`) and IPv6 (`[::1]`) can produce surprising load-test results.
- Nginx `keepalive` and removing dead upstream nodes significantly improves throughput and tail latency under stress.

---

## Resume Highlights

- Engineered a real-time order tracking platform using **Node.js, Express 5, PostgreSQL, Redis, BullMQ, Socket.IO, and React 19**.
- Refactored backend into a strict **layered architecture** with Zod validation, Pino structured logging, Swagger OpenAPI 3.0 docs, Helmet, and environment-driven CORS.
- Scaled horizontally across multiple Node.js instances behind **Nginx** with `keepalive` pooling, benchmarked at **243 req/s (100% success, 40ms avg latency)** under **k6**.

---

## License

This project is licensed under the **MIT License**.
