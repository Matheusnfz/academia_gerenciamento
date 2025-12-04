import { useState, useEffect } from "react";
import api from "../services/api";

const Treinos = () => {
  const [treinos, setTreinos] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [alunoId, setAlunoId] = useState("");
  const [diasSemana, setDiasSemana] = useState([]);
  const [editId, setEditId] = useState(null);

  const diasOpcoes = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

  useEffect(() => {
    carregarTreinos();
    carregarAlunos();
  }, []);

  async function carregarTreinos() {
    try {
      const resposta = await api.get("/treinos");
      setTreinos(resposta.data);
    } catch (err) {
      console.log("Erro ao carregar treinos:", err);
    }
  }

  async function carregarAlunos() {
    try {
      const resposta = await api.get("/alunos");
      setAlunos(resposta.data);
    } catch (err) {
      console.log("Erro ao carregar alunos:", err);
    }
  }

  const limpar = () => {
    setAlunoId("");
    setDiasSemana([]);
    setEditId(null);
  };

  const salvar = async (e) => {
    e.preventDefault();

    if (!alunoId) {
      return alert("Selecione um aluno!");
    }

    try {
      if (editId) {
        await api.put(`/treinos/${editId}`, { aluno: alunoId, diasSemana });
      } else {
        await api.post("/treinos", { aluno: alunoId, diasSemana });
      }
      limpar();
      carregarTreinos();
    } catch (err) {
      console.log("Erro ao salvar treino:", err);
      alert("Erro ao salvar treino");
    }
  };

  const editar = (treino) => {
    setEditId(treino._id);
    setAlunoId(treino.aluno?._id || "");
    setDiasSemana(treino.diasSemana || []);
  };

  const excluir = async (id) => {
    if (window.confirm("Excluir treino?")) {
      try {
        await api.delete(`/treinos/${id}`);
        carregarTreinos();
      } catch (err) {
        console.log("Erro ao excluir:", err);
      }
    }
  };

  const toggleDia = (dia) => {
    if (diasSemana.includes(dia)) {
      setDiasSemana(diasSemana.filter(d => d !== dia));
    } else {
      setDiasSemana([...diasSemana, dia]);
    }
  };

  return (
    <div className="main-content fade-in">
      <h2>🏋️ Gerenciar Treinos</h2>

      <form onSubmit={salvar} className="form-container">
        <select value={alunoId} onChange={(e) => setAlunoId(e.target.value)}>
          <option value="">Selecione um aluno</option>
          {alunos.map((a) => (
            <option key={a._id} value={a._id}>{a.nome}</option>
          ))}
        </select>

        <div className="dias-semana">
          <label>Dias da semana:</label>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "5px" }}>
            {diasOpcoes.map((dia) => (
              <label key={dia} style={{ cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={diasSemana.includes(dia)}
                  onChange={() => toggleDia(dia)}
                />{" "}
                {dia}
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-adicionar">
          {editId ? "Salvar Alterações" : "Adicionar Treino"}
        </button>
      </form>

      <ul className="list-container">
        {treinos.length === 0 && <p className="lista-vazia">Nenhum treino cadastrado.</p>}

        {treinos.map((t) => (
          <li key={t._id} className="card-item">
            <div className="info">
              <strong>{t.aluno?.nome || "Aluno"}</strong>
              <br />
              Dias: {t.diasSemana?.join(", ") || "Não definido"}
            </div>

            <div className="btn-group">
              <button className="btn-editar" onClick={() => editar(t)}>
                Editar
              </button>
              <button className="btn-excluir" onClick={() => excluir(t._id)}>
                Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Treinos;
