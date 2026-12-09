import PropTypes from "prop-types";
import StatBadge from "./StatBadge";

function DashboardHeader({ title, tagline, links, favoriteCount }) {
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
        <StatBadge label="♥ Favorites" value={favoriteCount} />
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;