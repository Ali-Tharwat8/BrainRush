import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    // We will update these settings for Gmail in Step 3
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: 'Game Support <support@gameapp.com>',
    to: options.email,
    subject: options.subject,
    text: options.message, // Fallback for old email clients
    html: options.html,    // <--- NEW: Allows clickable links and styling
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;