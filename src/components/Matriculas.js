import { useState, useEffect } from "react";
import api from "../services/api";

function Matriculas() {
  const [matriculas, setMatriculas] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [planos, setPlanos] = useState([]);
  const [alunoId, setAlunoId] = useState("");
  const [planoId, setPlanoId] = useState("");
  const [dataInicio, setDataInicio] = useState("");

  useEffect(() => {
    carregarMatriculas();
    carregarAlunos();
    carregarPlanos();
  }, []);

  async function carregarMatriculas() {
    try {
      const resposta = await api.get("/matriculas");
      setMatriculas(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar matrículas:", error);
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

  async function carregarPlanos() {
    try {
      const resposta = await api.get("/planos");
      setPlanos(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar planos:", error);
    }
  }

  async function adicionarMatricula(e) {
    e.preventDefault();

    if (!alunoId || !planoId || !dataInicio) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await api.post("/matriculas", {
        aluno: alunoId,
        plano: planoId,
        dataInicio,
      });

      setAlunoId("");
      setPlanoId("");
      setDataInicio("");

      carregarMatriculas();
    } catch (error) {
      console.log("Erro ao adicionar matrícula:", error);
      const msg = error.response?.data?.message || "Erro ao criar matrícula";
      alert(msg);
    }
  }

  async function removerMatricula(id) {
    if (!window.confirm("Deseja excluir esta matrícula?")) return;

    try {
      await api.delete(`/matriculas/${id}`);
      carregarMatriculas();
    } catch (error) {
      console.log("Erro ao remover:", error);
    }
  }

  return (
    <div className="main-content fade-in">
      <div className="page-header">
        <h1>📝 Matrículas</h1>
        <p className="subtitle">Vincule alunos aos planos</p>
      </div>

      <form onSubmit={adicionarMatricula} className="form-container">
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

          <select
            value={planoId}
            onChange={(e) => setPlanoId(e.target.value)}
          >
            <option value="">Selecione um plano</option>
            {planos.map((p) => (
              <option key={p._id} value={p._id}>
                {p.nome} - R$ {p.preco}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dataInicio}
            onChange={(e) => setDataInicio(e.target.value)}
          />

          <button type="submit" className="btn-adicionar">
            Criar Matrícula
          </button>
        </div>
      </form>

      <ul className="list-container">
        {matriculas.length === 0 ? (
          <p className="lista-vazia">Nenhuma matrícula cadastrada.</p>
        ) : (
          matriculas.map((m) => (
            <li key={m._id} className="card-item">
              <div className="info">
                <strong>{m.aluno?.nome || "Aluno"}</strong>
                <br />
                Plano: {m.plano?.nome || "N/A"} - R$ {m.plano?.preco || 0}
                <br />
                <small>
                  Início: {m.dataInicio ? new Date(m.dataInicio).toLocaleDateString('pt-BR') : "N/A"}
                  {" | "}
                  Status: {m.ativo ? "✅ Ativo" : "❌ Inativo"}
                </small>
              </div>

              <button
                onClick={() => removerMatricula(m._id)}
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

export default Matriculas;
