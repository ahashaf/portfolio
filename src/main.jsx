import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Icon from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import TechGlobe, { TECHNOLOGIES } from "./TechGlobe.jsx";
import {
  areas,
  credibility,
  credentials,
  education,
  experience,
  links,
  openSource,
  projects,
} from "./content.js";
import "./style.css";

const NAV_SECTIONS = [
  ["Projects", "projects"],
  ["Open source", "open-source"],
  ["Skills", "skills"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

function read(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private browsing can reject writes; the site still works. */
  }
}

function Heading({ index, title, description, id }) {
  return (
    <Reveal className="section-heading">
      <span className="section-index">{index}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  );
}

function Profile() {
  // The photo is the real content; the monogram is only the fallback if the
  // file cannot load, so the image must never wait on a load handler to show.
  const [failed, setFailed] = useState(false);
  return (
    <div className="portrait">
      <span aria-hidden="true">
        Sa<span>.</span>
      </span>
      {!failed && (
        <img
          onError={() => setFailed(true)}
          loading="lazy"
          decoding="async"
          width="400"
          height="400"
          src="./profile.jpg"
          alt="Shafeeq Ahmad M"
        />
      )}
    </div>
  );
}

function GeofencePreview({ inside }) {
  return (
    <div className="geo-media" aria-hidden="true">
      <span className="geo-grid" />
      <span className="geo-block geo-block--one" />
      <span className="geo-block geo-block--two" />
      <span className="geo-block geo-block--three" />
      <span className="geo-block geo-block--four" />
      <span className="geo-road geo-road--horizontal" />
      <span className="geo-road geo-road--vertical" />
      <span className="geo-radius" />
      <span className="geo-radius geo-radius--pulse" />
      <span className="geo-office">
        <Icon name="pin" size={15} />
      </span>
      <span
        className={`geo-marker ${inside ? "is-inside" : "is-outside"}`}
      />
      <div className="geo-hud">
        <span className="geo-hud-title">
          <Icon name="compass" size={13} /> GeoAttend <em>SIMULATION</em>
        </span>
      </div>
      <span className={`geo-state ${inside ? "is-in" : "is-out"}`}>
        {inside ? "Inside · 32 m" : "Outside · 145 m"}
      </span>
      <span className="geo-legend">Illustrative 100 m geofence</span>
    </div>
  );
}

function TravelPreview() {
  return (
    <div className="travel-media">
      <img
        className="travel-shot"
        src="./art/travel-live.webp"
        alt="Travel Explorer homepage: site navigation, a large hero headline reading “Explore the World, One Journey at a Time”, and two calls to action"
        loading="lazy"
        decoding="async"
        width="1200"
        height="750"
      />
      <span className="travel-phone" aria-hidden="true">
        <img
          src="./art/travel-mobile.webp"
          alt=""
          loading="lazy"
          decoding="async"
          width="390"
          height="780"
        />
      </span>
      <span className="media-tag">Live site</span>
    </div>
  );
}

function ProjectDetails({ details }) {
  return (
    <details className="project-details">
      <summary>
        <span>Technical details</span>
        <Icon name="chevronDown" size={16} />
      </summary>
      <dl className="detail-list">
        {details.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              {item.list ? (
                <ul>
                  {item.list.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              ) : (
                item.body
              )}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

function ProjectCard({ project, index, inside, setInside }) {
  const live = Boolean(project.demo);
  return (
    <Reveal className="project-slot" delay={index * 110}>
      <article className="project-card">
        <a
          className="project-media"
          href={project.demo || project.source}
          target="_blank"
          rel="noreferrer"
          aria-label={
            live
              ? `Open the ${project.title} live demo in a new tab`
              : `Open the ${project.title} repository in a new tab`
          }
        >
          {project.preview === "geofence" ? (
            <GeofencePreview inside={inside} />
          ) : (
            <TravelPreview />
          )}
          <span className="media-open">
            {live ? "Live demo" : "Repository"}
            <Icon name="arrowUpRight" size={14} />
          </span>
        </a>

        <div className="project-body">
          <p className="project-stack">{project.kind}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>

          {project.preview === "geofence" && (
            <>
              <p className="sr-only" aria-live="polite">
                {inside
                  ? "Simulated location: inside the office radius, 32 metres from the office."
                  : "Simulated location: outside the office radius, 145 metres from the office."}
              </p>
              <div
                className="segmented"
                role="group"
                aria-label="Simulated employee location"
              >
                <button
                  type="button"
                  aria-pressed={inside}
                  onClick={() => setInside(true)}
                >
                  Inside office radius
                </button>
                <button
                  type="button"
                  aria-pressed={!inside}
                  onClick={() => setInside(false)}
                >
                  Outside radius
                </button>
              </div>
              <p className="sim-note">
                Simulation for illustration — not a live GPS reading.
              </p>
            </>
          )}

          <ProjectDetails details={project.details} />

          <p className="project-tech">
            <span>Built with</span> {project.stack.join(" · ")}
          </p>

          <div className="project-links">
            {live ? (
              <a
                className="text-link"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live demo <Icon name="arrowUpRight" size={15} />
              </a>
            ) : (
              <span className="project-note">
                <span className="note-dot" aria-hidden="true" /> Prototype · no
                public demo
              </span>
            )}
            <a
              className="text-link"
              href={project.source}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" size={15} /> Source code
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function OpenSourceCard({ project, index }) {
  return (
    <Reveal
      className={`os-slot${project.featured ? " os-slot--featured" : ""}`}
      delay={index * 90}
    >
      <article className={`os-card${project.featured ? " is-featured" : ""}`}>
        <div className="os-head">
          <div>
            <p className="project-stack">{project.repo}</p>
            <h3>{project.name}</h3>
            {project.programme && (
              <p className="os-programme">{project.programme}</p>
            )}
          </div>
          <a
            className="text-link"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            Repository <Icon name="arrowUpRight" size={14} />
          </a>
        </div>

        <p className="os-desc">{project.description}</p>

        <ul className="os-points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="pr-list">
          {project.prs.map((pr) => (
            <a
              className="pr-row"
              key={pr.number}
              href={pr.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Pull request ${pr.number}: ${pr.title} (${pr.merged})`}
            >
              <span className="pr-number">#{pr.number}</span>
              <span className="pr-title">{pr.title}</span>
              <span className="pr-status">
                <Icon name="check" size={13} /> {pr.merged}
              </span>
            </a>
          ))}
        </div>

        <p className="os-stack">{project.stack}</p>
      </article>
    </Reveal>
  );
}

function App() {
  const [theme, setTheme] = useState(() => read("studio-theme", "light"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [inside, setInside] = useState(true);
  const [globePaused, setGlobePaused] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save("studio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0c1014" : "#f4efe6");
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 120) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        // Return focus to the control that opened the menu.
        menuButton.current?.focus();
      }
    };
    // Opening with the keyboard or a screen reader should land inside the
    // menu rather than skipping past it to the hero content.
    const focusMenu = window.setTimeout(() => {
      document.querySelector("#site-nav a")?.focus();
    }, 60);
    const desktop = window.matchMedia("(min-width: 860px)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.clearTimeout(focusMenu);
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const nodes = NAV_SECTIONS.map(([, id]) => document.getElementById(id)).filter(
      Boolean,
    );
    if (!nodes.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap bar">
          <a href="#main" className="brand">
            <img src="./art/mark.svg" alt="" width="30" height="30" />
            <span>
              Shafeeq Ahmad<span className="period">.</span>
            </span>
          </a>

          <nav
            id="site-nav"
            className="site-nav"
            data-open={menuOpen}
            aria-label="Portfolio sections"
          >
            {NAV_SECTIONS.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => {
                  setMenuOpen(false);
                  // Move focus to the section the link targets so keyboard and
                  // screen-reader users continue from there, not from the
                  // menu that has just been hidden.
                  window.setTimeout(() => {
                    document
                      .getElementById(id)
                      ?.focus({ preventScroll: true });
                  }, 80);
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="tools">
            <button
              type="button"
              className="icon-btn"
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } theme`}
              title="Switch theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
            </button>
            <button
              type="button"
              ref={menuButton}
              className="icon-btn menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={19} />
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <i aria-hidden="true" /> Student developer
            </p>
            <h1 id="hero-title">
              Shafeeq
              <br /> <em>Ahmad M.</em>
            </h1>
            <p className="role">C++ · Web development · Open source</p>
            <p className="intro">
              I build responsive interfaces with HTML, CSS, JavaScript and
              TypeScript, practise data structures and algorithms in C++, and
              contribute patches to open-source libraries including XAD and
              Cradle.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#projects">
                Explore my work <Icon name="arrowDown" size={16} />
              </a>
              <a className="btn btn-ghost" href="./resume.pdf" download>
                <Icon name="download" size={16} />
                Résumé
              </a>
            </div>
            <ul className="credit-strip" aria-label="At a glance">
              {credibility.map((item) => (
                <li key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            <p className="hero-availability">
              <i aria-hidden="true" /> Open to 2027 software engineering
              internships and open-source collaboration.
            </p>
            <div className="hero-meta">
              <span>
                <Icon name="pin" size={15} /> Chennai, India
              </span>
              <span>
                <Icon name="book" size={16} /> B.Tech IT ’29
              </span>
            </div>
          </div>

          <Reveal className="hero-visual" delay={120}>
            <figure className="globe-panel">
              <figcaption className="panel-head">
                <span>Tech stack</span>
                <span className="panel-badge">3D</span>
              </figcaption>
              <TechGlobe paused={globePaused} />
              <div className="panel-foot">
                <span>
                  <i aria-hidden="true" />{" "}
                  {globePaused ? "Rotation paused" : "Auto-rotating"}
                </span>
                <span className="panel-foot-tools">
                  <button
                    type="button"
                    className="globe-toggle"
                    aria-pressed={globePaused}
                    onClick={() => setGlobePaused((paused) => !paused)}
                  >
                    <Icon name={globePaused ? "play" : "pause"} size={12} />
                    {globePaused ? "Resume" : "Pause"}
                  </button>
                  <small>{TECHNOLOGIES.length} technologies</small>
                </span>
              </div>
            </figure>
          </Reveal>
        </section>

        <section
          id="projects"
          tabIndex={-1}
          aria-labelledby="projects-title"
        >
          <Heading
            index="01"
            id="projects-title"
            title="Selected projects"
            description="Two builds, each with the problem, my approach, and an honest status."
          />
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                inside={inside}
                setInside={setInside}
              />
            ))}
          </div>
        </section>

        <section
          id="open-source"
          tabIndex={-1}
          aria-labelledby="open-source-title"
        >
          <Heading
            id="open-source-title"
            index="02"
            title="Open-source contributions"
            description="Four merged pull requests across two upstream projects, reviewed and tested before merge."
          />
          <div className="os-grid">
            {openSource.map((project, index) => (
              <OpenSourceCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>

        <section id="skills" tabIndex={-1} aria-labelledby="skills-title">
          <Heading id="skills-title" index="03" title="Technical skills" />
          <div className="skill-grid">
            {areas.map((area, index) => (
              <Reveal
                key={area.title}
                className="tile-slot"
                delay={index * 90}
              >
                <article className="tile">
                  <span className="icon">
                    <Icon name={area.icon} />
                  </span>
                  <h3>{area.title}</h3>
                  <small>{area.meta}</small>
                  <p>{area.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="about"
          tabIndex={-1}
          className="about"
          aria-labelledby="about-title"
        >
          <Reveal className="portrait-slot">
            <Profile />
          </Reveal>
          <div>
            <Heading id="about-title" index="04" title="About me" />
            <Reveal>
              <p className="lead">
                I’m studying Information Technology at St. Joseph’s College of
                Engineering, exploring how software goes from an idea to a tool
                someone can rely on.
              </p>
              <p>
                Open source has taught me to read unfamiliar code, ask focused
                questions, and revise a change after review. Teaching English to
                adult learners taught me a related skill: finding another
                explanation when the first one doesn’t land.
              </p>
            </Reveal>
          </div>
        </section>

        <section
          id="experience"
          tabIndex={-1}
          aria-labelledby="experience-title"
        >
          <Heading
            id="experience-title"
            index="05"
            title="Experience & education"
          />
          <div className="history-grid">
            <div>
              <h3 className="col-title">
                <Icon name="briefcase" size={16} /> Experience
              </h3>
              <ol className="timeline timeline--work">
                {experience.map((item, index) => (
                  <Reveal
                    as="li"
                    className="timeline-item"
                    key={item.title}
                    delay={index * 90}
                  >
                    <span className="timeline-icon">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <div>
                      <small>{item.date}</small>
                      <h4>{item.title}</h4>
                      {item.place && <p className="timeline-place">{item.place}</p>}
                      <p>{item.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="col-title">
                <Icon name="graduation" size={17} /> Education
              </h3>
              <ol className="timeline timeline--study">
                {education.map((item, index) => (
                  <Reveal
                    as="li"
                    className="timeline-item"
                    key={item.title}
                    delay={index * 90}
                  >
                    <span className="timeline-icon">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <div>
                      <small>{item.date}</small>
                      <h4>{item.title}</h4>
                      {item.place && <p className="timeline-place">{item.place}</p>}
                      {item.body && <p>{item.body}</p>}
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="credentials" aria-labelledby="credentials-title">
          <Heading
            id="credentials-title"
            index="06"
            title="Certifications & training"
          />
          {links.credly && (
            <Reveal className="credly-row">
              <a
                className="text-link"
                href={links.credly}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="badge" size={16} /> View badge wallet on Credly
                <Icon name="arrowUpRight" size={14} />
              </a>
            </Reveal>
          )}
          <ul className="creds">
            {credentials.map((credential, index) => (
              <Reveal
                as="li"
                className="cred"
                key={credential.name}
                delay={(index % 2) * 60}
              >
                <span className="cred-icon">
                  <Icon name="badge" size={18} />
                </span>
                <div className="cred-copy">
                  <strong>{credential.name}</strong>
                  <small>{credential.issuer}</small>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>

        <section id="contact" tabIndex={-1} aria-labelledby="contact-title">
          <Reveal className="contact-panel">
            <div className="contact-glow" aria-hidden="true" />
            <Heading
              index="07"
              id="contact-title"
              title="Get in touch"
              description="I’m looking for a 2027 software engineering internship and welcome open-source collaboration. The quickest way to reach me is LinkedIn."
            />
            <div className="actions">
              <a
                className="btn btn-primary"
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" size={17} /> Connect on LinkedIn
              </a>
              <a
                className="btn btn-ghost"
                href={links.github}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" size={17} /> GitHub profile
              </a>
              <a className="btn btn-ghost" href="./resume.pdf" download>
                <Icon name="download" size={16} /> Download résumé
              </a>
              {links.credly && (
                <a
                  className="btn btn-ghost"
                  href={links.credly}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="badge" size={16} /> Credly badges
                </a>
              )}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Shafeeq Ahmad M</span>
          <div className="footer-links">
            <a href={links.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <Icon name="github" size={16} />
            </a>
            <a
              href={links.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="linkedin" size={16} />
            </a>
            <a
              href={links.x}
              aria-label="x"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="x" size={13} />
            </a>
            <a href="#main">
              Back to top <Icon name="arrowUpRight" size={14} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
