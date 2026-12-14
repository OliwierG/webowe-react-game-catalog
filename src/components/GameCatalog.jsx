import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  function karta() {
    for(i = 0; i <= games.length; i++){
      var num_card = i
    }
    return num_card
  }

  return (
    <div className="game-catalog">
      <SearchBar />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          <GameCard game={games[0]} />
        </div>
      </div>
    </div>
  );
}

export default GameCatalog;
