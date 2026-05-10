import React, { useContext } from 'react'
import { FiMoreVertical } from "react-icons/fi";
import { AccountContext } from '../context/Accountcontext';

const Chatheader = () => {
    const { person } = useContext(AccountContext)

    // WhatsApp-style colors for initials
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

    const mainbox = {
        height: "58px",
        background: "#ededed",
        padding: "8px 16px",
        display: "flex",
        alignItems: "center",
        lineHeight: "6px",
    }

    // Circle with first letter
    const circleStyle = {
        height: "40px",
        width: "40px",
        borderRadius: "50%",
        backgroundColor: stringToColor(person?.name),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "16px",
        textTransform: "uppercase",
        marginRight: "15px",
        flexShrink: 0
    }

    const nameStyle = { marginTop: "15px" }
    const status = { marginLeft: "15px", fontSize: "13px", color: "rgba(0,0,0,0.6)" }
    const rightcontainer = { marginLeft: "auto", paddingRight: "10px" }

    return (
        <div style={mainbox}>
            {/* Always show colored circle with first letter */}
            <div style={circleStyle}>
                {person?.name ? person.name.charAt(0) : "U"}
            </div>

            {/* Name and status */}
            <div>
                <p style={nameStyle}>{person?.name || "User"}</p>
                <p style={status}>Online</p>
            </div>

            <div style={rightcontainer}>
                <i className="fa-solid fa-magnifying-glass"></i>
                <FiMoreVertical />
            </div>
        </div>
    )
}

export default Chatheader
