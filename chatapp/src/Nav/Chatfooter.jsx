import React from 'react'
import { MdOutlineEmojiEmotions } from "react-icons/md"
import { GoPaperclip } from "react-icons/go"
import { FaMicrophone } from "react-icons/fa"
import './chatfooter.css'

const Chatfooter = ({ sendtext, setvalue, value }) => {
  return (
    <div className="chat-footer-container">
      <MdOutlineEmojiEmotions style={{ fontSize:"25px", cursor:"pointer" }} />
      <GoPaperclip style={{ fontSize:"22px", cursor:"pointer" }} />
      <input 
        type="text" 
        placeholder="Type a message" 
        className="search-bar"
        value={value}
        onChange={e => setvalue(e.target.value)}
        onKeyPress={e => { if(e.key === "Enter") sendtext() }}
      />
      <FaMicrophone style={{ fontSize:"20px", cursor:"pointer" }} />
    </div>
  )
}

export default Chatfooter
