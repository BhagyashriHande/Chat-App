const express = require("express")
const { newmessage, getmessage } = require("../controller/messagecontroller")
const conversationController = require("../controller/conversation-controller")
const userController = require("../controller/controller")

const router = express.Router()

router.use(express.json())

// User routes
router.post('/reg', userController.postuser)
router.get('/register', userController.getuser)

// Conversation routes
router.post('/conversation', conversationController.newconversation)
router.post('/conversation/get', conversationController.getConversation)

// Message routes
router.post('/msg', newmessage)
router.get('/msg/get', getmessage) // senderId & receiverId as query params

module.exports = router
