import Hero from "../components/Hero";
import ContactForm from "../components/ContactForm";

function Contact({ profile }) {
  return (
    <>
      <Hero profile={profile} compact />
      <section className="page-section" id="contact">
        <h2>Contact Me</h2>
        <div className="contact-container">
          <div className="card contact-item">
            <h3>Email</h3>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div className="card contact-item">
            <h3>Phone</h3>
            <a href={`tel:${profile.phone?.replace(/\s/g, "")}`}>
              {profile.phone}
            </a>
          </div>
          <div className="card contact-item">
            <h3>GitHub</h3>
            <a href={profile.github} target="_blank" rel="noreferrer">
              Visit GitHub
            </a>
          </div>
          <div className="card contact-item">
            <h3>LinkedIn</h3>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              Visit LinkedIn
            </a>
          </div>
        </div>
        <div style={{ marginTop: "3rem" }}>
          <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
            Send a Message
          </h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

export default Contact;
