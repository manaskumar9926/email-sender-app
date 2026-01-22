const { sendEmail } = require('../utils/emailTransporter');

const postSendEmail = async (req, res, next) => {
    try {
        const { to, cc, bcc, subject, message } = req.body;
        const attachment = req.file;

        if (req.files) {
            return res.status(400).json({
                success: false,
                error: "Only single attachment allowed"
            });
        }

        const cleanCc = cc || undefined;
        const cleanBcc = bcc || undefined;

        const mailOptions = {
            from: `"Email API" <${process.env.EMAIL_USER}>`,
            to,
            cc: cleanCc,
            bcc: cleanBcc,
            subject,
            text: message,
            html: message.replace(/\n/g, '<br>'),
            attachments: attachment ? [
                {
                    filename: attachment.originalname,
                    content: attachment.buffer,
                    contentType: attachment.mimetype
                }
            ] : []
        };


        await sendEmail(mailOptions);

        res.status(200).json({
            success: true,
            message: 'Email sent successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { postSendEmail };
