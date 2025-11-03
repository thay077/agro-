import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Estoque from "./components/Estoque";
import Vendas from "./components/Vendas";
import Clientes from "./components/Clientes";
import Fornecedores from "./components/Fornecedores";
import Login from "./components/Login";

export default function App() {
  const [logged, setLogged] = useState(false);

  return (
    <Router>
      {logged ? (
        <div className="app-container">
          <Sidebar setLogged={setLogged} />
          <div className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/estoque" element={<Estoque />} />
              <Route path="/vendas" element={<Vendas />} />
              <Route path="/clientes" element={<Clientes />} />
              <Route path="/fornecedores" element={<Fornecedores />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Login onLogin={() => setLogged(true)} />
      )}
    </Router>
  );
}
