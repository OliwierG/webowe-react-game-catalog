import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import {useState} from 'react'

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  const [stan, setStan] = useState(null)
  const [SEARCH_TEXT, setSEARCH_TEXT] = useState("")

  var searchText = ""
  var filtr = []
  function onSearchChange(searchText) {
    //filtr = games.filter(game =>
    //  game.title.includes(SEARCH_TEXT)
    //);

    setSEARCH_TEXT(searchText)
    console.log("Przekazuje: " + SEARCH_TEXT)
    console.log("filtr: " + filtr)
  }

  filtr = games.filter(game =>
      game.title.includes(SEARCH_TEXT)
    );


  return (
    <div className="game-catalog">
      <SearchBar searchText={SEARCH_TEXT} onSearchChange={onSearchChange} />
      <div className="row game-list">
          <h2>Gry</h2>

            {filtr.map(game => (
              <div key={game.id}>
                <GameCard game={game}/>
              </div>
            ))}


            {games.map(game => (
              <div key={game.id} className="col-12 col-md-6 col-lg-4">
                <GameCard game={game}/>
              </div>
            ))}

      </div>
    </div>
  );
}

export default GameCatalog;