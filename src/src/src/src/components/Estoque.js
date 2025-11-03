import React from "react";

export default function Estoque() {
  const produtos = [
    { nome: "Ração Premium", qtd: 80 },
    { nome: "Adubo Orgânico", qtd: 45 },
    { nome: "Sementes de Milho", qtd: 60 }
  ];

  return (
    <div>
      <h2>Controle de Estoque</h2>
      {produtos.map((p, i) => (
        <div key={i} className="card">{p.nome} — {p.qtd} unidades</div>
      ))}
    </div>
  );
}
