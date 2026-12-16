import { Sidebar } from "./Components/Sidebar";
import { ChatArea } from "./Components/Chatarea";
import { useState } from "react";
import { useEffect } from "react";

function App() {

  const [users, setUser] = useState(() => {
    const saved = localStorage.getItem("chatUsers");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem("chatUsers", JSON.stringify(users))
  },[users]);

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
      <Sidebar users={users} addUser={addUser}></Sidebar>
      <ChatArea></ChatArea>
    </div>
  );
}

export default App;
