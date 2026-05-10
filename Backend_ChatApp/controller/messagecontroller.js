const Message = require('../model/message')
const Conversation = require('../model/conversation')

// Send a new message
const newmessage = async (req, res) => {
  const { senderId, receiverId, text, type, conversationId } = req.body

  try {
    // Save message with sender + receiver
    const savedMessage = await Message.create({ senderId, receiverId, text, type })

    // Optional: update last message in conversation if conversationId exists
    if (conversationId) {
      await Conversation.findByIdAndUpdate(conversationId, { message: text })
    }

    return res.status(200).json(savedMessage)
  } catch (error) {
    console.error("Error sending message:", error)
    return res.status(500).json({ error: error.message })
  }
}

// Get messages between two users
const getmessage = async (req, res) => {
  const { senderId, receiverId } = req.query

  if (!senderId || !receiverId) {
    return res.status(400).json({ error: "senderId and receiverId required" })
  }

  try {
    const messages = await Message.find({
      $or: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId }
      ]
    }).sort({ createdAt: 1 }) // ascending by creation time

    return res.status(200).json(messages)
  } catch (error) {
    console.error("Error fetching messages:", error)
    return res.status(500).json({ error: error.message })
  }
}

module.exports = { newmessage, getmessage }
