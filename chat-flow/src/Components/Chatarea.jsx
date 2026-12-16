import ProfilePic from "../assets/fr).jpeg"
import "./Chatbar.css";

function ChatArea() {
  return (
    <div className="chat-area">

      {/* Header section */}
      <div className="header-section">
        <img src={ProfilePic} alt="profile" />
        <h2>Deepanshu</h2>
      </div>

      {/* message area */}

      <div className="message-container">

        {/* receive message */}
        <div className="message sent">
          <p>Hello</p>
          <span className="message-time">9:34 AM</span>
        </div>

        <div className="message received">
          <p>That sounds perfect. Send me the name?</p>
          <span className="message-time">9:35 AM</span>
        </div>
      </div>
        <div className="chat-input-area">
          <input type="text" placeholder="Type a message..." />
          <button>Send</button>
        </div>
    </div>
  )
}

export { ChatArea };
