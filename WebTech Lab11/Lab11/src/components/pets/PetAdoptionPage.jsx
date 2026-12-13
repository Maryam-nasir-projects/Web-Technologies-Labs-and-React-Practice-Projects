import { pets } from "../../data/pets";
import PetCard from "./PetCard";

function PetAdoptionPage() {
  const totalPets = pets.length;

  let availablePets = 0;

  for (let i = 0; i < pets.length; i++) {
    if (pets[i].adopted === false) {
      availablePets++;
    }
  }

  return (
    <section className="pet-section">
      <h2>Cat Adoption Center</h2>

      <p>Total Cats: {totalPets}</p>
      <p>Available Cats: {availablePets}</p>

      <div className="pet-list">
        {pets.length === 0 ? (
          <p>No cats available right now.</p>
        ) : (
          pets.map((pet) => (
            <PetCard
              key={pet.id}
              name={pet.name}
              age={pet.age}
              adopted={pet.adopted}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default PetAdoptionPage;
//map() — five cats ke cards banayega.
//key={pet.id} — har card ki unique key.
//Ternary — empty array ka message.
//for loop — available cats count karega.
//pets.length — total cats calculate karega.