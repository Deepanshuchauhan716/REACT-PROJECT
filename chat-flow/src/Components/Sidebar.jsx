import "./Sidebar.css";
import ProfilePic from "../assets/fr).jpeg";
import UserProfile from "../assets/UserProfile.jpg";
import { useState } from "react";


function Sidebar({users,addUser}) {
  const [showform, setShowform] = useState(false);
  const [name,setName] = useState("");


  const handleSave = () => {
    addUser(name);
    setName("");
    setShowform(false);
  };

  return (
    <div className="sidebar">

      {/* Header */}
      <div className="sidebar-header">
        <div className="block-div">
          <img src={ProfilePic} alt="Profile-picture" className="profile-picture" />
          <h2>Chats</h2>
        </div>
        <div className="add-contact">
          <button className="add-button" onClick={()=> setShowform(true)}>+</button>
        </div>
      </div>

      {/* imput section */}
      <div className="search-box">
        <input type="text" placeholder="Search contacts..." />
      </div>

      <div className="contact-list">
        {users.length === 0 ? (
          <p className="contact-placeholder">No contact here..</p>
        ) : (
          users.map((user)=>(
            <div key={user.id} className="contact-item">
              <div className="user-profile">
                <img src= {UserProfile} alt="Display picture"/>
              </div>
              <div className="contact-info">
                <h4>{user.name}</h4>
                <p>{user.lastMsg}</p>
              </div>
              <span className="contact-time">{user.time}</span>
            </div>
          ))
        )}
      </div>

      {showform && <div className="modal-overlay">
        <div className="add-contact-form">
          <h3>Add New Contact</h3>

          <input
            type="text"
            placeholder="Enter contact name..."
            className="contact-input"
            onChange={(e)=> setName(e.target.value)}
          />

          <div className="form-buttons">
            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="cancel-btn" onClick={()=> setShowform(false)}>Cancel</button>
          </div>
        </div>
      </div>}
    </div>

  );
}
export { Sidebar };
