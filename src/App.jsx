import GameCatalog from "./components/GameCatalog.jsx";
import GameCard from "./components/GameCard.jsx";
import SearchBar from "./components/SearchBar.jsx";
import { games } from "./data/games.js";
function App() {
  // TODO: dopracować układ strony (nagłówek, odstępy)

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">Game Catalog</h1>
      </header>

      <GameCatalog games={games} />


      {games.map(game => (
        <li key={game.id}>
          {game.title} {game.year}
        </li>
      ))}


    </div>
  );
}

export default App;