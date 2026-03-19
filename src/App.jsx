import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  useEffect(() => {
    const navbar = document.querySelector(".navbar");

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand" href="#home">
            Mayumi N. Panta
          </a>
          <button
            className="navbar-toggler bg-light"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About Me</a></li>
              <li className="nav-item"><a className="nav-link" href="#skills">Skills</a></li>
              <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
              <li className="nav-item"><a className="nav-link" href="#reflection">Reflection</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <h1>Mayumi N. Panta</h1>
        <p>BS Information Technology Student</p>
        <p>Creative Web Developer with a passion for minimal design</p>
        <a href="#about" className="btn btn-light btn-lg">Learn More</a>

        <div className="profile-img-wrapper">
          <img src="/public/profile.png" alt="Profile" />
        </div>
      </section>

    

      {/* ABOUT */}
      <section id="about">
        <h2 className="section-title">About Me</h2>
        <div className="about-card">
          <p>
            Hello! I am an IT student who loves creating clean and aesthetic websites.
          </p>
          <hr />
          <p>
            <strong>Biggest Accomplishment:</strong> Development and defense of our SIA 1 system project.
          </p>
          <p>
            <strong>Area of Interest:</strong> AI tools and IoT.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <h2 className="section-title">Skills</h2>
        <div className="skills-container">
          {["HTML", "CSS", "Bootstrap", "JavaScript (Basic)", "GitHub"].map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <h2 className="section-title">Projects</h2>
        <div className="container projects-row">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card p-4 h-100">
                <div className="card-body">
                  <h5>Personal Portfolio</h5>
                  <p>A clean and minimal personal website showcasing my skills.</p>
                  <p><strong>Role:</strong> Designer & Developer</p>
                  <p><strong>Tech:</strong> HTML, CSS, Bootstrap</p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card p-4 h-100">
                <div className="card-body">
                  <h5>Calculator App</h5>
                  <p>Simple calculator using JavaScript.</p>

                  <h5>Messenger Clone App</h5>
                  <p>Simple Messenger clone built with JavaScript.</p>
                  <p><strong>Tech:</strong> HTML, CSS, JavaScript, GitHub</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section id="reflection">
        <h2 className="section-title">Reflection</h2>
        <div className="about-card">
          <p><strong>a.</strong> I learned that full-stack development involves both front-end and back-end working together to build a complete system. In React.js, I learned about components, props, state, hooks, and how to create interactive user interfaces.</p>
          <p><strong>b.</strong>I still want to learn more about connecting front-end and back-end using APIs, database management, advanced React features, and deploying real-world applications.</p>
         
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Mayumi N. Panta · Designed with 💖</p>
      </footer>
    </>
  );
}

export default App;