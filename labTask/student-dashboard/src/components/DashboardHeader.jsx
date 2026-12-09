import { useContext } from "react";
import PropTypes from "prop-types";
import StatBadge from "./StatBadge";
import { StudentContext } from "../context/StudentContext";
import { ThemeContext } from "../context/ThemeContext";

function DashboardHeader({ title, tagline, links }) {
  const { favoriteIds } = useContext(StudentContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="dashboard-header">
      <div>
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>
      </div>

      <div className="header-right">
        <nav className="header-nav">
          {links.map((link) => (
            <a key={link} href="#top" className="nav-link">
              {link}
            </a>
          ))}
        </nav>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "☾ Dark mode" : "☀ Light mode"}
        </button>

        <StatBadge label="♥ Favorites" value={favoriteIds.length} />
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default DashboardHeader;