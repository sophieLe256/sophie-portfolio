import "./App.css";
import portrait from "./assets/sophie-portrait.webp";
import aurelle from "./assets/aurelle.webp";
import tracktrek from "./assets/tracktrek.webp";
import commerce from "./assets/bad-rabbits.webp";
import soleFusion from "./assets/solefusion.webp";
import resume from "./assets/BaoNhi_resume.pdf";

const projects = [
  {
    index: "01",
    name: "Aurelle Nail Lounge",
    label: "Full-stack booking platform",
    description: "A database-backed salon experience with live availability, conflict prevention, secure customer rescheduling, cancellation, and CI quality gates.",
    stack: ["React", "TypeScript", "Cloudflare D1", "Drizzle", "GitHub Actions"],
    href: "https://github.com/sophieLe256/Aruelle-Nail-Louge",
    accent: "plum",
    image: aurelle,
    imageAlt: "Aurelle Nail Lounge homepage with salon photography and online booking links",
  },
  {
    index: "02",
    name: "TrackTrek",
    label: "Courier tracking and route planning",
    description: "A Georgia State capstone application combining interactive maps, optimized routes, notifications, and authenticated user workflows.",
    stack: ["React", "Django", "Google Maps", "REST APIs"],
    href: "https://github.com/sophieLe256/CSC-SWE-Group3",
    accent: "blue",
    image: tracktrek,
    imageAlt: "TrackTrek capstone poster with a preview of the courier tracking website",
  },
  {
    index: "03",
    name: "Bad Rabbits",
    label: "Cloud-deployed web application",
    description: "A full-stack shopping experience with catalog filtering, pagination, and protected administrative access.",
    stack: ["React", "Node.js", "MySQL", "AWS"],
    href: "https://github.com/sophieLe256/Web-project",
    accent: "amber",
    image: commerce,
    imageAlt: "Funny Bunny storefront, product catalog, account screens, and checkout",
  },
  {
    index: "04",
    name: "SoleFusion Hub",
    label: "Flutter mobile shopping app",
    description: "A mobile sneaker storefront with Firebase sign-in, product browsing, favorites, a shopping cart, and order history.",
    stack: ["Flutter", "Dart", "Firebase Authentication"],
    href: "https://github.com/sophieLe256/mobile_final_app_project",
    accent: "teal",
    image: soleFusion,
    imageAlt: "SoleFusion Hub mobile app screenshots from the project README",
  },
];

const capabilities = [
  ["Frontend", "React, Angular, JavaScript, TypeScript, Flutter, responsive UI, accessibility"],
  ["Backend", "Java, C#, ASP.NET Core, Node.js, Python, REST APIs, EF Core"],
  ["Cloud & delivery", "Azure, AWS, Docker, GitHub Actions, CI/CD, architecture analysis"],
  ["Data", "SQL, MySQL, Cloudflare D1, database design, query analysis"],
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function ExternalIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-9 9M19 14v5H5V5h5" /></svg>;
}

