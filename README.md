# Bulk Mail Application

A simple Bulk Mail Application built using the MERN stack. It allows users to send emails to multiple recipients and view their email sending history.

## Features

- Send emails to multiple recipients.
- Enter email subject and message.
- View email sending history.
- Track email status (Sent / Failed).
- Store email records in MongoDB.

## Technologies Used

**Frontend:**
- React.js
- Vite
- Tailwind CSS
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer

## Project Structure

```text
bulk-mail/
├── client/       # React frontend
└── server/       # Node.js backend
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Install frontend dependencies:

```bash
cd client
npm install
```

3. Install backend dependencies:

```bash
cd ../server
npm install
```

4. Create `.env` files with the required environment variables.

**Backend (`server/.env`):**

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

**Frontend (`client/.env.local`):**

```env
VITE_API_URL=http://localhost:5000
```

## Run the Application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open the local URL shown by Vite in your browser.

## Live Demo

https://bulk-mail-frontend-pi.vercel.app

## Author

Created as a MERN Stack project to practice email integration, API handling, and database operations.
