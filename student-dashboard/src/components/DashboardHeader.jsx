import PropTypes from "prop-types";


function DashboardHeader({ title, tagline, links }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>
      </div>

      <nav className="header-nav">
        {links.map((link) => (
          <a key={link} href="#top" className="nav-link">
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default DashboardHeader;
