export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="material-symbols-rounded logo-icon">task_alt</span>
          <span>TaskFlow</span>
        </div>
        <ul className="nav-menu">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#testimonials">Testimonials</a>
          </li>
          <li>
            <a href="#cta">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
