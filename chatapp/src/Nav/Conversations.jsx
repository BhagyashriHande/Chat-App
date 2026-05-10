import React, { useEffect, useState } from 'react'
import { getUser } from '../service/Api'
import Conversation from './Conversation'
import { Box, Divider } from '@mui/material'

const Conversations = ({ text }) => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await getUser()
      console.log("Fetched users:", res) // ✅ Debug: check fields
      const filter = res.filter(u =>
        u.name && u.name.toLowerCase().includes(text.toLowerCase())
      )
      setUsers(filter)
    }
    fetchData()
  }, [text])

  const dividerStyle = {
    margin: "0 0 0 70px",
    backgroundColor: "rgba(0 0 0 0.3)",
    opacity: "10px"
  }

  return (
    <Box>
      {users.map(u => (
        <React.Fragment key={u.sub}>
          <Conversation user={u} />
          <Divider style={dividerStyle} />
        </React.Fragment>
      ))}
    </Box>
  )
}

export default Conversations
