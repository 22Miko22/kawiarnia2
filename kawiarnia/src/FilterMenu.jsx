const FilterMenu = ({ selectedType, onFilterChange }) =>{
const filters = [
    { label: "Wszystko", value: "all" },
    { label: "Espresso / Gorące", value: "hot" },
    { label: "Mrożone", value: "cold" },
    { label: "Herbaty", value: "tea" },
  ];

  return (
    <div>
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};
export default FilterMenu;