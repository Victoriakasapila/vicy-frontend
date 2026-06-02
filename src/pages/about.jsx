import Hero from "../components/Hero";

function About({ profile }) {
  const paragraphs = (profile.about || profile.bio || "")
    .split(/\n\n+/)
    .filter(Boolean);

  return (
    <>
      <Hero profile={profile} compact />
      <section className="page-section" id="about">
        <h2>About Me</h2>
        <div className="about">
          {paragraphs.length > 0 ? (
            paragraphs.map((text) => <p key={text.slice(0, 40)}>{text}</p>)
          ) : (
            <p>{profile.bio}</p>
          )}
        </div>
        {profile.qualifications?.length > 0 && (
          <div className="list-block">
            <h3>Qualifications</h3>
            <ul>
              {profile.qualifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {profile.hobbies?.length > 0 && (
          <div className="list-block">
            <h3>Hobbies</h3>
            <ul>
              {profile.hobbies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}

export default About;
