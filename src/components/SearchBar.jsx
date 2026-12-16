import {useRef} from 'react'
import GameCard from "./GameCard.jsx";

function SearchBar({ searchText, onSearchChange }) {
  const searchBarRef = useRef("")
  
  var wartoscFiltra = searchBarRef.current.value
  console.log("Value: " + wartoscFiltra)

  return (
    <div className="search-bar mb-4">
      <input
        ref={searchBarRef}
        type="text"
        className="form-control search-input"
        placeholder="Szukaj gry po tytule"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;