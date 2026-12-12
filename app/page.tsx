const email = "abdul.kalam@ghrua.edu.in";
const phone = "8073153181";
const linkedin = "https://www.linkedin.com/in/your-profile";

export default function Home() {
  return (
    <main className="page">
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Abdul Kalam, home">
          <span className="brandMark">AK</span>
          <span className="brandName">Abdul Kalam</span>
        </a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#thesis">Thesis</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="navCta" href={`mailto:${email}`}>
          Get in touch <span>↗</span>
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="heroCopy">
          <p className="eyebrow">
            <span className="pulse" /> Assistant Professor
          </p>
          <h1>
            Abdul
            <br />
            <em>Kalam.</em>
          </h1>
          <p className="role">Higher Education · Research · Mentorship</p>
          <p className="intro">
            Committed to teaching, research, and guiding meaningful academic
            work. Explore my academic profile, research interests, and
            thesis-related activities.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#research">
              Explore my work <span>↗</span>
            </a>
            <a className="textLink" href={`mailto:${email}`}>
              Contact me
            </a>
          </div>
        </div>
        <div className="heroAside">
          <div className="portraitCard" aria-label="Academic profile">
            <span className="portraitIndex">AK</span>
            <div className="portraitGrid" />
          </div>
          <div className="asideNote">
            <span>15</span>
            <small>
              YEARS OF
              <br />
              EXPERIENCE
            </small>
          </div>
          <p className="verticalLabel">TEACHING · RESEARCH · MENTORSHIP</p>
        </div>
        <div className="heroFoot">
          <span>01 / PROFILE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="sectionTag">01 — ABOUT</div>
        <div className="sectionBody">
          <h2>
            Education is a journey
            <br />
            of <em>curiosity and discovery.</em>
          </h2>
          <p className="largeText">
            I am Abdul Kalam, an Assistant Professor with 15 years of experience
            in higher education. My work is centred on supporting students,
            encouraging critical thinking, and contributing to research and
            academic development.
          </p>
          <div className="facts">
            <div>
              <span className="factNum">
                15<span>+</span>
              </span>
              <p>Years of experience</p>
            </div>
            <div>
              <span className="factNum">01</span>
              <p>Academic role</p>
            </div>
            <div>
              <span className="factNum">∞</span>
              <p>Curiosity to learn</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section research" id="research">
        <div className="sectionTag">02 — RESEARCH</div>
        <div className="sectionBody">
          <p className="eyebrow">RESEARCH & SCHOLARLY INTERESTS</p>
          <h2>
            Questions lead
            <br />
            to <em>possibilities.</em>
          </h2>
          <p className="sectionIntro">
            Use this space to introduce your research themes and areas of
            academic interest. Add only topics that accurately reflect your
            current work.
          </p>
          <div className="topicGrid">
            <article>
              <span>01</span>
              <h3>Research interests</h3>
              <p>
                Add your key research domains, themes, and current areas of
                investigation.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Research projects</h3>
              <p>
                Highlight ongoing or completed projects, collaborations, and
                outcomes.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Publications</h3>
              <p>
                List journal papers, conference papers, book chapters, and
                publication links.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section thesis" id="thesis">
        <div className="sectionTag">03 — THESIS & GUIDANCE</div>
        <div className="sectionBody">
          <p className="eyebrow">ACADEMIC MENTORSHIP</p>
          <h2>
            Supporting the next
            <br />
            generation of <em>researchers.</em>
          </h2>
          <p className="sectionIntro">
            A dedicated space to showcase thesis guidance and research
            supervision. Add verified details to make your academic contribution
            easy for students, researchers, and collaborators to explore.
          </p>
          <div className="thesisPanel">
            <div>
              <span className="panelLabel">THESIS PORTFOLIO</span>
              <h3>Research guidance & scholarly work</h3>
            </div>
            <ul>
              <li>Thesis topics and abstracts <span>↗</span></li>
              <li>Student research projects <span>↗</span></li>
              <li>Research outcomes and presentations <span>↗</span></li>
            </ul>
            <p className="panelHint">
              Replace these prompts with your actual thesis titles, student
              details (with permission), abstracts, and links to accessible
              documents.
            </p>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="sectionTag">04 — CONTACT</div>
        <div className="contactContent">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>
            Have a research idea
            <br />
            or academic enquiry?
          </h2>
          <p className="contactIntro">
            For academic discussions, research collaboration, or thesis-related
            enquiries, feel free to get in touch.
          </p>
          <a className="emailLink" href={`mailto:${email}`}>
            {email} <span>↗</span>
          </a>
          <div className="contactMeta">
            <div>
              <small>PHONE</small>
              <a href={`tel:${phone}`}>{phone}</a>
            </div>
            <div>
              <small>LINKEDIN</small>
              <a href={linkedin} target="_blank" rel="noreferrer">
                Connect on LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
        <footer>
          <a className="brand" href="#home">
            AK<span>.</span>
          </a>
          <p>
            © {new Date().getFullYear()} Abdul Kalam. Academic portfolio.
          </p>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>
      </section>
    </main>
  );
}
