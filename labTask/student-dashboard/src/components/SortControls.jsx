import PropTypes from "prop-types";

const options = [
  { key: "default", label: "Default" },
  { key: "name", label: "Name (A-Z)" },
  { key: "gpa", label: "GPA (High to Low)" },
];

function SortControls({ sortType, onSortChange }) {
  return (
    <div className="sort-controls">
      <span className="sort-label">Sort:</span>
      {options.map((option) => (
        <button
          key={option.key}
          className={sortType === option.key ? "sort-button active" : "sort-button"}
          onClick={() => onSortChange(option.key)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortType: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;