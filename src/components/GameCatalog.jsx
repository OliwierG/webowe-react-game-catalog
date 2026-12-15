import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import {useState} from 'react'

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  const [stan, setStan] = useState(null)


{/*filtr tylko na tytul Hades
  const filtr = games.filter(game =>
    game.title === 'Hades'
  );
*/}

  return (
    <div className="game-catalog">
      <SearchBar />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          <h2>Gry</h2>

{/*test na wyswietlanie filtra
            {filtr.map(game => (
              <div key={game.id}>
                <GameCard game={game}/>
              </div>
            ))}
*/}

            {games.map(game => (
              <div key={game.id}>
                <GameCard game={game}/>
              </div>
            ))}

        </div>
      </div>
    </div>
  );
}

export default GameCatalog;