"use client"


// En la page: Añadir el cliente(Check) 0-|-< -- relajado 
// Usa el useState para guardar el array 0-/-< -- parchado 
// usa el effect para llamar a la API 0-(-< -- No recordaba - Honestamente la saque de otro lado (Perdon)
// Renderizar 0-|-< -- relajado
// Mostrar un h1 0-)-< -- Easy B) @Jhonda 


import { useEffect, useState } from "react";
import CharacterList from "./components/CharactherList";

export default function Home() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    async function fetchCharacters() {
      try {
        const response = await fetch("https://rickandmortyapi.com/api/character");
        const data = await response.json();

        setCharacters(data.results ?? []);
      } catch (error) {
        console.error("Error al cargar los personajes:", error);
      }
    }

    fetchCharacters()
  }, [])
  console.log(characters)

  return (
    <main className="px-6 py-10">
      <section className="mx-auto max-w-6xl space-y-8 ">
        <h2 className=" text-3xl font-bold ">Personajes Ricky and Jhonda :D</h2>
        <CharacterList characters={characters} />
      </section>
      
    </main>
    
  )
}
