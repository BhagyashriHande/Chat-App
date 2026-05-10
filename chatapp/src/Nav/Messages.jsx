import React, { useEffect, useRef } from 'react'
import Message1 from './Message1'

const Messages = ({ messages }) => {
  const messagesEndRef = useRef(null)

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflowY: "auto",
        padding: "10px",
        backgroundColor: "transparent", // transparent to show Chatbox bg
      }}
    >
      {messages.map((m, idx) => (
        <Message1 key={idx} message={m} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default Messages
