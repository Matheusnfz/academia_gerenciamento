import { useState, useEffect } from "react";
import api from "../services/api";

function Planos() {
  const [planos, setPlanos] = useState([]);
  const [nome, setNome] = useState("");
  const [valor, setValor] = useState("");

  useEffect(() => {
    carregarPlanos();
  }, []);

  async function carregarPlanos() {
    try {
      const resposta = await api.get("/planos");
      setPlanos(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar planos:", error);
    }
  }

  async function adicionarPlano(e) {
    e.preventDefault();

    if (!nome || !valor) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await api.post("/planos", {
        nome,
        preco: Number(valor),
      });

      setNome("");
      setValor("");

      carregarPlanos();
    } catch (error) {
      console.log("Erro ao adicionar plano:", error);
      const msg = error.response?.data?.message || "Erro ao cadastrar plano";
      alert(msg);
    }
  }

  async function removerPlano(id) {
    if (!window.confirm("Deseja remover este plano?")) return;

    try {
      await api.delete(`/planos/${id}`);
      carregarPlanos();
    } catch (error) {
      console.log("Erro ao excluir plano:", error);
    }
  }

  return (
    <div className="main-content fade-in">
      <h1>Gerenciar Planos</h1>

      <form onSubmit={adicionarPlano}>
        <input
          type="text"
          placeholder="Nome do plano"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="number"
          placeholder="Valor (R$)"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
        <button type="submit">Adicionar Plano</button>
      </form>

      <ul>
        {planos.length === 0 ? (
          <p>Nenhum plano cadastrado.</p>
        ) : (
          planos.map((plano) => (
            <li key={plano._id}>
              <div>
                <strong>{plano.nome}</strong> — R$ {plano.preco}
              </div>
              <button onClick={() => removerPlano(plano._id)}>Excluir</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Planos;
