import { useState, useEffect } from "react";
import api from "../services/api";

function Financeiro() {
  const [pagamentos, setPagamentos] = useState([]);
  const [matriculas, setMatriculas] = useState([]);
  const [matriculaId, setMatriculaId] = useState("");
  const [valor, setValor] = useState("");
  const [metodo, setMetodo] = useState("pix");
  const [dataPagamento, setDataPagamento] = useState("");

  useEffect(() => {
    carregarPagamentos();
    carregarMatriculas();
  }, []);

  async function carregarPagamentos() {
    try {
      const resposta = await api.get("/pagamentos");
      setPagamentos(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar pagamentos:", error);
    }
  }

  async function carregarMatriculas() {
    try {
      const resposta = await api.get("/matriculas");
      setMatriculas(resposta.data);
    } catch (error) {
      console.log("Erro ao carregar matrículas:", error);
    }
  }

  async function adicionarPagamento(e) {
    e.preventDefault();

    if (!matriculaId || !valor || !dataPagamento) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await api.post("/pagamentos", {
        matricula: matriculaId,
        valor: Number(valor),
        metodo,
        dataPagamento,
      });

      setMatriculaId("");
      setValor("");
      setMetodo("pix");
      setDataPagamento("");

      carregarPagamentos();
    } catch (error) {
      console.log("Erro ao adicionar pagamento:", error);
      const msg = error.response?.data?.message || "Erro ao registrar pagamento";
      alert(msg);
    }
  }

  async function removerPagamento(id) {
    if (!window.confirm("Deseja excluir este pagamento?")) return;

    try {
      await api.delete(`/pagamentos/${id}`);
      carregarPagamentos();
    } catch (error) {
      console.log("Erro ao remover:", error);
    }
  }

  const total = pagamentos.reduce((acc, p) => acc + Number(p.valor || 0), 0);

  return (
    <div className="main-content fade-in">
      <div className="page-header">
        <h1>💰 Controle Financeiro</h1>
        <p className="subtitle">Registre e visualize os pagamentos</p>
      </div>

      <form onSubmit={adicionarPagamento} className="form-container">
        <div className="form-group">
          <select
            value={matriculaId}
            onChange={(e) => setMatriculaId(e.target.value)}
          >
            <option value="">Selecione uma matrícula</option>
            {matriculas.map((m) => (
              <option key={m._id} value={m._id}>
                {m.aluno?.nome || "Aluno"} - {m.plano?.nome || "Plano"}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Valor (R$)"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />

          <select value={metodo} onChange={(e) => setMetodo(e.target.value)}>
            <option value="pix">PIX</option>
            <option value="cartao">Cartão</option>
            <option value="dinheiro">Dinheiro</option>
            <option value="transferencia">Transferência</option>
          </select>

          <input
            type="date"
            value={dataPagamento}
            onChange={(e) => setDataPagamento(e.target.value)}
          />

          <button type="submit" className="btn-adicionar">
            Registrar Pagamento
          </button>
        </div>
      </form>

      <div className="financeiro-total">
        <h2>Total: <span>R$ {total.toFixed(2)}</span></h2>
      </div>

      <ul className="list-container">
        {pagamentos.length === 0 ? (
          <p className="lista-vazia">Nenhum pagamento registrado ainda.</p>
        ) : (
          pagamentos.map((p) => (
            <li key={p._id} className="card-item">
              <div className="info">
                <strong>{p.matricula?.aluno?.nome || "Aluno"}</strong>
                <span> - R$ {Number(p.valor || 0).toFixed(2)}</span>
                <br />
                <small>
                  Método: {p.metodo || "N/A"} | Data: {p.dataPagamento ? new Date(p.dataPagamento).toLocaleDateString('pt-BR') : "N/A"}
                </small>
              </div>

              <button
                onClick={() => removerPagamento(p._id)}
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

export default Financeiro;
