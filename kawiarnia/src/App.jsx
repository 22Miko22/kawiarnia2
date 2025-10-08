import './App.css';
import CoffeeList from './CoffeeList';
import CoffeeCard from './CoffeeCard';
import { useState } from 'react';

const menuKawiarni = [
  { id: 1, name: "Espresso", price: 5, description: "Mocna kawa bez mleka", nowosc: false, type: "hot" },
  { id: 2, name: "Cappuccino", price: 10, description: "Kawa z mlekiem i pianką", nowosc: false, type: "hot" },
  { id: 3, name: "ICE-Latte", price: 9, description: "Kawa z dużą ilością mleka", nowosc: false, type: "cold" },
  { id: 4, name: "Matcha", price: 12, description: "Kawa z czekoladą i mlekiem", nowosc: true, type: "tea" },
  { id: 5, name: "Americano", price: 6, description: "Rozcieńczone espresso", nowosc: true, type: "hot" },
  { id: 6, name: "RAF on kokos milk", price: 15, description: "Kawa kraftowa na kokosowym mleku", nowosc: true, type: "hot" },
  { id: 7, name: "Kakao with marshmallow", price: 15, description: "Kakao o różnych smakach", nowosc: false, type: "hot" },
  { id: 8, name: "Herbata", price: 5, description: "Herbata o różnych smakach", nowosc: false, type: "tea" },
  { id: 9, name: "Kawa mrożona", price: 12, description: "Kawa z lodem i bitą śmietaną", nowosc: true, type: "cold" },
  { id: 10, name: "Balerina-Cappucino", price: 12, description: "Bardzo gorąca kawa", nowosc: true, type: "hot" },
];

function App() {
  const [selectedType, setSelectedType] = useState("all");
  const filteredMenu =
    selectedType === "all"
      ? menuKawiarni
      : menuKawiarni.filter((item) => item.type === selectedType);
  return (
    <>

      <h1>Menu Kawiarni</h1>
      <CoffeeList list={menuKawiarni} />
    </>)
}

export default App
