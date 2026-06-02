import Hero from "../components/Hero";

function Skills({ profile }) {
  const skillGroups = profile.skillGroups || [];

  return (
    <>
      <Hero profile={profile} compact />
      <section className="page-section" id="skills">
        <h2>My Skills</h2>
        <div className="skills-container">
          {skillGroups.map((group) => (
            <div className="card" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Skills;
