import "./Sidebar.css";
import ProfilePic from "../assets/fr).jpeg";
import UserProfile from "../assets/UserProfile.jpg";
import { useState } from "react";


function Sidebar({users,addUser,setSelectedUser,selectedUser }) {
  const [showform, setShowform] = useState(false);
  const [name,setName] = useState("");
  const [search,searchName] = useState("");


  const handleSave = () => {
    addUser(name);
    setName("");
    setShowform(false);
  };

  const filterName = users.filter((user)=>{
    return user.name.toLowerCase().includes(search.toLowerCase())
  });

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
        <input type="text" placeholder="Search contacts..." onChange={(e)=> searchName(e.target.value)}/>
      </div>

      <div className="contact-list">
        {filterName.length === 0 ? (
          <div className="no-contact">
          <p className="contact-placeholder">No contact here..</p>
          </div>
        ) : (
          filterName.map((user)=>(
            <div key={user.id} className="contact-item" onClick={()=>setSelectedUser(user)}>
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
