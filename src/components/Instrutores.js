import { useState } from "react";
import api from "../services/api";

const Instrutores = () => {
  const [instrutores, setInstrutores] = useState([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function registrarInstrutor(e) {
    e.preventDefault();

    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      const resposta = await api.post("/auth/register", {
        nome,
        email,
        senha,
        role: "instrutor",
      });

      // Adicionar à lista local
      setInstrutores([...instrutores, resposta.data.user]);

      limpar();
      alert("Instrutor cadastrado com sucesso!");
    } catch (error) {
      console.log("Erro ao registrar instrutor:", error);
      const msg = error.response?.data?.message || "Erro ao cadastrar instrutor";
      alert(msg);
    }
  }

  function limpar() {
    setNome("");
    setEmail("");
    setSenha("");
  }

  function removerDaLista(id) {
    if (!window.confirm("Remover instrutor da lista?")) return;
    setInstrutores(instrutores.filter((i) => i.id !== id));
  }

  return (
    <div className="main-content fade-in">
      <div className="page-header">
        <h1>👨‍🏫 Cadastrar Instrutores</h1>
        <p className="subtitle">Cadastre novos instrutores no sistema</p>
      </div>

      <form onSubmit={registrarInstrutor} className="form-container">
        <div className="form-group">
          <input
            type="text"
            placeholder="Nome do instrutor"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        <div className="btn-container">
          <button type="submit" className="btn-adicionar">
            Cadastrar Instrutor
          </button>
        </div>
      </form>

      <ul className="list-container">
        {instrutores.length === 0 ? (
          <p className="lista-vazia">Nenhum instrutor cadastrado nesta sessão.</p>
        ) : (
          instrutores.map((inst) => (
            <li key={inst.id} className="card-item">
              <div className="info">
                <strong>{inst.nome}</strong>
                <br />
                📧 {inst.email}
              </div>

              <div className="btn-group">
                <button className="btn-excluir" onClick={() => removerDaLista(inst.id)}>
                  Remover
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Instrutores;
