const mongoose = require("mongoose");

const messageschema = mongoose.Schema(
  {
    senderId: String,
    receiverId: String,
    text: String,
    type: String,
    senderPic: String,   // 👈 profile picture filename
    senderName: String   // 👈 optional: sender name
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Message", messageschema);
