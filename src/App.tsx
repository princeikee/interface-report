import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

type ArchiveItem = {
  id: string;
  title: string;
  label: string;
};

type Principle = {
  number: string;
  title: string;
  text: string;
};

const archiveItems: ArchiveItem[] = [
  { id: "01", title: "Wireframe Studies", label: "Structure" },
  { id: "02", title: "Dashboard Systems", label: "SaaS UI" },
  { id: "03", title: "Motion Notes", label: "Interaction" },
  { id: "04", title: "Component Rules", label: "Design System" },
  { id: "05", title: "Product Flows", label: "UX Mapping" },
  { id: "06", title: "Admin Interfaces", label: "Enterprise" },
];

const principles: Principle[] = [
  {
    number: "01",
    title: "Clarity before beauty",
    text: "The interface has to explain itself before it tries to impress anyone.",
  },
  {
    number: "02",
    title: "Motion with a job",
    text: "Animations should guide attention, reveal structure, and make transitions feel intentional.",
  },
  {
    number: "03",
    title: "Systems over screens",
    text: "Great UI is not one nice page. It is spacing, rhythm, components, states, and reusable rules.",
  },
];

function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroTitleRef = useRef<HTMLHeadingElement | null>(null);
  const archiveTrackRef = useRef<HTMLDivElement | null>(null);
  const objectRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroTitleRef.current,
        {
          y: 100,
          opacity: 0,
          letterSpacing: "-0.16em",
        },
        {
          y: 0,
          opacity: 1,
          letterSpacing: "-0.09em",
          duration: 1.25,
          ease: "power4.out",
        }
      );

      gsap.to(".hero-noise-card", {
        y: -80,
        rotate: -5,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-side-note", {
        y: 120,
        opacity: 0.15,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".marquee-track", {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: ".marquee-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      const archiveTrack = archiveTrackRef.current;

      if (archiveTrack) {
        const scrollDistance = archiveTrack.scrollWidth - window.innerWidth;

        gsap.to(archiveTrack, {
          x: -scrollDistance,
          ease: "none",
          scrollTrigger: {
            trigger: ".archive-section",
            start: "top top",
            end: () => `+=${scrollDistance}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      gsap
        .timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=3200",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
        .fromTo(
          ".stage-kicker",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.5 }
        )
        .fromTo(
          ".stage-title",
          { opacity: 0, y: 90, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8 },
          "<"
        )
        .to(
          objectRef.current,
          {
            rotate: 18,
            scale: 1.08,
            xPercent: -18,
            yPercent: -4,
            duration: 1,
          },
          "+=0.25"
        )
        .to(
          ".ui-card-one",
          {
            x: -260,
            y: -120,
            rotate: -12,
            opacity: 1,
            duration: 1,
          },
          "<"
        )
        .to(
          ".ui-card-two",
          {
            x: 260,
            y: -70,
            rotate: 10,
            opacity: 1,
            duration: 1,
          },
          "<"
        )
        .to(
          ".ui-card-three",
          {
            x: -180,
            y: 180,
            rotate: 8,
            opacity: 1,
            duration: 1,
          },
          "<"
        )
        .to(
          ".stage-title",
          {
            y: -80,
            opacity: 0.14,
            scale: 1.14,
            duration: 0.8,
          },
          "+=0.2"
        )
        .to(
          objectRef.current,
          {
            rotate: -14,
            scale: 0.92,
            xPercent: 22,
            yPercent: 5,
            duration: 1,
          },
          "<"
        )
        .to(
          ".stage-panel",
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
          },
          "<"
        )
        .to(
          ".stage-bg-word",
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
          },
          "<"
        )
        .to(
          ".ui-card-one",
          {
            x: -70,
            y: -210,
            rotate: 0,
            scale: 0.88,
            duration: 1,
          },
          "+=0.2"
        )
        .to(
          ".ui-card-two",
          {
            x: 70,
            y: -210,
            rotate: 0,
            scale: 0.88,
            duration: 1,
          },
          "<"
        )
        .to(
          ".ui-card-three",
          {
            x: 0,
            y: 205,
            rotate: 0,
            scale: 0.88,
            duration: 1,
          },
          "<"
        )
        .to(
          objectRef.current,
          {
            rotate: 0,
            scale: 1,
            xPercent: 0,
            yPercent: 0,
            duration: 1,
          },
          "<"
        )
        .to(".final-copy", {
          opacity: 1,
          y: 0,
          duration: 0.7,
        });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="site">
      <nav className="nav">
        <a href="#top" className="brand">
          <span>IR</span>
          Interface Report
        </a>

        <div className="nav-links">
          <a href="#archive">Archive</a>
          <a href="#motion">Motion</a>
          <a href="#principles">Principles</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="hero-grid-lines" />

        <div className="hero-topline">
          <span>Vol. 01</span>
          <span>UI/UX / Motion / Product Design</span>
          <span>2026 Edition</span>
        </div>

        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">Digital Interface Study</p>

            <h1 ref={heroTitleRef}>
              Designing interfaces that feel clear, premium, and alive.
            </h1>
          </div>

          <aside className="hero-side-note">
            <span>Featured report</span>
            <p>
              A sticky-scroll portfolio piece showing how messy product ideas
              become structured, usable, high-end interfaces.
            </p>
          </aside>
        </div>

        <div className="hero-noise-card">
          <div className="scan-lines" />
          <p>Interface motion archive</p>
          <h2>Clarity is the luxury.</h2>
          <span>Scroll to inspect the report</span>
        </div>
      </section>

      <section className="marquee-section">
        <div className="marquee-track">
          <span>UI SYSTEMS</span>
          <span>SCROLL MOTION</span>
          <span>PRODUCT CLARITY</span>
          <span>INTERFACE REPORT</span>
          <span>UI SYSTEMS</span>
          <span>SCROLL MOTION</span>
          <span>PRODUCT CLARITY</span>
          <span>INTERFACE REPORT</span>
        </div>
      </section>

      <section id="archive" className="archive-section">
        <div className="archive-intro">
          <p>01 / Archive</p>
          <h2>Not random screens. A system of decisions.</h2>
        </div>

        <div ref={archiveTrackRef} className="archive-track">
          {archiveItems.map((item) => (
            <article className="archive-card" key={item.id}>
              <span>{item.id}</span>

              <div className="archive-preview">
                <div className="preview-bar" />
                <div className="preview-grid">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div>
                <p>{item.label}</p>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="motion" ref={stageRef} className="sticky-stage">
        <div className="stage-bg-word">ALIVE</div>

        <div className="stage-copy">
          <p className="stage-kicker">02 / Motion Report</p>

          <h2 className="stage-title">
            From scattered ideas to one clear interface.
          </h2>
        </div>

        <div className="stage-visual">
          <div ref={objectRef} className="core-object">
            <div className="core-top" />

            <div className="core-screen">
              <div className="screen-nav" />

              <div className="screen-body">
                <span />
                <span />
                <span />
              </div>

              <div className="screen-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <div className="floating-ui ui-card-one">
            <span>UX Flow</span>
            <strong>7 screens</strong>
          </div>

          <div className="floating-ui ui-card-two">
            <span>Components</span>
            <strong>32 rules</strong>
          </div>

          <div className="floating-ui ui-card-three">
            <span>Motion</span>
            <strong>Scroll linked</strong>
          </div>

          <div className="stage-panel">
            <p>Reserved Three.js Slot</p>
            <h3>Replace this object later with your real 3D model.</h3>
            <span>
              This layout already behaves like an Awwwards-style pinned scroll
              scene. Later, the center object can become a real Three.js canvas.
            </span>
          </div>
        </div>

        <div className="final-copy">
          <span>Final state</span>
          <p>Designed for clarity. Built for motion.</p>
        </div>
      </section>

      <section id="principles" className="principles">
        <div className="section-head reveal">
          <p>03 / Principles</p>
          <h2>The design rules behind the motion.</h2>
        </div>

        <div className="principle-grid">
          {principles.map((item) => (
            <article className="principle-card reveal" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="black-report">
        <div className="black-report-grid">
          <div className="reveal">
            <p>04 / Case Study Direction</p>
            <h2>Make the interface feel like it has a pulse.</h2>
          </div>

          <div className="report-stack reveal">
            <article>
              <span>Before</span>
              <p>Messy product idea. Too many actions. Weak hierarchy.</p>
            </article>

            <article>
              <span>After</span>
              <p>Clean flow. Clear sections. Motion that explains the system.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <p className="reveal">
          Available for product UI, dashboards, and web experiences.
        </p>

        <h2 className="reveal">
          Interfaces should not just look good. They should move with purpose.
        </h2>

        <a className="reveal" href="mailto:your-email@example.com">
          Contact me
        </a>
      </section>
    </div>
  );
}

export default App;