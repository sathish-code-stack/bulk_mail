# Bulk Mail Application

A simple Bulk Mail Application built using the MERN stack. It allows users to send emails to multiple recipients, view email history, and delete email records.

## Features

- Send emails to multiple recipients.
- Add email subject and message.
- View email sending history.
- Track email status (Sent / Failed).
- Delete email history.
- Store email records in MongoDB.
- Display success and error alerts.

## Technologies Used

**Frontend:**
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer

## Project Structure

```text
bulk_mail/
├── client/       # React frontend
└── server/       # Node.js backend
```

## Installation

Clone the repository:

```bash
git clone https://github.com/sathish-code-stack/bulk_mail.git
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env.local` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Live Demo

https://bulk-mail-frontend-pi.vercel.app

## Author

Created by Sathish as a MERN Stack project to practice React, REST APIs, MongoDB integration, and email sending using Nodemailer.
