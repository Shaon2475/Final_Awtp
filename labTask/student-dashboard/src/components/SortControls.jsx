import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const options = [
  { key: "default", label: "Default" },
  { key: "name", label: "Name (A-Z)" },
  { key: "gpa", label: "GPA (High to Low)" },
];

function SortControls() {
  const { sortType, setSortType } = useContext(StudentContext);

  return (
    <div className="sort-controls">
      <span className="sort-label">Sort:</span>
      {options.map((option) => (
        <button
          key={option.key}
          className={sortType === option.key ? "sort-button active" : "sort-button"}
          onClick={() => setSortType(option.key)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;