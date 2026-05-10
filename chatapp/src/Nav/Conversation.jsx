import React, { useContext } from 'react'
import { Box } from '@mui/material'
import { AccountContext } from '../context/Accountcontext'
import { setConversation } from '../service/Api'

const Conversation = ({ user }) => {
  const { setperson, account } = useContext(AccountContext)

  const handleClick = async () => {
    // Existing functionality
    setperson(user)
    await setConversation({ senderId: account.sub, receiverID: user.sub })
  }

  const mainStyle = {
    display: "flex",
    alignItems: "center",
    height: "50px",
    cursor: "pointer",
    padding: "0 10px",
    marginBottom: "10px"
  }

  const nameStyle = { marginLeft: "10px" }

  const circleStyle = {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    backgroundColor: stringToColor(user.name || user.username),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "18px",
    textTransform: "uppercase",
    flexShrink: 0
  }

  return (
    <Box style={mainStyle} onClick={handleClick}>
      {/* Always show colored circle with first letter */}
      <Box style={circleStyle}>
        {(user.name || user.username || "U").charAt(0)}
      </Box>

      <Box style={nameStyle}>
        <p>{user.name || user.username || "User"}</p>
      </Box>
    </Box>
  )
}

// WhatsApp-style fixed colors for initials
const stringToColor = (name) => {
  const letterColors = {
    A: "#f56a00", B: "#33691f", C: "#ffbf00", D: "#00a2ae",
    E: "#f5222d", F: "#fa8c16", G: "#13c2c2", H: "#52c41a",
    I: "#eb2f96", J: "#722ed1", K: "#2f54eb", L: "#1890ff",
    M: "#fa541c", N: "#a0d911", O: "#52c41a", P: "#13c2c2",
    Q: "#faad14", R: "#eb2f96", S: "#722ed1", T: "#2f54eb",
    U: "#EC407A", V: "#fa8c16", W: "#f56a00", X: "#7265e6",
    Y: "#ffbf00", Z: "#00a2ae"
  }
  if (!name || name.length === 0) return "#d9d9d9"
  const firstLetter = name.charAt(0).toUpperCase()
  return letterColors[firstLetter] || "#d9d9d9"
}

export default Conversation
