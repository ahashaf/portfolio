import React, { memo, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Cursor from "./Cursor.jsx";
import Icon from "./Icons.jsx";
import Logo from "./Logo.jsx";
import Reveal from "./Reveal.jsx";
import TechGlobe, { TECHNOLOGIES } from "./TechGlobe.jsx";
import {
  credibility,
  credentials,
  education,
  experience,
  links,
  openSource,
  projects,
  skills,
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

const ISSUER_LOGOS = {
  GitHub: "github",
  MongoDB: "mongodb",
  "AWS Academy": "amazonwebservices",
};

// Real screens captured from the Namma Seva demo with the sample citizen account.
const NAMMA_SCREENS = [
  {
    id: "dashboard",
    label: "Dashboard",
    caption: "Citizen dashboard",
    icon: "dashboard",
    path: "/app/dashboard",
    src: "./art/namma-dashboard.webp",
    alt: "Namma Seva citizen dashboard with quick actions, next steps, scheme matches and document reminders for sample citizen Kavitha Raman",
  },
  {
    id: "assistant",
    label: "AI assistant",
    caption: "AI assistant",
    icon: "sparkles",
    path: "/app/assistant",
    src: "./art/namma-assistant.webp",
    alt: "Namma Seva AI assistant answering a question about eligible government schemes with cards for PM Ujjwala, Ayushman Bharat and CM Comprehensive Health Insurance",
  },
  {
    id: "schemes",
    label: "Schemes",
    caption: "Scheme recommendations",
    icon: "search",
    path: "/app/schemes",
    src: "./art/namma-schemes.webp",
    alt: "Namma Seva scheme finder showing nine schemes, eligibility counts and cards for Ayushman Bharat, CM Comprehensive Health Insurance and PM Ujjwala",
  },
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

// GeoAttend: a floating phone mockup with a simulated geofence and check-in
// flow. All distances are illustrative; no device location is requested.
function GeoPhone({ inside, checkedIn, onCheckIn }) {
  const reduce = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 170, damping: 20, mass: 0.45 });
  const springY = useSpring(tiltY, { stiffness: 170, damping: 20, mass: 0.45 });
  const rotateX = useTransform(springX, (value) => 5 + value);
  const rotateY = useTransform(springY, (value) => -15 + value);

  const handleMove = (event) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(ny * -10);
    tiltY.set(nx * 16);
  };
  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div
      className="phone-stage"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="phone-glow" aria-hidden="true" />
      <motion.div
        className="phone"
        style={{ rotateX, rotateY }}
        data-inside={inside}
        data-checked={checkedIn}
      >
        <span className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          <div className="phone-status" aria-hidden="true">
            <span>9:41</span>
            <span className="phone-signal">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="phone-appbar">
            <span className="phone-brand">
              <span className="phone-brand-mark">
                <Icon name="pin" size={11} />
              </span>
              GeoAttend
            </span>
            <span className="phone-sim">SIM</span>
          </div>

          <div className="phone-heading">
            <small>Office attendance</small>
            <strong>
              {checkedIn
                ? "You’re checked in"
                : inside
                  ? "Ready to check in"
                  : "Outside the office"}
            </strong>
          </div>

          <div
            className={`phone-map ${inside ? "is-inside" : "is-outside"}`}
            aria-hidden="true"
          >
            <span className="phone-road phone-road--h" />
            <span className="phone-road phone-road--v" />
            <span className="phone-geofence" />
            <span className="phone-geofence phone-geofence--pulse" />
            <span className="phone-office">
              <Icon name="pin" size={10} />
            </span>
            <span className="phone-marker" />
            <span className="phone-map-tag">{inside ? "32 m" : "145 m"}</span>
          </div>

          <div className={`phone-statusline ${inside ? "is-in" : "is-out"}`}>
            <span className="phone-statusline-icon">
              <Icon name={inside ? "check" : "pin"} size={11} />
            </span>
            <div>
              <strong>
                {inside
                  ? "Inside the office radius"
                  : "Outside the office radius"}
              </strong>
              <small>100 m geofence · illustrative</small>
            </div>
          </div>

          <button
            type="button"
            className={`phone-cta${checkedIn ? " is-checked" : ""}`}
            onClick={onCheckIn}
            disabled={!inside}
            aria-label={
              !inside
                ? "Simulated check-in unavailable outside the office radius"
                : checkedIn
                  ? "Simulated check-out: currently checked in at 9:41"
                  : "Simulated check-in at the office"
            }
          >
            <span>
              {checkedIn
                ? "Checked in · 9:41"
                : inside
                  ? "Check in now"
                  : "Move inside to check in"}
            </span>
            {inside && (
              <Icon name={checkedIn ? "check" : "arrowRight"} size={12} />
            )}
          </button>

          <div className="phone-tabs" aria-hidden="true">
            <span className="is-active" />
            <span />
            <span />
            <span />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Travel Explorer: the real site screenshot inside browser chrome, layered
// with the real mobile screenshot. No generated or invented UI.
const TravelMockup = memo(function TravelMockup() {
  return (
    <div className="travel-stage">
      <span className="travel-stage-glow" aria-hidden="true" />
      <div className="browser">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-url">
            <Icon name="lock" size={9} />
            ahashaf.github.io/Travel-Explorer
          </span>
          <span className="browser-menu">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="browser-view">
          <img
            className="travel-shot"
            src="./art/travel-live.webp"
            alt="Travel Explorer homepage: site navigation, a large hero headline reading “Explore the World, One Journey at a Time”, and two calls to action"
            loading="lazy"
            decoding="async"
            width="1200"
            height="750"
          />
        </div>
      </div>
      <div className="travel-device" aria-hidden="true">
        <span className="travel-device-notch" />
        <img
          src="./art/travel-mobile.webp"
          alt=""
          loading="lazy"
          decoding="async"
          width="390"
          height="780"
        />
      </div>
    </div>
  );
});

// Namma Seva: real screens from the app inside browser chrome, with a glass
// hackathon badge over the preview. The active screen changes from the
// controls in the card body, so the two stay in sync.
const NammaMockup = memo(function NammaMockup({ screen }) {
  const reduce = useReducedMotion();
  const active = NAMMA_SCREENS.find((item) => item.id === screen) ?? NAMMA_SCREENS[0];

  useEffect(() => {
    NAMMA_SCREENS.forEach((item) => {
      const preload = new Image();
      preload.src = item.src;
    });
  }, []);

  return (
    <div className="namma-stage">
      <span className="namma-stage-glow" aria-hidden="true" />
      <span className="namma-ghost namma-ghost--one" aria-hidden="true" />
      <span className="namma-ghost namma-ghost--two" aria-hidden="true" />
      <div className="browser namma-browser">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-url">
            <Icon name="lock" size={9} />
            namma-seva.vercel.app{active.path}
          </span>
          <span className="browser-menu">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="browser-view namma-view">
          <motion.img
            key={active.id}
            className="namma-shot"
            src={active.src}
            alt={active.alt}
            width="1600"
            height="1000"
            loading="lazy"
            decoding="async"
            initial={reduce ? false : { opacity: 0, scale: 1.018 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.36, ease: [0.22, 0.61, 0.36, 1] }}
          />
        </div>
      </div>
      <div className="namma-badge-lens" aria-hidden="true" />
      <div className="namma-badge-label" aria-hidden="true">
        <Icon name="users" size={12} /> Hackathon Team Project
      </div>
    </div>
  );
});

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

function ProjectCard({
  project,
  index,
  inside,
  setInside,
  checkedIn,
  onCheckIn,
}) {
  const live = Boolean(project.demo);
  const preview = project.preview || "travel";
  const geofence = preview === "geofence";
  const namma = preview === "namma";
  const [nammaScreen, setNammaScreen] = useState("dashboard");
  const nammaActive =
    NAMMA_SCREENS.find((screen) => screen.id === nammaScreen) ??
    NAMMA_SCREENS[0];
  const announcement = !inside
    ? "Simulated location: outside the office radius, 145 metres from the office."
    : checkedIn
      ? "Simulated location: inside the office radius, 32 metres from the office. Checked in at 9:41."
      : "Simulated location: inside the office radius, 32 metres from the office. Not checked in.";

  return (
    <Reveal className={`project-slot project-slot--${preview}`} delay={index * 110}>
      <article className={`project-card project-card--${preview}`}>
        <div className="project-media">
          {geofence ? (
            <GeoPhone
              inside={inside}
              checkedIn={checkedIn}
              onCheckIn={onCheckIn}
            />
          ) : namma ? (
            <NammaMockup screen={nammaScreen} />
          ) : (
            <TravelMockup />
          )}
        </div>

        <div className="project-body">
          <p className="project-stack">{project.kind}</p>
          <h3>{project.title}</h3>

          {namma && (
            <div className="project-tags">
              <span className="project-tag project-tag--team">
                <Icon name="users" size={12} /> {project.team}
              </span>
              <span className="project-tag">{project.event}</span>
              <span className="project-tag">{project.theme}</span>
            </div>
          )}

          <p className="project-summary">{project.summary}</p>

          {namma && (
            <>
              <div
                className="segmented namma-screens"
                role="group"
                aria-label="Namma Seva preview screens"
              >
                {NAMMA_SCREENS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={nammaScreen === item.id}
                    onClick={() => setNammaScreen(item.id)}
                  >
                    <Icon name={item.icon} size={13} /> {item.label}
                  </button>
                ))}
              </div>
              <p className="namma-caption" aria-live="polite">
                {nammaActive.caption} · real app screen with sample data
              </p>
              {project.techLogos && (
                <ul className="project-logos" aria-label="Technology stack">
                  {project.techLogos.map((tech) => (
                    <li key={tech.name}>
                      <Logo name={tech.logo} size={14} />
                      <span>{tech.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {geofence && (
            <>
              <p className="sr-only" aria-live="polite">
                {announcement}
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
              <Icon name="github" size={15} />{" "}
              {project.sourceLabel || "Source code"}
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
            <p className="project-stack">
              <Icon name="branch" size={12} /> {project.repo}
            </p>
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
              <span className="pr-node" aria-hidden="true">
                <Icon name="merge" size={12} />
              </span>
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
  const [theme, setTheme] = useState(() => read("studio-theme", "dark"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [inside, setInside] = useState(true);
  const [checkedIn, setCheckedIn] = useState(false);
  const [globePaused, setGlobePaused] = useState(false);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  });
  const menuButton = useRef(null);
  const navRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const mergedPrs = openSource.reduce(
    (total, project) => total + project.prs.length,
    0,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save("studio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0b1018" : "#f4efe6");
  }, [theme]);

  // Single source of truth for the header state and the active section.
  // Each scroll event reads the current scroll position directly, so rapid
  // scrolling, interrupted smooth scrolls and anchor jumps all converge on the
  // latest position. The reading line sits below the sticky header, the top
  // zone always clears the indicator, and the bottom of the page selects the
  // last section even when that section is shorter than the reading line.
  useEffect(() => {
    const sections = NAV_SECTIONS.map(([, id]) => document.getElementById(id)).filter(
      Boolean,
    );
    const header = document.querySelector(".site-header");
    const scroller = document.scrollingElement || document.documentElement;
    const lastSection = sections[sections.length - 1] ?? null;
    const update = () => {
      const y = scroller.scrollTop;
      const viewport = scroller.clientHeight || window.innerHeight;
      const maxScroll = Math.max(0, scroller.scrollHeight - viewport);
      setScrolled(y > 8);
      if (y < 120) {
        setActive("");
        return;
      }
      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      const line = headerBottom + (viewport - headerBottom) * 0.35;
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
        else break;
      }
      // A short final section may never reach the reading line. Once the page
      // is at the bottom (2px tolerance for fractional scroll positions) and
      // the section is visible, it becomes active. Re-checked on layout
      // dimension changes so late height shifts do not leave stale state.
      if (
        lastSection &&
        current !== lastSection.id &&
        y >= maxScroll - 2 &&
        lastSection.getBoundingClientRect().top < viewport
      ) {
        current = lastSection.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const layoutObserver = new ResizeObserver(update);
    layoutObserver.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      layoutObserver.disconnect();
    };
  }, []);

  // Sliding active-section pill. Its position is measured from the active
  // link and animated with transform only.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const link = nav.querySelector('a[aria-current="true"]');
      const desktop = window.matchMedia("(min-width: 860px)").matches;
      if (!link || !desktop) {
        setIndicator((prev) =>
          prev.visible ? { ...prev, visible: false } : prev,
        );
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const rect = link.getBoundingClientRect();
      const next = {
        left: rect.left - navRect.left,
        width: rect.width,
        visible: true,
      };
      setIndicator((prev) =>
        prev.visible === next.visible &&
        Math.abs(prev.left - next.left) < 0.5 &&
        Math.abs(prev.width - next.width) < 0.5
          ? prev
          : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [active, menuOpen]);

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

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    const commit = () => {
      // Set the attribute synchronously so the view-transition snapshot sees
      // the new palette before the next paint.
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    if (document.startViewTransition && !reduceMotion) {
      const transition = document.startViewTransition(() => flushSync(commit));
      transition.ready.catch(() => {});
      transition.finished.catch(() => {});
      transition.updateCallbackDone.catch(() => {});
    } else {
      commit();
    }
  };

  const changeInside = (next) => {
    setInside(next);
    if (!next) setCheckedIn(false);
  };

  return (
    <>
      <Cursor />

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
            ref={navRef}
          >
            <span
              className="nav-indicator"
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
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
              onClick={toggleTheme}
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

        <section id="projects" tabIndex={-1} aria-labelledby="projects-title">
          <Heading
            index="01"
            id="projects-title"
            title="Selected projects"
            description="Three builds, each with the problem, how it was built, and an honest status."
          />
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                inside={inside}
                setInside={changeInside}
                checkedIn={checkedIn}
                onCheckIn={() => setCheckedIn((value) => !value)}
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
          <Reveal className="os-stats">
            <div>
              <strong>{mergedPrs}</strong>
              <span>merged pull requests</span>
            </div>
            <div>
              <strong>{openSource.length}</strong>
              <span>upstream repositories</span>
            </div>
            <div>
              <strong>2</strong>
              <span>open-source programmes</span>
            </div>
          </Reveal>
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
          <Heading
            id="skills-title"
            index="03"
            title="Technical skills"
            description="The languages, tools and platforms I use, grouped by where they fit in a build."
          />
          <div className="skill-grid">
            {skills.map((group, index) => (
              <Reveal
                key={group.title}
                className="skill-slot"
                delay={(index % 3) * 70}
              >
                <article
                  className={`skill-group${group.learning ? " is-learning" : ""}`}
                >
                  <div className="skill-head">
                    <span className="icon">
                      <Icon name={group.icon} size={18} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <p className="skill-body">{group.body}</p>
                  <ul className="skill-list">
                    {group.items.map((item) => (
                      <li className="skill-item" key={item.name}>
                        <span className="skill-logo">
                          {item.logo ? (
                            <Logo name={item.logo} size={20} />
                          ) : (
                            <Icon name={item.icon || "book"} size={16} />
                          )}
                        </span>
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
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
                <Logo name="credly" size={16} /> View badge wallet on Credly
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
                  {ISSUER_LOGOS[credential.issuer] ? (
                    <Logo name={ISSUER_LOGOS[credential.issuer]} size={20} />
                  ) : (
                    <Icon name="badge" size={18} />
                  )}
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
                  <Logo name="credly" size={15} /> Credly badges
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
