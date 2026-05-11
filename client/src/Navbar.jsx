import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      {/* LOGO */}

      <div className="logo">

        <span className="logoIcon">
          🚀
        </span>

        <h2>
          AI Sender
        </h2>

      </div>

      {/* NAV LINKS */}

      <div className="navLinks">

        <a href="#">
          Home
        </a>

        <a href="#">
          Features
        </a>

        <a href="#">
          About
        </a>

        <a href="#">
          Contact
        </a>

      </div>

      {/* BUTTON */}

      <button className="navBtn">

        Get Started

      </button>

    </nav>
  );
}

export default Navbar;