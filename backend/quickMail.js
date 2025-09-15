const sendEmail = require('./utils/sendEmail');

(async () => {
  try {
    await sendEmail("nlsarvani04@gmail.com", "Test Email", "Hello from Node.js");
    console.log("✅ Test email sent successfully");
  } catch (err) {
    console.error("❌ Failed to send:", err);
  }
})();
