import { moves } from "./data";
import PokeMoveCard from "./PokeMoveCard";
function PokemonMoves() {
  return (
    <ul>
      {moves.map((item) => (
        <PokeMoveCard key={item.id} {...item} />
      ))}
    </ul>
  );
}

export default PokemonMoves;
