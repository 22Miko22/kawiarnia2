import CoffeCard from "./CoffeeCard";

// function CoffeList({name, price, description, nowosc}) {
function CoffeList({ list }) {
  return (
    
    <div>
      {list.map((coffee) => (
        // <div
        //   key={coffee.id}
        // >
        //   <div>
        //     <h2>{coffee.name}</h2>
        //     <span>{coffee.price} zł</span>
        //   </div>

        //   <p>{coffee.description}</p>

        //   {coffee.nowosc && (
        //     <span>
        //        Nowość
        //     </span>
        //   )}
        // </div>

        <CoffeCard name={coffee.name} />
      ))}
    </div>
  );
}
export default CoffeList;

