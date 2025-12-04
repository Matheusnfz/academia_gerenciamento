import { useState, useEffect } from "react";
import api from "../services/api";

function Presencas() {
  const [presencas, setPresencas] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [alunoId, setAlunoId] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [tipo, setTipo] = useState("entrada");

  useEffect(() => {
    carregarPresencas();
    carregarAlunos();
  }, []);

  async function carregarPresencas() {
    try {
      const resposta = await api.get("/presencas");
      setPresencas(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar presenças:", error);
    }
  }

  async function carregarAlunos() {
    try {
      const resposta = await api.get("/alunos");
      setAlunos(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar alunos:", error);
    }
  }

  async function registrarPresenca(e) {
    e.preventDefault();

    if (!alunoId || !data) {
      alert("Selecione o aluno e a data!");
      return;
    }

    try {
      await api.post("/presencas", {
        aluno: alunoId,
        data,
        horario,
        tipo,
      });

      setAlunoId("");
      setData("");
      setHorario("");
      setTipo("entrada");

      carregarPresencas();
    } catch (error) {
      console.log("Erro ao registrar presença:", error);
      const msg = error.response?.data?.message || "Erro ao registrar presença";
      alert(msg);
    }
  }

  async function removerPresenca(id) {
    if (!window.confirm("Deseja excluir este registro?")) return;

    try {
      await api.delete(`/presencas/${id}`);
      carregarPresencas();
    } catch (error) {
      console.log("Erro ao remover:", error);
    }
  }

  return (
    <div className="main-content fade-in">
      <div className="page-header">
        <h1>📋 Presenças</h1>
        <p className="subtitle">Registre a presença dos alunos</p>
      </div>

      <form onSubmit={registrarPresenca} className="form-container">
        <div className="form-group">
          <select
            value={alunoId}
            onChange={(e) => setAlunoId(e.target.value)}
          >
            <option value="">Selecione um aluno</option>
            {alunos.map((a) => (
              <option key={a._id} value={a._id}>
                {a.nome}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
          />

          <input
            type="time"
            placeholder="Horário"
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
          />

          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="entrada">Entrada</option>
            <option value="saida">Saída</option>
          </select>

          <button type="submit" className="btn-adicionar">
            Registrar Presença
          </button>
        </div>
      </form>

      <ul className="list-container">
        {presencas.length === 0 ? (
          <p className="lista-vazia">Nenhuma presença registrada.</p>
        ) : (
          presencas.map((p) => (
            <li key={p._id} className="card-item">
              <div className="info">
                <strong>{p.aluno?.nome || "Aluno"}</strong>
                <br />
                <small>
                  📅 {p.data ? new Date(p.data).toLocaleDateString('pt-BR') : "N/A"}
                  {p.horario && ` às ${p.horario}`}
                  {" | "}
                  {p.tipo === "entrada" ? "🟢 Entrada" : "🔴 Saída"}
                </small>
              </div>

              <button
                onClick={() => removerPresenca(p._id)}
                className="btn-excluir"
              >
                Excluir
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Presencas;
