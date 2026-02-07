import AuthPanel from "./components/AuthPanel";
import Leaderboard from "./components/Leaderboard";
import GamePanel from "./features/GamePanel";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <header className="hero card">
        <div>
          <p className="eyebrow">Sudoku Web + Mobile ready</p>
          <h1>Production-ready Sudoku</h1>
          <p>Offline-first play, background sync, Socket.io hooks, and leaderboard-ready backend.</p>
        </div>
        <div className="hero-actions">
          <a className="primary" href="#play">Start</a>
          <a className="ghost" href="https://github.com" target="_blank" rel="noreferrer">Docs (placeholder)</a>
        </div>
      </header>

      <main className="grid-layout" id="play">
        <section className="main-col">
          <GamePanel />
        </section>
        <section className="side-col">
          <Leaderboard />
          <AuthPanel />
        </section>
      </main>
    </div>
  );
}

export default App;
