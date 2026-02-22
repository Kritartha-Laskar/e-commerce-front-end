import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';

function Header() {
  const [categories, setCategories] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    axios.get("http://localhost/e-commerce/public/api/product-cat")
      .then(response => {
        if (response.data.status) {
          setCategories(response.data.data);
        }
      })
      .catch(error => {
        console.error("Error fetching categories:", error);
      });

    // Get user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUsername(parsedUser.name); // Set username state
      } catch (e) {
        console.error("Failed to parse user:", e);
      }
    }
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  return (
    <header className="header-area header-sticky">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <h3>E-Commerce</h3>
              <ul className="nav" style={{ display: isMenuOpen ? "block" : "" }}>
                <li className="scroll-to-section">
                  <Link to={`/?category=0`}>Home</Link>
                </li>
                {categories.map(category => (
                  <li key={category.id}>
                    <Link to={`/?category=${category.id}`}>{category.name}</Link>
                  </li>
                ))}
                <li className="scroll-to-section">
                  {username ? (
                    <Link to="#">Hi, {username}</Link>
                  ) : (
                    <Link to="/login">Login</Link>
                  )}
                </li>
              </ul>
              <a
                className={`menu-trigger ${isMenuOpen ? "active" : ""}`}
                onClick={toggleMenu}
              >
                <span>Menu</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
