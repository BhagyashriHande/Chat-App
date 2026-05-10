import React, { useContext } from 'react'
import { Box, Typography } from '@mui/material'
import { AccountContext } from '../context/Accountcontext'

const Message1 = ({ message }) => {
  const { account } = useContext(AccountContext)

  const isSender = message.senderId === account.sub // check if current user sent the message

  return (
    <Box
      display="flex"
      justifyContent={isSender ? "flex-end" : "flex-start"}
      mb={1.2} // spacing between messages
    >
      <Box
        sx={{
          maxWidth: "60%",
          bgcolor: isSender ? "#dcf8c6" : "rgba(255,255,255,0.85)", // transparent receiver bubble
          p: 1.8,
          borderRadius: isSender ? "18px 18px 0 18px" : "18px 18px 18px 0", // bubble shape
          boxShadow: 1,
          wordBreak: "break-word", // wrap long text
        }}
      >
        <Typography variant="body1">{message.text}</Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", textAlign: "right", mt: 0.5 }}
        >
          {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Typography>
      </Box>
    </Box>
  )
}

export default Message1
