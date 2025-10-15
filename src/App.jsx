// App.jsx
import React, { useState } from "react";
import UserForm from "./components/UserForm";
import PreviewCard from "./components/PreviewCard";
import "./App.css";

function App() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });

  return (
    <div className="container">
      <UserForm onChange={setUserData} />
      <PreviewCard userData={userData} />
    </div>
  );
}

export default App;
