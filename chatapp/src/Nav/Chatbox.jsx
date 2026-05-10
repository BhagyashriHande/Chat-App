import React, { useContext, useEffect, useState } from 'react'
import Chatheader from './Chatheader'
import Messages from './Messages'
import Chatfooter from './Chatfooter'
import { AccountContext } from '../context/Accountcontext'
import axios from 'axios'
import { Box } from '@mui/material'

const Chatbox = () => {
  const { person, account } = useContext(AccountContext)
  const [conversation, setConversation] = useState({})
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")

  // Fetch conversation
  useEffect(() => {
    if (!person?.sub || !account?.sub) return
    const getConversation = async () => {
      try {
        const res = await axios.post("http://localhost:8000/conversation/get", {
          senderId: account.sub,
          receiverId: person.sub
        })
        setConversation(res.data.conversation || res.data)
      } catch (err) { console.error(err) }
    }
    getConversation()
  }, [person, account])

  // Fetch messages
  useEffect(() => {
    if (!person?.sub || !account?.sub) return
    const getMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/msg/get?senderId=${account.sub}&receiverId=${person.sub}`
        )
        setMessages(res.data)
      } catch (err) { console.error(err) }
    }
    getMessages()
  }, [person, account])

  // Send message
  const handleSend = async () => {
    if (!newMessage.trim()) return
    const msg = { senderId: account.sub, receiverId: person.sub, text: newMessage, type: "text" }
    try {
      const res = await axios.post("http://localhost:8000/msg", msg)
      setMessages([...messages, res.data])
      setNewMessage("")
    } catch (err) { console.error(err) }
  }

  return (
    <Box display="flex" flexDirection="column" height="100%" position="relative"
   sx={{
  backgroundImage: `url('/chat-bg.png')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
}}>
      {/* Fixed Header */}
      <Chatheader person={person} />

      {/* Messages */}
      <Box flex={1} sx={{
        overflowY: 'auto',
        paddingTop: '58px',      // header height
        paddingBottom: '80px'    // footer height
      }}>
        <Messages messages={messages} />
      </Box>

      {/* Fixed Footer */}
      <Chatfooter 
        value={newMessage} 
        setvalue={setNewMessage} 
        sendtext={handleSend} 
      />
    </Box>
  )
}

export default Chatbox
