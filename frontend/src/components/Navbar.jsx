import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">My Blog</Link>

      <div className="navbar-links">
        {token ? (
          <>
            <span className="navbar-greeting">Hi, {user?.name}</span>
            <Link to="/create-post" className="navbar-cta">New Post</Link>
            <button onClick={handleLogout} className="navbar-logout">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="navbar-cta">Sign Up</Link>
          </>
        ) }
        </div>          
    </nav>
  );
}
export default Navbar;