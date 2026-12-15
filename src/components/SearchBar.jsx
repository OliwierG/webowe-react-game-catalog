import {useRef} from 'react'
import GameCard from "./GameCard.jsx";

function SearchBar({ searchText, onSearchChange }) {
  const searchBarRef = useRef(null)

  function onSearchChange() {
    console.log("Value: " + searchBarRef.current.value)
  }

  return (
    <div className="search-bar mb-4">
      <input
        ref={searchBarRef}
        type="text"
        className="form-control search-input"
        placeholder="Szukaj gry po tytule"
        value={searchText}
        onChange={onSearchChange}
      />
    </div>
  );
}

export default SearchBar;