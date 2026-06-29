import { useEffect, useState } from "react";

interface Livro {
  id: number;
  titulo: string;
  autor: string;
  disponivel: boolean;
  totalEmprestimos: number;
}

function App() {
  const [aba, setAba] = useState<"listar" | "cadastrar" | "disponiveis" | "emprestados" | "maisemprestado">("listar");
  const [livros, setLivros] = useState<Livro[]>([]);
  const [maisEmprestado, setMaisEmprestado] = useState<Livro | null>(null);
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");

  const API_URL = "http://localhost:5049/api/livro";

  useEffect(() => {
    if (aba === "listar") {
      fetch(`${API_URL}/listar`).then(res => res.json()).then(data => setLivros(data)).catch(() => setLivros([]));
    } else if (aba === "disponiveis") {
      fetch(`${API_URL}/disponiveis`).then(res => res.json()).then(data => setLivros(data)).catch(() => setLivros([]));
    } else if (aba === "emprestados") {
      fetch(`${API_URL}/emprestados`).then(res => res.json()).then(data => setLivros(data)).catch(() => setLivros([]));
    } else if (aba === "maisemprestado") {
      fetch(`${API_URL}/maisemprestado`).then(res => res.json()).then(data => setMaisEmprestado(data)).catch(() => setMaisEmprestado(null));
    }
  }, [aba]);

  const lidarComCadastro = (e: React.FormEvent) => {
    e.preventDefault();
    fetch(`${API_URL}/cadastrar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, autor })
    }).then(() => {
      setTitulo("");
      setAutor("");
      alert("Livro cadastrado com sucesso!");
      setAba("listar");
    });
  };

  const realizarEmprestimo = (id: number) => {
    fetch(`${API_URL}/emprestar/${id}`, { method: "PUT" }).then(() => {
      alert("Empréstimo registrado com sucesso!");
      setAba("listar");
    });
  };

  const realizarDevolucao = (id: number) => {
    fetch(`${API_URL}/devolver/${id}`, { method: "PUT" }).then(() => {
      alert("Devolução concluída com sucesso!");
      setAba("listar");
    });
  };

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif", maxWidth: "900px", margin: "0 auto" }}>
      <h1>📚 Painel de Gerenciamento da Biblioteca</h1>
      
      <nav style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <button onClick={() => setAba("listar")}>Listar Tudo</button>
        <button onClick={() => setAba("cadastrar")}>Cadastrar Novo</button>
        <button onClick={() => setAba("disponiveis")}>Disponíveis (Empréstimo)</button>
        <button onClick={() => setAba("emprestados")}>Emprestados (Devolução)</button>
        <button onClick={() => setAba("maisemprestado")}>Mais Emprestado</button>
      </nav>
      <hr />

      {aba === "listar" && (
        <div>
          <h2>Todos os Livros Cadastrados</h2>
          <table border={1} cellPadding={10} style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr><th>ID</th><th>Título</th><th>Autor</th><th>Status</th><th>Total Empréstimos</th></tr>
            </thead>
            <tbody>
              {livros.map(l => (
                <tr key={l.id}>
                  <td>{l.id}</td><td>{l.titulo}</td><td>{l.autor}</td>
                  <td>{l.disponivel ? "🟢 Disponível" : "🔴 Emprestado"}</td><td>{l.totalEmprestimos} vez(es)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {aba === "cadastrar" && (
        <div>
          <h2>Cadastrar Novo Livro</h2>
          <form onSubmit={lidarComCadastro} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
            <input type="text" placeholder="Título do Livro" value={titulo} onChange={e => setTitulo(e.target.value)} required style={{padding: "8px"}} />
            <input type="text" placeholder="Autor" value={autor} onChange={e => setAutor(e.target.value)} required style={{padding: "8px"}} />
            <button type="submit" style={{padding: "10px", background: "green", color: "white", border: "none", cursor: "pointer"}}>Salvar Registro</button>
          </form>
        </div>
      )}

      {aba === "disponiveis" && (
        <div>
          <h2>Livros Disponíveis para Empréstimo</h2>
          <table border={1} cellPadding={10} style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr><th>Título</th><th>Autor</th><th>Histórico de Empréstimos</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {livros.map(l => (
                <tr key={l.id}>
                  <td>{l.titulo}</td><td>{l.autor}</td><td>{l.totalEmprestimos}</td>
                  <td><button onClick={() => realizarEmprestimo(l.id)} style={{background: "#2563eb", color: "white", border: "none", padding: "5px 10px", cursor: "pointer"}}>Realizar Empréstimo</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {aba === "emprestados" && (
        <div>
          <h2>Livros Atualmente Emprestados</h2>
          <table border={1} cellPadding={10} style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr><th>Título</th><th>Autor</th><th>Histórico de Empréstimos</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {livros.map(l => (
                <tr key={l.id}>
                  <td>{l.titulo}</td><td>{l.autor}</td><td>{l.totalEmprestimos}</td>
                  <td><button onClick={() => realizarDevolucao(l.id)} style={{background: "#dc2626", color: "white", border: "none", padding: "5px 10px", cursor: "pointer"}}>Registrar Devolução</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {aba === "maisemprestado" && (
        <div>
          <h2>🏆 Livro com Maior Volume de Empréstimos</h2>
          {maisEmprestado ? (
            <div style={{ padding: "20px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "8px" }}>
              <h3>{maisEmprestado.titulo}</h3>
              <p><strong>Autor:</strong> {maisEmprestado.autor}</p>
              <p><strong>Total de Retiradas:</strong> {maisEmprestado.totalEmprestimos} vez(es)</p>
            </div>
          ) : (
            <p>Nenhum empréstimo computado no sistema até o momento.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;