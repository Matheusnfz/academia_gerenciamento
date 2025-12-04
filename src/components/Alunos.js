import { useState, useEffect } from "react";
import api from "../services/api";

function Alunos() {
  const [alunos, setAlunos] = useState([]);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    carregarAlunos();
  }, []);

  async function carregarAlunos() {
    try {
      const resposta = await api.get("/alunos");
      setAlunos(resposta.data);
    } catch (err) {
      console.log("Erro ao carregar alunos:", err);
    }
  }

  async function adicionarAluno(e) {
    e.preventDefault();

    if (!nome || !cpf) {
      alert("Preencha nome e CPF!");
      return;
    }

    try {
      await api.post("/alunos", {
        nome,
        email,
        cpf,
        telefone,
      });

      setNome("");
      setEmail("");
      setCpf("");
      setTelefone("");

      carregarAlunos();
    } catch (err) {
      console.log("Erro:", err);
      const msg = err.response?.data?.message || "Erro ao cadastrar aluno";
      alert(msg);
    }
  }

  async function removerAluno(id) {
    if (!window.confirm("Deseja excluir este aluno?")) return;

    try {
      await api.delete(`/alunos/${id}`);
      carregarAlunos();
    } catch (err) {
      console.log("Erro ao remover aluno:", err);
    }
  }

  return (
    <div className="tela-alunos">
      <div className="container-alunos">
        <h1 className="titulo-pagina">Gerenciar Alunos</h1>

        <form className="form-aluno" onSubmit={adicionarAluno}>
          <div className="inputs-linha">
            <input
              type="text"
              placeholder="Nome do aluno"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email do aluno"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="text"
              placeholder="CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
            />

            <input
              type="text"
              placeholder="Telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />

            <button type="submit" className="btn-azul">
              Adicionar
            </button>
          </div>
        </form>

        <div className="caixa-lista">
          <h2 className="subtitulo">Lista de Alunos</h2>

          <ul className="lista-alunos">
            {alunos.length === 0 ? (
              <p className="vazio">Nenhum aluno cadastrado.</p>
            ) : (
              alunos.map((aluno) => (
                <li key={aluno._id} className="card-aluno">
                  <div className="info-aluno">
                    <strong>{aluno.nome}</strong> <br />
                    <span>{aluno.email}</span> <br />
                    CPF: {aluno.cpf} <br />
                    Telefone: {aluno.telefone || "Não informado"}
                  </div>

                  <button
                    className="btn-excluir"
                    onClick={() => removerAluno(aluno._id)}
                  >
                    Excluir
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Alunos;
