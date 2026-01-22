const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
const { validateEmailRequest } = require('../middleware/validator');
const { postSendEmail } = require('../controllers/emailController');

router.post(
  '/send-email',
  upload.single('attachment'),
  validateEmailRequest,
  postSendEmail
);

module.exports = router;
