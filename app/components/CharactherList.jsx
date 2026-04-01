import CharacterCard from "./CharacterCard";

// 0-(-< Dificil 

export default function CharacterList({ characters }) {
  return (
    <div className="grid grid-cols-4 gap-6">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          id={character.id}
          name={character.name}
          status={character.status}
          species={character.species}
          image={character.image}
           
          />
          
        ))}   
      
    </div>
    
  )
  
}
