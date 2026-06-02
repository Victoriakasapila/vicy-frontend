import { Outlet, NavLink } from "react-router-dom";

function Layout({ profile }) {
  const year = new Date().getFullYear();

  return (
    <div className="container">
      <nav>
        <div className="logo">
          Victoria<span>.</span>
        </div>
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/skills">Skills</NavLink>
          </li>
          <li>
            <NavLink to="/projects">Projects</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>

      <Outlet />

      <footer>
        © {year} {profile?.name || "Victoria Kasapila"} Portfolio | Designed with
        Creativity ✨
      </footer>
    </div>
  );
}

export default Layout;