function App() {
  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Bao Nhi (Sophie) Le home">
          <span>SL</span><strong>Bao Nhi (Sophie) Le</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
        <a className="nav-cta" href="mailto:ble20304@gmail.com">Let’s talk <ArrowIcon /></a>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy">
            <p className="kicker"><span /> Associate Software Engineer · Cloud-minded builder</p>
            <h1>I design and build <em>thoughtful</em> digital products.</h1>
            <p className="hero-lede">
              I’m Bao Nhi (Sophie) Le, an associate software engineer building reliable web experiences—from polished interfaces to cloud-ready systems.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button ghost" href={resume} target="_blank" rel="noreferrer">View résumé <ExternalIcon /></a>
            </div>
            <div className="proof-row" aria-label="Career highlights">
              <div><strong>3.61</strong><span>CS GPA</span></div>
              <div><strong>2×</strong><span>Azure certified</span></div>
              <div><strong>Full stack</strong><span>UI to cloud</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Portrait of Bao Nhi (Sophie) Le">
            <div className="portrait-frame"><img src={portrait} alt="Bao Nhi (Sophie) Le, software engineer" width="800" height="1025" fetchPriority="high" /></div>
            <div className="availability"><i /> Open to Atlanta & remote opportunities</div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </section>

        <section className="marquee" aria-label="Technical focus">
          <div>REACT <span>✦</span> ASP.NET CORE <span>✦</span> AZURE <span>✦</span> JAVA <span>✦</span> CLOUD ARCHITECTURE <span>✦</span> USER EXPERIENCE</div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-heading">
            <div><p className="kicker">Selected work</p><h2>Products with purpose.</h2></div>
            <p>Recent projects that show how I approach product design, backend logic, data, and delivery as one connected system.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.accent}`} key={project.name}>
                <div className="project-top"><span>{project.index}</span><span>{project.label}</span></div>
                <a className="project-art" href={project.image} target="_blank" rel="noreferrer" aria-label={`Open full-size ${project.name} project image (new tab)`}>
                  <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
                  <span className="project-image-caption" aria-hidden="true">View image <ExternalIcon /></span>
                </a>
                <div className="project-copy">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <a href={project.href} target="_blank" rel="noreferrer">View project <ExternalIcon /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-heading compact">
            <div><p className="kicker">Experience</p><h2>Enterprise thinking,<br />human-centered execution.</h2></div>
          </div>
          <div className="experience-grid">
            <div className="timeline-card">
              <div className="role-head"><div><span>2026 — Present</span><h3>Associate Software Engineer</h3><p>Capgemini · Nashville, TN</p></div><b>CG</b></div>
              <ul>
                <li>Support enterprise modernization work across application, data, infrastructure, and delivery teams.</li>
                <li>Translate technical findings into architecture diagrams, migration recommendations, and implementation-ready work items.</li>
                <li>Contribute to CI/CD, Azure authentication, performance analysis, and cross-functional project delivery.</li>
              </ul>
              <article className="timeline-entry">
                <div className="role-head">
                  <div><span>Mar – May 2025</span><h3>MEAN Stack Developer Intern</h3><p>Antra, Inc. · Remote</p></div>
                  <b aria-hidden="true">AN</b>
                </div>
                <ul>
                  <li>Implemented full-stack features connecting Angular interfaces to Node.js and Express APIs backed by MongoDB.</li>
                  <li>Worked with developers and mentors through sprint planning and peer code reviews to refine features.</li>
                </ul>
              </article>
            </div>
            <div className="cert-card">
              <p className="kicker">Credentials</p>
              <div><span>Microsoft</span><strong>Azure Fundamentals</strong><small>AZ-900 · 2026</small></div>
              <div><span>Microsoft</span><strong>Azure Developer Associate</strong><small>AZ-204 · 2026</small></div>
              <div><span>Georgia State University</span><strong>B.S. Computer Science</strong><small>Dec 2024 · GPA 3.61</small></div>
            </div>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="about-intro">
            <p className="kicker">How I work</p>
            <h2>Curious by nature.<br /><em>Practical</em> by design.</h2>
            <p>I care about the details users feel and the engineering decisions they never have to see. My background spans frontend craft, backend systems, cloud architecture, and consulting—so I can connect the whole product story.</p>
          </div>
          <div className="capability-list">
            {capabilities.map(([title, detail], index) => (
              <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{detail}</p></div>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <p className="kicker">Let’s build something useful</p>
          <h2>Have a role, idea, or<br />interesting problem?</h2>
          <a href="mailto:ble20304@gmail.com">ble20304@gmail.com <ArrowIcon /></a>
          <div className="contact-links">
            <a href="https://github.com/sophieLe256" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/sophie-le-1a2614201/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={resume} target="_blank" rel="noreferrer">Résumé</a>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} Bao Nhi (Sophie) Le</span><span>Designed with intention. Built with React.</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
