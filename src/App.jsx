import React, { useState } from "react";
import Login from "./Components/Login";
import Register from "./Components/Register";
import User from "./Components/User";
import Admin from "./Components/Admin";

const App = () => {
  const [page, setPage] = useState("login"); 
  const [userData, setUserData] = useState(null);

  const handleLogin = (user) => {
    setUserData(user);

    // Redirect based on role
    if (user.role === "admin") {
      setPage("admin");
    } else {
      setPage("user");
    }
  };

  return (
    <>
      {page === "login" && (
        <Login 
          onLogin={handleLogin} 
          setPage={setPage} 
        />
      )}

      {page === "register" && (
        <Register setPage={setPage} />
      )}

      {page === "user" && (
        <User user={userData} setPage={setPage} />
      )}

      {page === "admin" && (
        <Admin admin={userData} setPage={setPage} />
      )}
    </>
  );
};

export default App;
