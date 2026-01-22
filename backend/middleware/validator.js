const { body, validationResult } = require('express-validator');

const validateEmailRequest = [
    body('to').notEmpty().withMessage('Recipient (to) is required')
        .custom((value) => {
            const emails = value.split(',').map(email => email.replace(/\s/g, '').trim());
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emails.every(email => emailRegex.test(email))) {
                throw new Error('One or more recipient emails are invalid');
            }
            return true;
        }),
    body('subject').trim().notEmpty().withMessage('Subject is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    body('cc').optional().custom((value) => {
        if (!value) return true;
        const emails = value.split(',').map(email => email.replace(/\s/g, '').trim());
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emails.every(email => emailRegex.test(email))) {
            throw new Error('One or more CC emails are invalid');
        }
        return true;
    }),
    body('bcc').optional().custom((value) => {
        if (!value) return true;
        const emails = value.split(',').map(email => email.replace(/\s/g, '').trim());
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emails.every(email => emailRegex.test(email))) {
            throw new Error('One or more BCC emails are invalid');
        }
        return true;
    }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array()[0].msg
            });
        }
        next();
    }
];

module.exports = { validateEmailRequest };
