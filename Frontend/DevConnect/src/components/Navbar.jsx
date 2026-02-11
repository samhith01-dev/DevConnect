import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2 className="logo">DevConnect</h2>

      <div className="nav-actions">
        <button className="nav-btn" onClick={() => navigate("/home")}>
          Dashboard
        </button>

        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
