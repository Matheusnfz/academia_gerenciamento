import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";
import Alunos from "./components/Alunos";
import Planos from "./components/Planos";
import Treinos from "./components/Treinos";
import Instrutores from "./components/Instrutores";
import Matriculas from "./components/Matriculas";
import Financeiro from "./components/Financeiro";
import Exercicios from "./components/Exercicios";
import Presencas from "./components/Presencas";
import Relatorios from "./components/Relatorios";
import "./styles.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (tokenData, userData) => {
    localStorage.setItem("token", tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
    setToken(tokenData);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  if (!token) return <Login onLogin={handleLogin} />;

  return (
    <Router>
      <Sidebar onLogout={handleLogout} usuario={user?.nome || "Usuário"} />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/alunos" />} />
          <Route path="/alunos" element={<Alunos />} />
          <Route path="/planos" element={<Planos />} />
          <Route path="/treinos" element={<Treinos />} />
          <Route path="/instrutores" element={<Instrutores />} />
          <Route path="/matriculas" element={<Matriculas />} />
          <Route path="/financeiro" element={<Financeiro />} />
          <Route path="/exercicios" element={<Exercicios />} />
          <Route path="/presencas" element={<Presencas />} />
          <Route path="/relatorios" element={<Relatorios />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
