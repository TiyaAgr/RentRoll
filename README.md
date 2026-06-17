# RentRoll 
### A modern property management dashboard for independent landlords

RentRoll replaces the Excel spreadsheet. Landlords can manage their properties, track tenants, log monthly payments, and instantly see who has paid and who hasn't all from one secure dashboard.


---

## Features

- **Secure Authentication** — JWT-based login and registration with bcrypt password hashing
- **Property Management** — Add and manage multiple rental properties
- **Tenant Management** — Assign tenants to properties with lease start and end dates
- **Payment Tracking** — Log monthly payments with amount, date, and payment method
- **Dashboard** — Real-time overview of total revenue, paid tenants, and unpaid tenants
- **Data Isolation** — Every landlord only sees their own data. Full multi-tenant security.
- **Protected Routes** — Frontend and backend both enforce authentication

---

## Tech Stack

**Frontend**
- React (Vite)
- React Router DOM
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs

---

## Project Structure

```
RentRoll/
├── rentroll_backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── propertyController.js
│   │   ├── tenantController.js
│   │   └── paymentController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Tenant.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── tenantRoutes.js
│   │   └── paymentRoutes.js
│   └── server.js
│
└── rentroll_frontend/
    └── src/
        ├── components/
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── Properties.jsx
        │   ├── Tenants.jsx
        │   └── Payments.jsx
        └── App.jsx
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new landlord |
| POST | `/api/auth/login` | Login and receive JWT token |

### Properties
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | Get all properties for logged-in landlord |
| POST | `/api/properties` | Add a new property |
| DELETE | `/api/properties/:id` | Delete a property |

### Tenants
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tenants` | Get all tenants for logged-in landlord |
| POST | `/api/tenants` | Add a new tenant |
| DELETE | `/api/tenants/:id` | Remove a tenant |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/payments` | Get all payments |
| POST | `/api/payments` | Log a new payment |
| GET | `/api/payments/:tenantId` | Get payment history for a tenant |

---

## Getting Started

### Prerequisites
- Node.js
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/TiyaAgr/RentRoll.git
cd RentRoll
```

### 2. Set up the backend
```bash
cd rentroll_backend
npm install
```

Create a `.env` file in `rentroll_backend/`:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Set up the frontend
```bash
cd ../rentroll_frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

---

## Security

- Passwords are hashed using bcrypt before storing
- JWT tokens expire after 7 days
- All protected routes verify the token on both frontend and backend
- Each landlord's data is fully isolated — users cannot access other landlords' properties, tenants, or payments
- Payment creation verifies ownership through a 3-layer chain: Payment → Tenant → Property → Landlord

---

## Author

**Tiya Agrawal** — [GitHub](https://github.com/TiyaAgr)
