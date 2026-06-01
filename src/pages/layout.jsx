import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div className="container">

      {/* NAVBAR ONLY ONCE */}
      <nav>
        <div className="logo">
          Victoria<span>.</span>
        </div>

        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/skills">Skills</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* PAGE CONTENT CHANGES HERE */}
      <Outlet />

    </div>
  );
}

export default Layout;