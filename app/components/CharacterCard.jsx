
import Image from "next/image";


export default function CharacterCard({ id, name, status, species, image }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-4 ">
      <Image
        src={image}
        alt={name}
        width={300}
        height={300}
        
        className="mx-auto rounded-xl object-cover"
      />

      <div className="mt-4 space-y-2">
        <h2 className="text-xl font-semibold text-white">{name}</h2>
        <p className="text-sm text-zinc-300">
          <span className="font-medium ">Estado:</span> {status}
        </p>
        <p className="text-sm text-zinc-300">
          <span className="font-medium ">Especie:</span> {species}
        </p>
        <span className="text-xs text-zinc-500">ID: {id}</span>
        
      </div>
    </article>
  );
}
