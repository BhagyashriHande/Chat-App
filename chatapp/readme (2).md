Chat Application
👥 Team Members

Bhagyashri Hande – Roll No: T51042

Tanvi Deshmukh – Roll No: T51021

Chaitanya Madane – Roll No: T51067

Mayuresh Kothalkar - Roll No: T51062


🛠️ Platforms / Tools / Software Used

Frontend: React.js , MUI

Backend: Node.js, Express.js 

Database:  MongoDB 

Real-time Communication: Socket.io

Code Editor: VS Code 

Browser: Chrome

🚀 How to Run the Project

Follow these steps to set up and run the Chat Application on your computer.

1. Install Prerequisites

Install Node.js from https://nodejs.org/
Install React.js
Install Express
Install Mongoose
Install cors


2. Download or Clone the Project

Download the ZIP file of the project and extract it

3. Open the Project

Open the project folder in VS Code or your preferred editor.

4. Install Dependencies

Open the terminal in the project folder and run:

npm install

5. Start the Server

Run the following command:

nodemon app.js


6. Open in Browser

Open your browser and go to:

http://localhost:3000

# 📱 Features

Real-time messaging

User-friendly interface

Multiple users can chat at the same time

# Folder structure

ChatApplication/          # frontend (React)
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── Chatbox/
│   │   │   ├── Chatbox.jsx
│   │   │   ├── Chatheader.jsx
│   │   │   ├── Messages.jsx
│   │   │   ├── Message1.jsx
│   │   │   ├── Chatfooter.jsx
│   │   │   └── chatfooter.css
│   │   │
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.jsx
│   │   │   └── ConversationItem.jsx
│   │   │
│   │   └── Common/
│   │       └── Loader.jsx
│   │
│   ├── context/
│   │   └── Accountcontext.jsx
│   │
│   ├── service/
│   │   └── Api.js          # axios calls (getmessages, newmessage, getConversation, etc.)
│   │
│   ├── App.js
│   └── index.js
│
├── package.json
└── README.md


Backend_ChatApp/          # backend (Node + Express + MongoDB)
│
├── controllers/
│   ├── conversationController.js
│   └── messageController.js
│
├── models/
│   ├── conversation.js
│   └── message.js
│
├── routes/
│   ├── conversationRoutes.js
│   └── messageRoutes.js
│
├── config/
│   └── db.js              # MongoDB connection
│
├── server.js              # entry point (Express app)
├── package.json
└── README.md
