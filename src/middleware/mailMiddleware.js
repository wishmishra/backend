// src/middleware/mailMiddleware.js
const nodemailer = require("nodemailer");

const sendMail = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const file = req.file;

    const transporter = nodemailer.createTransport({
      host: "smtp.office365.com",
      port: 587,
      secure: false, // STARTTLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        ciphers: "SSLv3",
      },
    });

    let mailOptions = {
      from: process.env.EMAIL_USER, // must be your Outlook email
      to: process.env.EMAIL_USER,   // send to yourself (or change)
      subject: `Message from ${name}`,
      text: `Sender: ${email}\n\n${message}`,
    };

    if (file) {
      mailOptions.attachments = [
        {
          filename: file.originalname,
          content: file.buffer,
        },
      ];
    }

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Mail sent successfully!" });
  } catch (err) {
    console.error("❌ Mail error:", err);
    res.status(500).json({ success: false, message: "Failed to send mail." });
  }
};

module.exports = sendMail;
