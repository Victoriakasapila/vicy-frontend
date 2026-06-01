import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router-dom";

import Layout from "./pages/Layout";

/* Pages */
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/profile")
      .then((res) => setProfile(res.data));

    axios.get("http://localhost:5000/api/projects")
      .then((res) => setProjects(res.data));
  }, []);

  return (
    <Routes>

      {/* Layout wraps all pages */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home profile={profile} projects={projects} />} />
        <Route path="about" element={<About profile={profile} />} />
        <Route path="skills" element={<Skills profile={profile} />} />
        <Route path="projects" element={<Projects projects={projects} />} />
        <Route path="contact" element={<Contact />} />
      </Route>

    </Routes>
  );
}

export default App;