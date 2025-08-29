# Note-Taking Application

A full-stack note-taking application built with React TypeScript frontend and Node.js TypeScript backend.

## Features

- User authentication with email/OTP flow
- Google OAuth authentication
- Create, view, and delete notes
- JWT-based authentication
- Mobile-responsive design
- MongoDB database

## Live Demo

Check out the live application: [Note-Taking App Live Demo](https://note-taking-app-one-olive.vercel.app/)


## Technology Stack

### Frontend
- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Axios for API calls
- Context API for state management

### Backend
- Node.js with Express and TypeScript
- MongoDB with Mongoose ODM
- JWT for authentication
- Nodemailer for email OTP


## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone 
cd note-taking-app
```
### Backend setup:
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```
Edit your configuration in .env file :
```bash
PORT=4000
MONGODB_URI=mongodb://localhost:27017/notesapp
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# Email configuration (for OTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

```
### frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

npm run dev
```

## Developer
Developed by Daljit Singh

