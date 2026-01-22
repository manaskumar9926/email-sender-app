const nodemailer = require('nodemailer');
require('dotenv').config();

let transporter;

const getTransporter = async () => {

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {

    console.log('--- Development Mode: Using Ethereal Email Fallback ---');

    const testAccount = await nodemailer.createTestAccount();

    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    pool: true,
    maxConnections: 5,
    maxMessages: 100,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const init = async () => {

  transporter = await getTransporter();

  transporter.verify((error) => {
    if (error) {
      console.log('SMTP Error:', error);
    } else {
      console.log('SMTP Server is ready to take our messages');
    }
  });

};

init();


const sendEmail = async (mailOptions) => {

  try {

    if (!transporter) {
      transporter = await getTransporter();
    }

    const info = await transporter.sendMail(mailOptions);

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('Preview URL:', previewUrl);
    }

    console.log('Email sent:', info.response);
    return info;

  } catch (error) {
    console.error('Email Error:', error);
    throw error;
  }

};

module.exports = { sendEmail };
