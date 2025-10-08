import CoffeeCard from "./CoffeeCard";

function CoffeCard({name, price, description, nowosc}) {
  

  return (
    <div className="coffe-card">
      <h2>{name}</h2>
      <p>Cena: {price} $</p>
      <p>Opis: {description}</p>
      {nowosc && <span className="new-badge">Nowość!</span>}
      <button>Zamów</button>
    </div>
  );
}

export default CoffeCard;
