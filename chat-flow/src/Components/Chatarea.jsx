import ProfilePic from "../assets/fr).jpeg"
import "./Chatbar.css";
import UserProfile from "../assets/UserProfile.jpg";
import { useState } from "react";

function ChatArea({ selectedUser, sendMessage, message }) {

  const [inputText, setInputtext] = useState("");

  const userMessages = selectedUser ? message[selectedUser.name] || [] : [];

  if(!selectedUser){
    return(<div className="chat-area welcome-screen">
      <div className="welcome-contact">
      <h1>👋 Welcome to ChatFlow</h1>
      <p>Select a contact from the left sidebar to start chatting.</p>
      </div>
    </div>
  )}

  return (
    <div className="chat-area">


      {/* Header section */}
      <div className="header-section">
        <img src={UserProfile} alt="profile" />
        <h2>{selectedUser.name}</h2>
      </div>

      {/* message area */}

      <div className="message-container">
          {userMessages.map((msg)=>(
            <div key={msg.id} className={`message ${msg.isMine ? "sent" : "received"}`}>
              <p>{msg.text}</p>
            <span className="message-time">{msg.time}</span>
            </div>
          ))}
      </div>


      <div className="chat-input-area">
        <input type="text" placeholder="Type a message..." onChange={(e) => setInputtext(e.target.value)} value={inputText} />
        <button onClick={() => {
          sendMessage(inputText);
          setInputtext("");
        }}>Send</button>
      </div>
    </div>
  )
}

export { ChatArea };
