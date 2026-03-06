const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send welcome email
const sendWelcomeEmail = async (email, name) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to Glow Beauty Parlour ✨",
      html: `
        <div style="font-family: 'Poppins', sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px;">
          <div style="background: white; padding: 30px; border-radius: 10px; max-width: 500px; margin: 0 auto;">
            <h2 style="color: #764ba2; text-align: center;">Welcome to Glow Beauty Parlour! 💄</h2>
            <p style="color: #333; font-size: 16px;">Hi <strong>${name}</strong>,</p>
            <p style="color: #666; line-height: 1.6;">
              Thank you for registering with us! We're excited to welcome you to our beauty parlour family.
            </p>
            <p style="color: #666; line-height: 1.6;">
              You can now:
            </p>
            <ul style="color: #666; line-height: 1.8;">
              <li>✨ Browse our premium beauty services</li>
              <li>📅 Book appointments easily</li>
              <li>💳 Make secure online payments</li>
              <li>📊 Track your bookings</li>
            </ul>
            <div style="text-align: center; margin-top: 20px;">
              <a href="${process.env.FRONTEND_URL || "http://localhost:5174"}/services" 
                style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Explore Services
              </a>
            </div>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="color: #999; font-size: 12px; text-align: center;">
              If you have any questions, feel free to contact us!
            </p>
            <p style="color: #999; font-size: 12px; text-align: center;">
              © 2026 Glow Beauty Parlour. All rights reserved.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${email}`);
    return true;
  } catch (err) {
    console.error("❌ Email sending failed:", err.message);
    return false;
  }
};

// Send login notification email
const sendLoginNotification = async (email, name) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Login Successful - Glow Beauty Parlour 🎉",
      html: `
        <div style="font-family: 'Poppins', sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px;">
          <div style="background: white; padding: 30px; border-radius: 10px; max-width: 500px; margin: 0 auto;">
            <h2 style="color: #764ba2; text-align: center;">Login Successful! 🎉</h2>
            <p style="color: #333; font-size: 16px;">Hi <strong>${name}</strong>,</p>
            <p style="color: #666; line-height: 1.6;">
              You have successfully logged into your Glow Beauty Parlour account.
            </p>
            <p style="color: #666; line-height: 1.6;">
              <strong>Login Time:</strong> ${new Date().toLocaleString()}
            </p>
            <p style="color: #999; font-size: 12px; margin-top: 20px;">
              If this wasn't you, please change your password immediately.
            </p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="color: #999; font-size: 12px; text-align: center;">
              © 2026 Glow Beauty Parlour. All rights reserved.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Login notification sent to ${email}`);
    return true;
  } catch (err) {
    console.error("❌ Email sending failed:", err.message);
    return false;
  }
};

module.exports = { sendWelcomeEmail, sendLoginNotification };
