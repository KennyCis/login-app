import { useState } from "react";
import Register from "./Register";
import Login from "./Login";

function App() {
  const [activeForm, setActiveForm] = useState("register");

  return (
    <div className="container">
      <div className="tabs">
        <button 
          className={activeForm === "register" ? "active" : ""}
          onClick={() => setActiveForm("register")}
        >
          Register
        </button>

        <button 
          className={activeForm === "login" ? "active" : ""}
          onClick={() => setActiveForm("login")}
        >
          Login
        </button>
      </div>

      {activeForm === "register" && <Register />}
      {activeForm === "login" && <Login />}
    </div>
  );
}

export default App;

