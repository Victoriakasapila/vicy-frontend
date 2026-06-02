import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { fetchProfile, fetchProjects } from "./api";
import ErrorBoundary from "./ErrorBoundary";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

const FALLBACK_PROFILE = {
  name: "Victoria Kasapila",
  tagline: "Data Science Student & Creative Developer",
  bio: "Portfolio content could not be loaded from the API. Start the backend on port 5000 and refresh.",
  email: "vkasapila@email.com",
  phone: "+255748716585",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  cvUrl: "/CV.pdf",
  photoUrl: "/victoria.jpg",
  skillGroups: [],
  qualifications: [],
  hobbies: [],
};

function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const [profileData, projectsData] = await Promise.all([
          fetchProfile(),
          fetchProjects(),
        ]);
        if (!cancelled) {
          setProfile(profileData);
          setProjects(projectsData);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err?.response?.data?.error ||
            err?.message ||
            "Could not load portfolio data. Is the backend running on port 5000?";
          setError(message);
          setProfile(FALLBACK_PROFILE);
          setProjects([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <div className="app-loading">Loading portfolio…</div>;
  }

  const activeProfile = profile || FALLBACK_PROFILE;

  return (
    <ErrorBoundary>
      {error && (
        <div className="app-banner app-banner--error" role="status">
          {error}
        </div>
      )}
      <Routes>
        <Route path="/" element={<Layout profile={activeProfile} />}>
          <Route
            index
            element={<Home profile={activeProfile} projects={projects} />}
          />
          <Route path="about" element={<About profile={activeProfile} />} />
          <Route path="skills" element={<Skills profile={activeProfile} />} />
          <Route path="projects" element={<Projects projects={projects} />} />
          <Route path="contact" element={<Contact profile={activeProfile} />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
