📧 Email Sending REST API (Node.js + Express)

A production-ready Email Sending REST API built using Node.js, Express, Nodemailer, and Multer.
This API supports sending emails with optional attachments, CC/BCC recipients, input validation, and centralized error handling.

🚀 Features

✅ Send email with To, CC, BCC

✅ File attachment support (PDF, JPG, PNG)

✅ Attachment size limit (5MB)

✅ Input validation & sanitization

✅ HTML email formatting support

✅ Centralized error handling

✅ SMTP fallback using Ethereal for development

✅ Gmail SMTP with connection pooling for production

✅ Health check endpoint

✅ Clean modular architecture

🧱 Project Structure
backend/
│
├── controllers/
│   └── emailController.js
│
├── middleware/
│   ├── upload.js
│   ├── validator.js
│   └── errorHandler.js
│
├── routes/
│   └── emailRoutes.js
│
├── utils/
│   └── emailTransporter.js
│
├── app.js
├── server.js
├── nodemon.json
├── .env.example
└── package.json

⚙️ Installation & Setup
1️⃣ Clone Repository
git clone <your-repo-url>
cd backend

2️⃣ Install Dependencies
npm install

3️⃣ Setup Environment Variables

Create .env file in root directory:

PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password


⚠️ For Gmail, use App Password instead of your normal password.

4️⃣ Run Server

Development mode:

npm run dev


Production mode:

npm start

✅ Server Running Logs

When server starts successfully:

Server is running on port 5000
SMTP Server is ready to take our messages

📡 API Endpoints
🔹 Health Check

GET

/health


Response:

{
  "status": "API running"
}

🔹 Send Email

POST

/api/send-email

Content-Type
multipart/form-data

📥 Request Parameters
Field	Type	Required	Description
to	string	✅ Yes	Recipient email(s)
cc	string	❌ No	CC email(s)
bcc	string	❌ No	BCC email(s)
subject	string	✅ Yes	Email subject
message	string	✅ Yes	Email content
attachment	file	❌ No	PDF / JPG / PNG (max 5MB)

Multiple emails can be passed using comma separated values.

Example:

test@gmail.com, demo@yahoo.com

🧪 Sample Postman Request
POST → /api/send-email

Form Data:

to: test@gmail.com
subject: Assignment Test
message: Hello from Email API
attachment: sample.pdf

✅ Success Response
{
  "success": true,
  "message": "Email sent successfully"
}

❌ Error Response Example
{
  "success": false,
  "error": "One or more recipient emails are invalid"
}

🔐 Security & Validation

Email format validation

Whitespace sanitization

File type validation

File size restriction

Centralized error handling

SMTP credential protection using environment variables

🛠 Development Fallback (Ethereal)

If SMTP credentials are missing:

EMAIL_USER
EMAIL_PASS


The system automatically switches to Ethereal test email service.

Console output:

Preview URL: https://ethereal.email/message/xxxxx


You can open this URL to preview the email.

📌 Tech Stack

Node.js

Express.js

Nodemailer

Multer

Express Validator

Nodemon

Gmail SMTP / Ethereal SMTP

👨‍💻 Author

Manas Kumar
Full Stack Developer (MERN)

⭐ Final Notes

This project follows:

Modular architecture

Middleware-based validation

Production-ready SMTP handling

Clean error management

Scalable structure