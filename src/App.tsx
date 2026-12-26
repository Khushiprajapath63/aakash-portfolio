import "./App.css";

function App() {
  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          Aakash Prajapat
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">INTERIOR DESIGNER</p>

            <h1>
              <span>Hi, I'm Aakash Prajapat</span>
            </h1>

            <h3>
              SPATIAL DESIGN · DESIGN DEVELOPMENT · MATERIALITY · 3D
              VISUALIZATION
            </h3>

            <p className="hero-description">
              I am a passionate design enthusiast focused on creating meaningful
              and functional visual experiences. I enjoy translating ideas into
              clear, structured outcomes with a strong emphasis on usability and
              detail.
            </p>

            <a href="#projects" className="primary-btn">
              View My Work
            </a>
          </div>

          <div className="hero-image">
            <img
              src="/aakash-profile.webp.jpeg"
              alt="Aakash Prajapat - Interior Designer"
              className="profile-image"
            />
          </div>
        </section>

        {/* About */}
        <section id="about" className="section about-section">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT</p>
            <h2>A little about me</h2>
            <p className="section-subtitle">
              Designing spaces with purpose, character and detail.
            </p>
          </div>

          <div className="about-content">
            <p>
              I have pursued a Bachelor of Vocation (B.Voc.) in Interior
              Designing from Medhavi Skills University, Sikkim, through NIF
              Global (New York Institute of Fashion and Design), Bengaluru, with
              graduation expected in 2027.
            </p>

            <p>
              My academic journey has shaped my understanding of spatial
              planning, design development, material exploration and visual
              aesthetics. Driven by an interest in the relationship between
              spaces, people and their surroundings, I enjoy exploring design
              possibilities that bring together functionality, thoughtful
              detailing and a distinct visual identity.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section experience-section">
          <div className="section-heading">
            <p className="eyebrow">02 / IN PRACTICE</p>
            <h2>Professional Experience</h2>
            <p className="section-subtitle">
              Learning through practice, projects and design exploration.
            </p>
          </div>

          <div className="experience-list">
            <article className="experience-card">
              <div className="experience-top">
                <div>
                  <h3>ZA The Firm</h3>
                  <p className="experience-role">
                    Interior Designer | Internship
                  </p>
                </div>
                <span className="experience-number">01</span>
              </div>

              <p className="experience-description">
                Contributed to professional interior design projects, gaining
                experience in design development, spatial planning, 3D
                visualisation and presentation documentation.
              </p>

              <div className="experience-grid">
                <div>
                  <h4>Design Development</h4>
                  <p>
                    Interior concepts, design detailing and material
                    exploration.
                  </p>
                </div>

                <div>
                  <h4>Spatial Planning</h4>
                  <p>Space organisation, functional layouts and zoning.</p>
                </div>

                <div>
                  <h4>2D & 3D Visualisation</h4>
                  <p>
                    Technical drawings, 3D modelling, rendering and
                    presentations.
                  </p>
                </div>

                <div>
                  <h4>Professional Practice</h4>
                  <p>
                    Working within a professional design studio environment.
                  </p>
                </div>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-top">
                <div>
                  <h3>Independent Residential Projects</h3>
                  <p className="experience-role">Freelance | Interior Design</p>
                </div>
                <span className="experience-number">02</span>
              </div>

              <p className="experience-description">
                Independently undertook two residential apartment projects for
                private clients, developing individual design solutions based on
                their requirements.
              </p>

              <div className="apartment-grid">
                <div>
                  <span>APARTMENT 01</span>
                  <p>Independent residential commission.</p>
                </div>

                <div>
                  <span>APARTMENT 02</span>
                  <p>Independent residential commission.</p>
                </div>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-top">
                <div>
                  <h3>Superhealth Hospitals</h3>
                  <p className="experience-role">
                    Corporate Workspace | Fourth Floor
                  </p>
                </div>
                <span className="experience-number">03</span>
              </div>

              <p className="experience-description">
                Designed the fourth-floor workspace for the hospital's marketing
                and internal teams, focusing on efficient departmental zoning,
                spatial organisation and functional workplace planning. The
                design included four meeting rooms and pantry facilities,
                balancing collaboration, workflow efficiency and employee
                comfort.
              </p>
            </article>
          </div>
        </section>

        {/* Selected Projects */}
        <section id="projects" className="section projects-section">
          <div className="section-heading">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Projects & Explorations</h2>
            <p className="section-subtitle">
              A curated selection of academic, professional and independent
              design projects, reflecting my approach to spatial planning,
              material exploration and creative problem-solving. Each project
              explores a distinct design identity while balancing aesthetics,
              functionality and user experience.
            </p>
          </div>
          <div className="project-grid">
            <article className="project-card">
              <div className="project-info">
                <p className="project-category">LUXURY MENSWEAR RETAIL</p>
                <h3>BRAVŌ</h3>
                <p>
                  A refined menswear boutique exploring soft brutalist
                  architecture and understated luxury.
                </p>
                <span className="project-tags">
                  Soft Brutalism · Luxury Retail · Display
                </span>
              </div>
            </article>

            <article className="project-card">
              <div className="project-info">
                <p className="project-category">CONTEMPORARY CAFÉ</p>
                <h3>Padharo Sa</h3>
                <p>
                  A contemporary hospitality space balancing casual comfort with
                  Rajasthani character.
                </p>
                <span className="project-tags">
                  Heritage · Hospitality · Cultural Identity
                </span>
              </div>
            </article>

            <article className="project-card">
              <div className="project-info">
                <p className="project-category">COMMUNITY PARK</p>
                <h3>The Urban Baori</h3>
                <p>
                  A contemporary public landscape inspired by traditional
                  Rajasthani stepwells.
                </p>
                <span className="project-tags">
                  Landscape · Public Spaces · Recreation
                </span>
              </div>
            </article>

            <article className="project-card">
              <div className="project-info">
                <p className="project-category">RESIDENTIAL LANDSCAPE</p>
                <h3>ĀROH</h3>
                <p>
                  A green rooftop retreat designed around relaxation and outdoor
                  leisure.
                </p>
                <span className="project-tags">
                  Rooftop · Green Spaces · Outdoor Living
                </span>
              </div>
            </article>
          </div>

          {/* PROJECT DOCUMENTATION */}
          <div className="project-documents">
            <h3>PROJECT DOCUMENTATION</h3>
            <p>Explore detailed presentations and design documentation.</p>

            <div className="document-list">
              <a
                href="/projects/BRAVO retail design project.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span>BRAVO retail design project.pdf</span>
                <span>View PDF ↗</span>
              </a>

              <a
                href="/projects/PADHARO SA hospitality design project.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span>PADHARO SA hospitality design project.pdf</span>
                <span>View PDF ↗</span>
              </a>

              <a
                href="/projects/THE URBAN BAORI exterior landscape project.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span>THE URBAN BAORI exterior landscape project.pdf</span>
                <span>View PDF ↗</span>
              </a>

              <a
                href="/projects/AROH residential landscape project.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span>AROH residential landscape project.pdf</span>
                <span>View PDF ↗</span>
              </a>

              <a
                href="/projects/Aakash Prajapat PORTFOLIO 2026.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span>Aakash Prajapat PORTFOLIO 2026.pdf</span>
                <span>View PDF ↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section skills-section">
          <div className="section-heading">
            <p className="eyebrow">04 / CAPABILITIES</p>
            <h2>Skills & Expertise</h2>
            <p className="section-subtitle">
              A combination of design knowledge, technical capabilities and
              professional skills developed through academic and practical
              experience.
            </p>
          </div>

          <div className="skills-container">
            {/* Design & Technical Skills */}
            <div className="skill-category">
              <div className="skill-category-heading">
                <span>01</span>
                <h3>Design & Technical Skills</h3>
              </div>

              <div className="skill-tags">
                <span>Concept Development</span>
                <span>Material Selection</span>
                <span>Space Planning</span>
                <span>Interior Visualisation</span>
                <span>2D Drafting</span>
                <span>Design Detailing</span>
                <span>3D Modelling</span>
                <span>Presentation Development</span>
              </div>
            </div>

            {/* Software Proficiency */}
            <div className="skill-category">
              <div className="skill-category-heading">
                <span>02</span>
                <h3>Software Proficiency</h3>
              </div>

              <div className="skill-tags">
                <span>AutoCAD</span>
                <span>SketchUp</span>
                <span>Enscape</span>
                <span>DaVinci Resolve</span>
                <span>V-Ray</span>
                <span>Revit</span>
              </div>
            </div>

            {/* Professional Skills */}
            <div className="skill-category">
              <div className="skill-category-heading">
                <span>03</span>
                <h3>Professional Skills</h3>
              </div>

              <div className="skill-tags">
                <span>Design Research & Development</span>
                <span>Creative Problem Solving</span>
                <span>Visual Communication</span>
                <span>Design Presentation</span>
                <span>Client Requirement Understanding</span>
                <span>Collaborative Working</span>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="section certifications-section">
          <div className="section-heading">
            <p className="eyebrow">05 / LEARNING & DEVELOPMENT</p>
            <h2>Certifications & Training</h2>
            <p className="section-subtitle">
              A collection of professional certifications and training
              programmes undertaken to strengthen technical knowledge, develop
              design capabilities and expand practical understanding of the
              interior design field.
            </p>
          </div>

          <div className="certification-list">
            <article className="certification-card">
              <span className="cert-number">01</span>
              <div className="cert-details">
                <h3>Masterclass in Color Psychology</h3>
                <p>NIF Global Institute, Bengaluru</p>
                <span>2024–2025</span>
              </div>
              <a
                href="/certificates/MASTER CLASS in COLOR PSYCHOLOGY.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                View Certificate ↗
              </a>
            </article>

            <article className="certification-card">
              <span className="cert-number">02</span>
              <div className="cert-details">
                <h3>Masterclass in Cost Estimation</h3>
                <p>NIF Global Institute, Bengaluru</p>
                <span>2024–2025</span>
              </div>
              <a
                href="/certificates/MASTER CLASS in ESTIMATION & COSTING.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                View Certificate ↗
              </a>
            </article>

            <article className="certification-card">
              <span className="cert-number">03</span>
              <div className="cert-details">
                <h3>Design Workshop by International Experts</h3>
                <p>NIF Global × London School of Trends</p>
                <span>28 November 2024</span>
              </div>
              <a
                href="/certificates/DESIGN WORKSHOP by international experts.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                View Certificate ↗
              </a>
            </article>

            <article className="certification-card">
              <span className="cert-number">04</span>
              <div className="cert-details">
                <h3>First Runner-Up – Set Designing</h3>
                <p>Lakmé Fashion Week × NIF Global</p>
                <span>3 February 2026</span>
              </div>
              <a
                href="/certificates/1st RUNNER UP at SET DESIGNING.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                View Certificate ↗
              </a>
            </article>

            <article className="certification-card">
              <span className="cert-number">05</span>
              <div className="cert-details">
                <h3>Blum Product Range Training</h3>
                <p>Blum India</p>
                <span>3 September 2024</span>
              </div>
              <a
                href="/certificates/BLUM certificate.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                View Certificate ↗
              </a>
            </article>

            <article className="certification-card">
              <span className="cert-number">06</span>
              <div className="cert-details">
                <h3>21st Century Employability Skills Program</h3>
                <p>Wadhwani Foundation · 70 Hours</p>
                <span>2 February 2025</span>
              </div>
              <a
                href="/certificates/Wadhwani Foundation Certificate.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                View Certificate ↗
              </a>
            </article>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="contact-content">
            <p className="eyebrow">06 / GET IN TOUCH</p>

            <h2>
              Let's create
              <span> meaningful spaces.</span>
            </h2>

            <p className="contact-description">
              Have a project in mind, an opportunity to collaborate, or simply
              want to connect? I'd love to hear from you.
            </p>

            <a
              href="mailto:aakashprajapat0019@gmail.com"
              className="contact-button"
            >
              Get In Touch ↗
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <span>EMAIL</span>
              <a href="mailto:aakashprajapat0019@gmail.com">
                aakashprajapat0019@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <span>PHONE</span>
              <a href="tel:+917204452894">+91 7204452894</a>
            </div>

            <div className="contact-item">
              <span>LINKEDIN</span>
              <a
                href="https://www.linkedin.com/in/aakash-prajapat-29b27b35b"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile ↗
              </a>
            </div>

            <div className="contact-item">
              <span>BEHANCE</span>
              <a
                href="https://behance.net/aakashDesigns"
                target="_blank"
                rel="noreferrer"
              >
                Behance Portfolio ↗
              </a>
            </div>
            <div className="behance-qr">
              <img
                src="/behance-qr.webp"
                alt="Scan to view Aakash's Behance portfolio"
              />
              <p>Scan to explore my work</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#" className="footer-logo">
          Aakash Prajapat
        </a>

        <p>Interior Designer · Bengaluru, India</p>

        <span>
          © {new Date().getFullYear()} Aakash Prajapat. All rights reserved.
        </span>

        <a href="#" className="back-to-top">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}

export default App;
