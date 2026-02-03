import { Link } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  return (
    <nav className="navbar">
      <ul>
        <li>
          <Link to="/">Hello World</Link>
        </li>
        <li>
          <Link to="/universe">Hello Universe</Link>
        </li>
        <li>
          <Link to="/calculator">Calculator</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
