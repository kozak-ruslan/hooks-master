import { Link } from "react-router-dom";

export const AppNav = () => {
  return (
    <nav className="sidebar">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/state">useState</Link>
        </li>
        <li>
          <Link to="/effect">useEffect</Link>
        </li>
        <li>
          <Link to="/ref">useRef</Link>
        </li>
        <li>
          <Link to="/memo">useMemo</Link>
        </li>
        <li>
          <Link to="/collback">useCollback</Link>
        </li>
        <li>
          <Link to="/context">useContext</Link>
        </li>
        <li>
          <Link to="/users">users</Link>
        </li>
      </ul>
    </nav>
  );
}
