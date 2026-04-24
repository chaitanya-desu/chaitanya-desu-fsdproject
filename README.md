# Temple Darshan Booking System

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for booking temple darshan slots. Features include user authentication, slot booking, viewing available slots, and a mock payment gateway.

## How to Run on Another Device / IDE

To run this project locally on your machine, follow the steps below:

### Prerequisites
- **Node.js** installed on your machine.
- **MongoDB** (You can use a local MongoDB instance or a cloud database like MongoDB Atlas).
- **Git** (to clone the repository).

### 1. Clone the Repository
```bash
git clone https://github.com/chaitanya-desu/fsdproject.git
cd fsdproject
```

### 2. Backend Setup
Open a terminal and navigate to the `backend` directory:
```bash
cd backend
```

Install the required dependencies:
```bash
npm install
```

Create a `.env` file in the root of the `backend` folder and add the following environment variables. (Replace the values with your actual database URI and a secret key):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_secret_jwt_key_here
```

Start the backend server:
```bash
npm run dev
```
The backend server will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window/tab and navigate to the `frontend` directory:
```bash
cd frontend
```

Install the required dependencies:
```bash
npm install
```

Start the frontend development server (powered by Vite):
```bash
npm run dev
```
The frontend should now be running, typically on `http://localhost:5173`. Open this URL in your web browser.

## Features
- **User Authentication**: Secure JWT-based registration and login.
- **Slot Booking**: Browse available dates and time slots for Darshan.
- **Tiered Tickets**: Book Free, Special (₹100), or VIP (₹500) Darshan tickets.
- **Capacity Management**: Automatic slot tracking so slots cannot be overbooked.
- **Session Handling**: Automatically handles unauthorized sessions.
