const twilio = require('twilio');
require('dotenv').config();

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

const sendMessage = async ({ to, body }) => {
  try {
    const message = await client.messages.create({
      body,
      from: process.env.TWILIO_PHONE_NUMBER,
      to
    });
    console.log('📲 Message sent:', message.sid);
    return message;
  } catch (err) {
    console.error('❌ Message sending error:', err);
    throw err;
  }
};

module.exports = { sendMessage };
