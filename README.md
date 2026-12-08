
# MediSlot – Clinic Appointment Booking System

## Project Overview
MediSlot is a web-based clinic appointment booking system developed using React, Node.js, Express.js and MongoDB.

Patients can register, login, view doctors, book appointments and cancel appointments. Doctors can view appointments and update their status.

## Technologies Used
- Frontend: React.js, Vite
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- Caching: node-cache
- Events: Node.js EventEmitter

## Main Features
- Patient registration and login
- Doctor login
- JWT-based authentication
- Role-based authorization
- View available doctors
- Book and cancel appointments
- Video consultation with 20% fee discount
- Doctor appointment dashboard
- Appointment status management
- Doctor list caching
- Appointment reminder simulation
- Request logging and error handling

## Project Structure
- Frontend – React application
- Backend – Express REST API
- Backend/config – Database configuration
- Backend/controllers – Application logic
- Backend/models – MongoDB schemas
- Backend/routes – API routes
- Backend/middleware – Authentication and validation

## Installation

### Backend
```bash
cd Backend
npm install
```

Create a `.env` file using `.env.example` and configure MongoDB.

Start backend:
```bash
npm run dev
```

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

## API Base URL
http://localhost:5000/api/v1

## Frontend URL
http://localhost:5173

## Default Doctor Login
Email: doctor@medislot.com

Password: 123456

## Security
Passwords are hashed using bcryptjs. JWT authentication and role-based authorization protect restricted routes.

## Developer
Harshraj Punvar
