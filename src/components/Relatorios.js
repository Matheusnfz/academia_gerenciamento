import { useEffect, useState } from "react";
import api from "../services/api";

const Relatorios = () => {
  const [alunos, setAlunos] = useState(0);
  const [planos, setPlanos] = useState(0);
  const [treinos, setTreinos] = useState(0);
  const [pagamentos, setPagamentos] = useState(0);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {
      const [resAlunos, resPlanos, resTreinos, resPagamentos] =
        await Promise.all([
          api.get("/alunos"),
          api.get("/planos"),
          api.get("/treinos"),
          api.get("/pagamentos"),
        ]);

      setAlunos(resAlunos.data?.length || 0);
      setPlanos(resPlanos.data?.length || 0);
      setTreinos(resTreinos.data?.length || 0);
      setPagamentos(resPagamentos.data?.length || 0);

    } catch (error) {
      console.log("Erro ao carregar relatórios:", error);
    }
  }

  return (
    <div className="main-content fade-in">
      <h2>📊 Relatórios Gerais</h2>

      <div className="relatorios-cards" style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "20px" }}>
        <div className="card-relatorio" style={{ background: "#1e1e2e", padding: "20px", borderRadius: "10px", minWidth: "200px" }}>
          <h3>👥 Alunos</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{alunos}</p>
        </div>

        <div className="card-relatorio" style={{ background: "#1e1e2e", padding: "20px", borderRadius: "10px", minWidth: "200px" }}>
          <h3>📋 Planos</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{planos}</p>
        </div>

        <div className="card-relatorio" style={{ background: "#1e1e2e", padding: "20px", borderRadius: "10px", minWidth: "200px" }}>
          <h3>🏋️ Treinos</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{treinos}</p>
        </div>

        <div className="card-relatorio" style={{ background: "#1e1e2e", padding: "20px", borderRadius: "10px", minWidth: "200px" }}>
          <h3>💰 Pagamentos</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{pagamentos}</p>
        </div>
      </div>
    </div>
  );
};

export default Relatorios;
