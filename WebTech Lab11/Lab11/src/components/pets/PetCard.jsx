function PetCard({ name, age, adopted }) {
  return (
    <div className="pet-card">
      <h3>{name}</h3>

      <p>Age: {age}</p>

      {adopted ? (
        <span className="adopted-badge">Adopted</span>
      ) : (
        <span className="available-badge">Available</span>
      )}
    </div>
  );
}

export default PetCard;
//name, age, adopted props receive kar rahe hain.
//adopted ? ... : ... ternary condition hai.
//true ho to Adopted show hoga.
//false ho to Available show hoga.