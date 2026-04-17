import React from "react";

export default function Projetos() {
  const listaProjetos = [
    { id: 1, nome: "SGET - Gestão Estratégica", desc: "Focado em Engenharia de Software: modelagem UML completa e levantamento detalhado de requisitos funcionais para gestão de escalas." },
    { id: 2, nome: "Interface de Escalas", desc: "Desenvolvimento Front-end de um sistema para registro de escalas, utilizando HTML5 e CSS3 com foco em design responsivo." },
    { id: 3, nome: "Controle de Jornada Digital", desc: "Aplicação web para registro de ponto, explorando o uso de seletores avançados CSS e estruturação semântica de dados." }
  ];

  return (
    <section className="projetos-container">
      <h2>Meus Projetos</h2>
      <div className="grid">
        {listaProjetos.map((proj) => (
          <div key={proj.id} className="card">
            <h3>{proj.nome}</h3>
            <p>{proj.desc}</p>
            <a href="#">Ver no GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
}
