import { Link } from "react-router-dom";

const NavBar = ({ search, setSearch }) => {
  return (
    <nav className="navbar">
      <form className="search">
        <input type="text" placeholder="search for a post..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </form>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/post">Post</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
