import {useRef} from 'react'

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  const szczegoly = useRef(null)



  function wyswietlSzczegoly() {
    szczegoly.current.innerHTML = 
    "Gatunek: " + game.genre + "</br>" + 
    "Rok wydania: " + game.year + "</br>" + 
    "Ocena: " + game.rating
  }


  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <p>{game.price}zł</p>
        <p>{game.description}</p>
        <img src={game.image} alt="placeholder" />
        <button className="btn btn-primary" onClick={wyswietlSzczegoly}>Szczegóły</button>
        <p ref={szczegoly}>test</p>

      </div>
    </div>
  );
}

export default GameCard;