<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container-fluid">
    {/* Logo */}
    <Link className="navbar-brand" to="/">
      <img src="/logo.svg" alt="Logo" style={{ height: "40px" }} />
    </Link>

    {/* Hamburger toggle button */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Collapsible links */}
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/Features">Features</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Solutions">Solutions</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Resources">Resources</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Pricing">Pricing</Link>
        </li>
      </ul>
      <div className="button ms-3">
        <button className="btn btn-primary">Get started now</button>
      </div>
    </div>
  </div>
</nav>
