import { Sidebar } from "./Components/Sidebar";
import { ChatArea } from "./Components/Chatarea";
import { useState } from "react";
import { useEffect } from "react";

function App() {

  const[selectedUser,setSelectedUser] = useState(null);
  const[message,setMessage] = useState(()=>{
    const savedMessage = localStorage.getItem("chatMessage");
    return savedMessage ? JSON.parse(savedMessage) : [];
  })

  const [users, setUser] = useState(() => {
    const saved = localStorage.getItem("chatUsers");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem("chatUsers", JSON.stringify(users))
  },[users]);

  useEffect(()=>{
    localStorage.setItem("chatMessage", JSON.stringify(message));
  },[message]);

  const sendMessage = (text)=>{
    if(!selectedUser || text.trim() === "") return;


    const newMessage = {
      id:Date.now(),
      text:text,
      isMine:true,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }

    setMessage({...message,
      [selectedUser.name]:[...(message[selectedUser.name] || []),
      newMessage]});
  };


  const addUser = (name) => {
    if (name.trim() === "") return;

    const currentTime = new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
    const newUser = {
      id: Date.now(),
      name: name,
      lastMsg: "New contact",
      time:currentTime
    };
    setUser([...users, newUser]);
  }

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar users={users} addUser={addUser} setSelectedUser={setSelectedUser} selectedUser={selectedUser}></Sidebar>
      <ChatArea selectedUser={selectedUser} sendMessage={sendMessage} message={message}></ChatArea>
    </div>
  );
}

export default App;
