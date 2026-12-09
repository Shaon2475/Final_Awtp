import PropTypes from "prop-types";

// A controlled input: the text lives in App, this just shows it
function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search by name or major..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default SearchBar;