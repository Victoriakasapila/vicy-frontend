<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Victoria Kasapila | Data Science Portfolio</title>

  <style>

    *{
      margin:0;
      padding:0;
      box-sizing:border-box;
      font-family:'Segoe UI',sans-serif;
      scroll-behavior:smooth;
    }

    body{
      min-height:100vh;
      background:
      linear-gradient(135deg,#050505,#0d1b2a,#3a0ca3,#7209b7,#1d3557);
      background-size:400% 400%;
      animation:bgAnimation 12s ease infinite;
      color:white;
      overflow-x:hidden;
    }

    @keyframes bgAnimation{
      0%{background-position:0% 50%;}
      50%{background-position:100% 50%;}
      100%{background-position:0% 50%;}
    }

    .container{
      width:100%;
      min-height:100vh;
      backdrop-filter: blur(8px);
      padding:40px 8%;
    }

    nav{
      display:flex;
      justify-content:space-between;
      align-items:center;
      margin-bottom:80px;
      position:sticky;
      top:0;
      z-index:1000;
      padding:20px 0;
    }

    .logo{
      font-size:32px;
      font-weight:bold;
      color:#ffffff;
      letter-spacing:2px;
    }

    .logo span{
      color:#9d4edd;
    }

    nav ul{
      display:flex;
      gap:30px;
      list-style:none;
    }

    nav ul li a{
      text-decoration:none;
      color:white;
      font-weight:500;
      transition:0.3s;
    }

    nav ul li a:hover{
      color:#9d4edd;
    }

    .hero{
      display:flex;
      justify-content:space-between;
      align-items:center;
      flex-wrap:wrap;
      gap:50px;
      min-height:90vh;
    }

    .hero-text{
      flex:1;
      min-width:300px;
    }

    .hero-text h1{
      font-size:65px;
      line-height:1.1;
      margin-bottom:20px;
    }

    .hero-text h1 span{
      color:#c77dff;
    }

    .hero-text p{
      font-size:18px;
      line-height:1.8;
      color:#d9d9d9;
      margin-bottom:30px;
      max-width:650px;
    }

    .buttons{
      display:flex;
      gap:20px;
      flex-wrap:wrap;
    }

    .btn{
      padding:15px 30px;
      border:none;
      border-radius:40px;
      background:linear-gradient(45deg,#4361ee,#7209b7);
      color:white;
      cursor:pointer;
      font-size:16px;
      transition:0.4s;
      text-decoration:none;
      box-shadow:0 0 20px rgba(114,9,183,0.5);
    }

    .btn:hover{
      transform:translateY(-5px) scale(1.05);
      box-shadow:0 0 30px rgba(114,9,183,0.8);
    }

    .hero-image{
      flex:1;
      display:flex;
      justify-content:center;
      align-items:center;
      min-width:300px;
    }

    .image-box{
      width:380px;
      height:380px;
      border-radius:50%;
      padding:10px;
      background:linear-gradient(45deg,#4361ee,#7209b7,#000000,#9d4edd);
      animation:rotate 8s linear infinite;
      box-shadow:0 0 40px rgba(114,9,183,0.7);
    }

    @keyframes rotate{
      100%{
        transform:rotate(360deg);
      }
    }

    .image-box img{
      width:100%;
      height:100%;
      border-radius:50%;
      object-fit:cover;
      border:8px solid #0f0f0f;
    }

    section{
      margin-top:120px;
    }

    section h2{
      font-size:45px;
      text-align:center;
      margin-bottom:50px;
      color:#ffffff;
    }

    .about{
      text-align:center;
      max-width:900px;
      margin:auto;
      font-size:20px;
      line-height:2;
      color:#d9d9d9;
    }

    .skills-container,
    .projects-container,
    .contact-container{
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
      gap:25px;
    }

    .card{
      background:rgba(255,255,255,0.08);
      padding:30px;
      border-radius:25px;
      backdrop-filter:blur(12px);
      transition:0.4s;
      border:1px solid rgba(255,255,255,0.1);
    }

    .card:hover{
      transform:translateY(-10px);
      background:rgba(114,9,183,0.2);
    }

    .card h3{
      margin-bottom:15px;
      color:#c77dff;
      font-size:24px;
    }

    .card p{
      line-height:1.8;
      color:#e0e0e0;
    }

    .project-buttons{
      margin-top:20px;
      display:flex;
      gap:15px;
      flex-wrap:wrap;
    }

    .small-btn{
      padding:10px 20px;
      border-radius:30px;
      background:#7209b7;
      color:white;
      text-decoration:none;
      transition:0.3s;
      font-size:14px;
    }

    .small-btn:hover{
      background:#4361ee;
    }

    .contact-item{
      text-align:center;
    }

    .contact-item a{
      color:#ffffff;
      text-decoration:none;
      font-size:18px;
    }

    .contact-item a:hover{
      color:#c77dff;
    }

    footer{
      margin-top:100px;
      text-align:center;
      padding:30px;
      color:#bbbbbb;
    }

    @media(max-width:900px){

      .hero{
        flex-direction:column-reverse;
        text-align:center;
      }

      .hero-text h1{
        font-size:50px;
      }

      nav{
        flex-direction:column;
        gap:20px;
      }

      nav ul{
        flex-wrap:wrap;
        justify-content:center;
      }

      .buttons{
        justify-content:center;
      }

      .image-box{
        width:300px;
        height:300px;
      }
    }

  </style>
</head>

<body>

<div class="container">

  <nav>
    <div class="logo">
      Victoria<span>.</span>
    </div>

   <ul>
  <li><a href="index.html">Home</a></li>
  <li><a href="about.html">About</a></li>
  <li><a href="skills.html">Skills</a></li>
  <li><a href="projects.html">Projects</a></li>
  <li><a href="contact.html">Contact</a></li>
</ul>
  </nav>

  <!-- HERO SECTION -->

  <section class="hero" id="home">

    <div class="hero-text">

      <h1>
        Data Science <span>Student</span><br>
        & Creative Developer
      </h1>

      <p>
        Hello, I’m Victoria Kasapila — a passionate Data Science student
        focused on intelligent systems, data analytics, machine learning,
        backend development and modern web technologies. I enjoy building
        innovative digital systems that solve real-world problems through
        creativity and technology.
      </p>

      <div class="buttons">

  <a href="cv.pdf" download class="btn">
    Download CV
  </a>

  <a href="projects.html" class="btn">
    View Projects
  </a>

  <a href="contact.html" class="btn">
    Contact Me
  </a>

</div>

    </div>

    <div class="hero-image">

      <div class="image-box">
        <img src="your-picture.jpg" alt="Victoria">
      </div>

    </div>

  </section>

  <!-- ABOUT -->

  <section id="about">

    <h2>About Me</h2>

    <div class="about">

      <p>
        I am a motivated and creative Data Science student passionate
        about data analysis, artificial intelligence, machine learning,
        backend systems and frontend development. I enjoy exploring
        technology that transforms raw data into meaningful insights
        and interactive digital experiences.
      </p>

      <br>

      <p>
        My interests include data visualization, web applications,
        automation systems, APIs, databases and modern UI/UX design.
        I continuously learn new technologies and build projects that
        improve efficiency, creativity and innovation.
      </p>

    </div>

  </section>

  <!-- SKILLS -->

  <section id="skills">

    <h2>My Skills</h2>

    <div class="skills-container">

      <div class="card">
        <h3>Data Science</h3>

        <p>
          Data Cleaning, EDA, Machine Learning,
          Data Visualization, Pandas, NumPy
          and Statistical Analysis.
        </p>
      </div>

      <div class="card">
        <h3>Frontend Development</h3>

        <p>
          Building responsive websites using
          HTML, CSS, JavaScript, React and
          modern UI design principles.
        </p>
      </div>

      <div class="card">
        <h3>Backend Development</h3>

        <p>
          Creating APIs and systems using
          Node.js, Express.js, MongoDB
          and cloud deployment platforms.
        </p>
      </div>

      <div class="card">
        <h3>Tools & Technologies</h3>

        <p>
          GitHub, VS Code, MongoDB Atlas,
          Render, Vercel, Python and
          Data Visualization Libraries.
        </p>
      </div>

    </div>

  </section>

  <!-- PROJECTS -->

  <section id="projects">

    <h2>Projects</h2>

    <div class="projects-container">

      <div class="card">

        <h3>Automated Data Cleaner & EDA System</h3>

        <p>
          A smart web application that automatically
          cleans datasets, removes duplicates,
          handles missing values and performs
          exploratory data analysis.
        </p>

        <div class="project-buttons">
          <a href="#" class="small-btn">Live Demo</a>
          <a href="#" class="small-btn">GitHub</a>
        </div>

      </div>

      <div class="card">

        <h3>Dynamic Portfolio & Analytics System</h3>

        <p>
          A full-stack portfolio system with frontend,
          backend APIs, analytics tracking and
          downloadable portfolio integration.
        </p>

        <div class="project-buttons">
          <a href="#" class="small-btn">Live Demo</a>
          <a href="#" class="small-btn">GitHub</a>
        </div>

      </div>

      <div class="card">

        <h3>Student Data Dashboard</h3>

        <p>
          Interactive dashboard for student data
          visualization, filtering, analytics
          and reporting using modern charts.
        </p>

        <div class="project-buttons">
          <a href="#" class="small-btn">Live Demo</a>
          <a href="#" class="small-btn">GitHub</a>
        </div>

      </div>

      <div class="card">

        <h3>Machine Learning Prediction System</h3>

        <p>
          Predictive system using machine learning
          algorithms to analyze datasets and
          generate intelligent predictions.
        </p>

        <div class="project-buttons">
          <a href="#" class="small-btn">Live Demo</a>
          <a href="#" class="small-btn">GitHub</a>
        </div>

      </div>

    </div>

  </section>

  <!-- CONTACT -->

  <section id="contact">

    <h2>Contact Me</h2>

    <div class="contact-container">

      <div class="card contact-item">
        <h3>Email</h3>

        <a href="mailto:vkasapila@email.com">
          vkasapila@email.com
        </a>
      </div>

      <div class="card contact-item">
        <h3>Phone</h3>

        <a href="tel:+255748716585">
          +255 748 716 585
        </a>
      </div>

      <div class="card contact-item">
        <h3>GitHub</h3>

        <a href="https://github.com/" target="_blank">
          Visit GitHub
        </a>
      </div>

      <div class="card contact-item">
        <h3>LinkedIn</h3>

        <a href="https://linkedin.com/" target="_blank">
          Visit LinkedIn
        </a>
      </div>

    </div>

  </section>

  <footer>
    © 2026 Victoria Kasapila Portfolio | Designed with Creativity ✨
  </footer>

</div>

</body>
</html>