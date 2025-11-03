import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
    if (user === "admin" && pass === "1234") onLogin();
    else alert("Usuário ou senha incorretos!");
  };

  return (
    <div className="login-page">
      <div className="card" style={{ maxWidth: 400, margin: "100px auto", textAlign: "center" }}>
        <h2>AgroTech Store Manager</h2>
        <input placeholder="Usuário" onChange={e => setUser(e.target.value)} />
        <input type="password" placeholder="Senha" onChange={e => setPass(e.target.value)} />
        <button onClick={handleLogin}>Entrar</button>
      </div>
    </div>
  );
}
