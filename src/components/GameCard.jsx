import {useRef} from 'react'

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  const szczegoly = useRef(null)



  function wyswietlSzczegoly() {
    if(szczegoly.current.innerHTML == ""){
      szczegoly.current.innerHTML = 
      "Gatunek: " + game.genre + "</br>" + 
      "Rok wydania: " + game.year + "</br>" + 
      "Ocena: " + game.rating
    }else{
      szczegoly.current.innerHTML = ""
    }
  }


  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <p>{game.price}zł</p>
        <p>{game.description}</p>
        <div className = "row">
          <div className = "col-6">
            <img src={game.image} alt="placeholder"  width = "150" height = "200"/>
          </div>
          <div className = "col-6 szczegoly">
            <button className="btn btn-primary" onClick={wyswietlSzczegoly}>Szczegóły</button>
            <p ref={szczegoly} margin = "20"></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameCard;