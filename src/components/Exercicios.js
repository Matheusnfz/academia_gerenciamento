import { useState, useEffect } from "react";
import api from "../services/api";

function Exercicios() {
  const [exercicios, setExercicios] = useState([]);
  const [nome, setNome] = useState("");
  const [grupoMuscular, setGrupoMuscular] = useState("");
  const [descricao, setDescricao] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    carregarExercicios();
  }, []);

  async function carregarExercicios() {
    try {
      const resposta = await api.get("/exercicios");
      setExercicios(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar exercícios:", error);
    }
  }

  async function salvarExercicio(e) {
    e.preventDefault();

    if (!nome) {
      alert("Informe o nome do exercício!");
      return;
    }

    try {
      if (editId) {
        await api.put(`/exercicios/${editId}`, { nome, grupoMuscular, descricao });
      } else {
        await api.post("/exercicios", { nome, grupoMuscular, descricao });
      }

      limpar();
      carregarExercicios();
    } catch (error) {
      console.log("Erro ao salvar exercício:", error);
      const msg = error.response?.data?.message || "Erro ao salvar exercício";
      alert(msg);
    }
  }

  function editar(exercicio) {
    setEditId(exercicio._id);
    setNome(exercicio.nome);
    setGrupoMuscular(exercicio.grupoMuscular || "");
    setDescricao(exercicio.descricao || "");
  }

  async function removerExercicio(id) {
    if (!window.confirm("Deseja excluir este exercício?")) return;

    try {
      await api.delete(`/exercicios/${id}`);
      carregarExercicios();
    } catch (error) {
      console.log("Erro ao remover:", error);
    }
  }

  function limpar() {
    setNome("");
    setGrupoMuscular("");
    setDescricao("");
    setEditId(null);
  }

  return (
    <div className="main-content fade-in">
      <div className="page-header">
        <h1>💪 Exercícios</h1>
        <p className="subtitle">Cadastre os exercícios da academia</p>
      </div>

      <form onSubmit={salvarExercicio} className="form-container">
        <div className="form-group">
          <input
            type="text"
            placeholder="Nome do exercício"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="text"
            placeholder="Grupo muscular (ex: Peito, Costas)"
            value={grupoMuscular}
            onChange={(e) => setGrupoMuscular(e.target.value)}
          />

          <input
            type="text"
            placeholder="Descrição (opcional)"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />

          <button type="submit" className="btn-adicionar">
            {editId ? "Salvar Alterações" : "Adicionar Exercício"}
          </button>
        </div>
      </form>

      <ul className="list-container">
        {exercicios.length === 0 ? (
          <p className="lista-vazia">Nenhum exercício cadastrado.</p>
        ) : (
          exercicios.map((ex) => (
            <li key={ex._id} className="card-item">
              <div className="info">
                <strong>{ex.nome}</strong>
                <br />
                <small>Grupo: {ex.grupoMuscular || "N/A"}</small>
                {ex.descricao && <><br /><small>{ex.descricao}</small></>}
              </div>

              <div className="btn-group">
                <button className="btn-editar" onClick={() => editar(ex)}>
                  Editar
                </button>
                <button className="btn-excluir" onClick={() => removerExercicio(ex._id)}>
                  Excluir
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Exercicios;
