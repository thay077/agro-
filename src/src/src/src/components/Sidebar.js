import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ setLogged }) {
  return (
    <div className="sidebar">
      <div>
        <h2>ATSM</h2>
        <Link to="/">Dashboard</Link>
        <Link to="/estoque">Estoque</Link>
        <Link to="/vendas">Vendas</Link>
        <Link to="/clientes">Clientes</Link>
        <Link to="/fornecedores">Fornecedores</Link>
      </div>
      <button style={{ background: "#c0392b", color: "#fff", margin: 10, border: "none", padding: 10, cursor: "pointer" }}
        onClick={() => setLogged(false)}>Sair</button>
    </div>
  );
}
