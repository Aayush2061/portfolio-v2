import JachaoGallery from "./JachaoGallery";

export default function Projects() {
  return (
    <section className="section wrap" id="work">
      <span className="legacy-anchor" id="projects" aria-hidden="true" />
      <div className="section-heading">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects with purpose.</h2>
        </div>
        <p className="section-intro">
          From a product serving real users to a carefully engineered AI
          backend. Here&apos;s what I&apos;ve been building.
        </p>
      </div>
      <article className="feature jachao">
        <div className="feature-copy">
          <div className="project-label">
            <span className="pill">Featured project</span>
            <span className="project-type">HEALTHTECH · MOBILE</span>
          </div>
          <h3>
            Jachao<span className="green-dot">.</span>
          </h3>
          <p className="project-lead">
            AI-powered healthcare assistance built for Nepal.
          </p>
          <p>
            Co-built and launched a React Native app with symptom assistance,
            medical report interpretation, first-aid guidance and health
            tracking. My role covered the mobile frontend, backend APIs,
            database and Next.js landing site. We preserved compatibility with
            existing app installs by keeping the original API version while
            introducing a new one.
          </p>
          <p className="project-note">
            Shipped case study · The backend is currently paused.
          </p>
          <div className="feature-metrics">
            <div>
              <strong>1K+</strong>
              <span>Google Play downloads</span>
            </div>
            <div>
              <strong>API versioning</strong>
              <span>Backward-compatible updates</span>
            </div>
          </div>
          <div className="tags">
            <span>React Native</span>
            <span>Node.js</span>
            <span>Flask</span>
            <span>MongoDB</span>
            <span>Gemini</span>
            <span>GCP</span>
          </div>
          <div className="project-links">
            <a
              className="button light"
              href="https://github.com/Aayush2061/jachaoo"
              target="_blank"
              rel="noopener"
            >
              Source code
            </a>
            <a
              className="button ghost"
              href="https://www.youtube.com/watch?v=QlfKv7_U2WQ"
              target="_blank"
              rel="noopener"
            >
              Watch demo
            </a>
            <a
              className="text-link"
              href="https://play.google.com/store/apps/details?id=com.jachao.app"
              target="_blank"
              rel="noopener"
            >
              Google Play
            </a>
          </div>
        </div>
        <JachaoGallery />
      </article>
      <article className="feature job">
        <div className="feature-copy">
          <div className="project-label">
            <span className="pill">AI engineering</span>
            <span className="project-type">API · AGENTS</span>
          </div>
          <h3>
            Job Tracker API<span className="green-dot">.</span>
          </h3>
          <p className="project-lead">
            A smarter way to organize job applications.
          </p>
          <p>
            A multi-user REST API with an AI assistant that can work with
            application data using natural-language tool calls. Built with
            secure access, clean API design and tests in mind.
          </p>
          <ul className="detail-list">
            <li>JWT authentication, resource ownership and validation</li>
            <li>Gemini tool calling and conversation history</li>
            <li>PostgreSQL, migrations, Docker and pytest</li>
          </ul>
          <div className="tags">
            <span>FastAPI</span>
            <span>Python</span>
            <span>PostgreSQL</span>
            <span>Gemini</span>
            <span>Docker</span>
            <span>pytest</span>
          </div>
          <div className="project-links">
            <a
              className="button primary"
              href="https://github.com/Aayush2061/job-tracker"
              target="_blank"
              rel="noopener"
            >
              Source code
            </a>
            <a
              className="button outline"
              href="https://job-tracker-5n9f.onrender.com/docs"
              target="_blank"
              rel="noopener"
            >
              API documentation
            </a>
          </div>
        </div>
        <div
          className="architecture"
          aria-label="Illustrative architecture of Job Tracker API"
        >
          <div className="terminal-top">
            <span className="traffic">
              <i></i>
              <i></i>
              <i></i>
            </span>
            <span>job-tracker / architecture</span>
          </div>
          <div className="arch-body">
            <p className="arch-caption">SYSTEM OVERVIEW</p>
            <div className="arch-node user-node">
              <span className="node-icon">01</span>
              <div>
                <strong>Authenticated user</strong>
                <small>Natural-language request</small>
              </div>
            </div>
            <div className="connector"></div>
            <div className="arch-node agent-node">
              <span className="node-icon">02</span>
              <div>
                <strong>Gemini agent</strong>
                <small>Tool selection & argument validation</small>
              </div>
            </div>
            <div className="connector"></div>
            <div className="arch-node api-node">
              <span className="node-icon">03</span>
              <div>
                <strong>FastAPI service</strong>
                <small>JWT · ownership checks · CRUD</small>
              </div>
            </div>
            <div className="connector"></div>
            <div className="arch-node db-node">
              <span className="node-icon">04</span>
              <div>
                <strong>PostgreSQL</strong>
                <small>Applications & conversation memory</small>
              </div>
            </div>
          </div>
          <div className="terminal-bottom">
            <span></span> User-scoped requests · tested access controls
          </div>
        </div>
      </article>
      <div className="more-work">
        <div className="more-heading">
          <h3>More builds</h3>
          <a
            href="https://github.com/Aayush2061"
            target="_blank"
            rel="noopener"
          >
            Explore my GitHub
          </a>
        </div>
        <div className="project-grid">
          <article className="small-project">
            <div className="small-icon">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M4 5h4l4 15h13l3-10H10" />
                <circle cx="14" cy="26" r="2" />
                <circle cx="25" cy="26" r="2" />
              </svg>
            </div>
            <p className="eyebrow">FULL-STACK WEB</p>
            <h4>E-commerce platform</h4>
            <p>
              Product management, secure authentication, shopping cart and
              orders in a full MERN application.
            </p>
            <div className="small-bottom">
              <span>React · Express · MongoDB</span>
              <a
                href="https://github.com/Aayush2061/ecommerce-webapp"
                target="_blank"
                rel="noopener"
              >
                Repository
              </a>
            </div>
          </article>
          <article className="small-project">
            <div className="small-icon">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M5 7h22v15H15l-7 5v-5H5z" />
                <path d="M10 12h12M10 16h8" />
              </svg>
            </div>
            <p className="eyebrow">REAL-TIME SYSTEMS</p>
            <h4>Real-time chat app</h4>
            <p>
              One-to-one messaging, typing indicators, online presence, WebRTC
              audio calling and cookie-based authentication.
            </p>
            <div className="small-bottom">
              <span>Socket.io · WebRTC · MERN</span>
              <a
                href="https://github.com/Aayush2061/whatsapp-clone"
                target="_blank"
                rel="noopener"
              >
                Repository
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
