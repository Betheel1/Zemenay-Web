import './App.css';

function App() {
  return (
    <>
      {/* Navigation */}
      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="logo">
            EFUYE<span>GELA.</span>
          </a>

          <button
            className="menu-toggle"
            id="menuToggle"
            aria-label="Toggle navigation"
            aria-expanded="false"
          >
            ☰
          </button>

          <ul className="nav-links" id="navLinks">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact" className="nav-contact">Let's Talk ↗</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content container">
            <div className="hero-text">
              <p className="eyebrow">INNOVATION • STRATEGY • TECHNOLOGY</p>

              <h1>
                Turning bold ideas
                into <span>real impact.</span>
              </h1>

              <p className="hero-description">
                We help businesses, communities and innovators
                transform challenges into opportunities through
                technology, strategic thinking and creative solutions.
              </p>

              <div className="hero-buttons">
                <a href="#services" className="btn btn-primary">
                  Explore Our Services ↗
                </a>
                <a href="#about" className="btn btn-outline">
                  Discover Our Story
                </a>
              </div>

              <div className="hero-note">
                <span className="status-dot"></span>
                Building solutions that matter.
              </div>
            </div>

            <div className="hero-visual">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000"
                alt="Team collaborating on innovative projects"
              />
              <div className="floating-card">
                <span>OUR MINDSET</span>
                <h3>Some see a weed.<br />We see a seed.</h3>
                <p>Ideas have the power to grow.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="intro container">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>
            We don't just solve problems.
            <span>We create possibilities.</span>
          </h2>
          <p>
            Efuye Gela is a solutions-oriented organization
            combining strategy, innovation, technology and
            human-centered design to create meaningful impact.
          </p>
        </section>

        {/* About */}
        <section className="about section-padding" id="about">
          <div className="container about-grid">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000"
                alt="Creative team working together"
              />
              <div className="image-label">
                <strong>Ideas into action.</strong>
                <span>People. Purpose. Progress.</span>
              </div>
            </div>

            <div className="about-content">
              <p className="eyebrow">ABOUT EFUYE GELA</p>
              <h2>Understanding people. Engineering solutions.</h2>

              <p>
                We believe every challenge begins with understanding
                people. Our approach combines human-centered design,
                strategic advisory and innovative thinking to develop
                solutions that create lasting value.
              </p>

              <div className="value-list">
                <div>
                  <span>01</span>
                  <h3>Innovation</h3>
                  <p>Exploring new possibilities and ideas.</p>
                </div>

                <div>
                  <span>02</span>
                  <h3>Precision</h3>
                  <p>Creating focused and effective solutions.</p>
                </div>

                <div>
                  <span>03</span>
                  <h3>Engagement</h3>
                  <p>Building meaningful partnerships.</p>
                </div>
              </div>

              <a href="#contact" className="text-link">
                Work with us ↗
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="services section-padding" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">WHAT WE DO</p>
                <h2>Solutions designed for <span>growth.</span></h2>
              </div>
              <p>
                We bring together expertise and creative thinking
                to help organizations move forward.
              </p>
            </div>

            <div className="service-grid">
              <article className="service-card">
                <span className="service-number">01 / STRATEGY</span>
                <div className="service-icon">↗</div>
                <h3>Strategic Advisory</h3>
                <p>
                  Business strategy, organizational development
                  and practical solutions for complex challenges.
                </p>
                <a href="#contact">Learn more →</a>
              </article>

              <article className="service-card featured">
                <span className="service-number">02 / TECHNOLOGY</span>
                <div className="service-icon">⌘</div>
                <h3>Digital Transformation</h3>
                <p>
                  Digital tools, web applications and innovative
                  technologies that improve business processes.
                </p>
                <a href="#contact">Learn more →</a>
              </article>

              <article className="service-card">
                <span className="service-number">03 / PEOPLE</span>
                <div className="service-icon">◎</div>
                <h3>People & Talent Development</h3>
                <p>
                  Training, talent development and capacity
                  building for individuals and organizations.
                </p>
                <a href="#contact">Learn more →</a>
              </article>

              <article className="service-card">
                <span className="service-number">04 / IMPLEMENTATION</span>
                <div className="service-icon">✳</div>
                <h3>Project Implementation</h3>
                <p>
                  Turning project ideas into reality through
                  effective planning and execution.
                </p>
                <a href="#contact">Learn more →</a>
              </article>

              <article className="service-card">
                <span className="service-number">05 / EXPERIENCE</span>
                <div className="service-icon">✦</div>
                <h3>Experience Design</h3>
                <p>
                  Creating engaging user experiences and
                  meaningful interactions.
                </p>
                <a href="#contact">Learn more →</a>
              </article>

              <article className="service-card">
                <span className="service-number">06 / EVENTS</span>
                <div className="service-icon">◈</div>
                <h3>Events & Ecosystem Building</h3>
                <p>
                  Connecting people, startups and communities
                  through collaborative initiatives and events.
                </p>
                <a href="#contact">Learn more →</a>
              </article>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="projects section-padding" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">OUR ECOSYSTEM</p>
                <h2>Ideas becoming <span>real projects.</span></h2>
              </div>
              <p>
                Explore initiatives and ventures connected
                to innovation, creativity and technology.
              </p>
            </div>

            <div className="project-grid">
              <article className="project-card">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
                  alt="Technology project"
                />
                <div className="project-info">
                  <span>TECHNOLOGY</span>
                  <h3>Zemenay Tech</h3>
                  <p>Technology and digital solutions.</p>
                </div>
              </article>

              <article className="project-card">
                <img
                  src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900"
                  alt="Gaming project"
                />
                <div className="project-info">
                  <span>GAMING</span>
                  <h3>Muqecha Studios</h3>
                  <p>Creative gaming and interactive experiences.</p>
                </div>
              </article>

              <article className="project-card">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
                  alt="Startup community"
                />
                <div className="project-info">
                  <span>STARTUP ECOSYSTEM</span>
                  <h3>Startup Garage</h3>
                  <p>Supporting startups and entrepreneurial growth.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta">
          <div className="container cta-content">
            <p className="eyebrow">LET'S BUILD SOMETHING MEANINGFUL</p>
            <h2>Your next big idea<br />starts with a conversation.</h2>
            <a href="#contact" className="btn btn-dark">
              Start a Conversation ↗
            </a>
          </div>
        </section>

        {/* Contact */}
        <section className="contact section-padding" id="contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">GET IN TOUCH</p>
              <h2>Let's make<br /><span>things happen.</span></h2>
              <p>
                Have a project, idea or challenge?
                We'd love to hear from you.
              </p>

              <div className="contact-details">
                <p><strong>Email</strong><br />Info@efuyegela.com</p>
                <p><strong>Phone</strong><br />+251 911 34 25 33</p>
                <p><strong>Location</strong><br />Old Post Office, Piassa, Addis Ababa</p>
              </div>
            </div>

            <form id="contactForm" className="contact-form">
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" placeholder="Enter your name" required />

              <label htmlFor="email">Email address</label>
              <input type="email" id="email" placeholder="Enter your email" required />

              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="How can we help?" required />

              <label htmlFor="message">Your message</label>
              <textarea id="message" rows="5" placeholder="Tell us about your idea..." required />

              <button type="submit" className="btn btn-primary">
                Send Message ↗
              </button>

              <p id="formMessage" aria-live="polite"></p>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="logo">EFUYE<span>GELA.</span></a>
          <p>Some see a weed. Some see a seed.</p>
          <p>© {new Date().getFullYear()} Efuye Gela. Redesign concept.</p>
        </div>
      </footer>
    </>
  );
}

export default App;

