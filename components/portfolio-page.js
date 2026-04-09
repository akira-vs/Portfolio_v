"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroScene from "@/components/hero-scene";
import { getCloudinaryImageUrl, getCloudinaryVideoUrl } from "@/lib/cloudinary";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#portfolio-link", label: "Portfolio" },
  { href: "#contact", label: "Contact" }
];

const taglines = [
  "Graphic Designer",
  "Video Editor",
  "AI Video Artist",
  "Visual Storyteller"
];

const skills = [
  "Graphic Design",
  "Video Editing",
  "Motion Graphics",
  "Storyboarding",
  "Brand Visuals",
  "3D Visual Direction",
  "VFX Concepts",
  "AI Video Workflows",
  "Short Film Editing",
  "360 Visual Experiences"
];

const services = [
  "Brand graphics and campaign visuals",
  "Social media design systems and promo assets",
  "Video editing for reels, ads, and cinematic cuts",
  "AI video concepts, shots, and visual storytelling",
  "Storyboards, pitch frames, and pre-visualization",
  "3D, VFX, motion graphics, and 360 content direction"
];

const projects = [
  {
    title: "Storyboard",
    category: "Pre-Production",
    summary: "Visual planning, shot flow, sequencing, and mood-driven frame direction for concepts and campaigns.",
    link: "/storyboard/The%20Ripple%20Effect.pdf",
    linkLabel: "Open Storyboard PDF"
  },
  {
    title: "Graphics",
    category: "Design System",
    summary: "Poster design, key visuals, social creatives, thumbnails, packaging presentations, and identity-led compositions.",
    gallery: [
      {
        src: getCloudinaryImageUrl("graphics/001.png") || "/graphics/001.png",
        alt: "Premium box packaging graphic presentation"
      },
      {
        src: getCloudinaryImageUrl("graphics/1402.png") || "/graphics/1402.png",
        alt: "Decorative gift hamper packaging design"
      },
      {
        src: getCloudinaryImageUrl("graphics/Card.png") || "/graphics/Card.png",
        alt: "Samurai themed business card front design"
      },
      {
        src: getCloudinaryImageUrl("graphics/CardBack.png") || "/graphics/CardBack.png",
        alt: "Samurai themed business card back design"
      },
      {
        src: getCloudinaryImageUrl("graphics/Dress Design.jpg") || "/graphics/Dress Design.jpg",
        alt: "Dress pattern design concept artwork"
      },
      {
        src: getCloudinaryImageUrl("graphics/Grid_06.png") || "/graphics/Grid_06.png",
        alt: "Blossom Royale box campaign design"
      },
      {
        src: getCloudinaryImageUrl("graphics/Grid_14.png") || "/graphics/Grid_14.png",
        alt: "Elegant gift set campaign design"
      },
      {
        src: getCloudinaryImageUrl("graphics/Grid10.png") || "/graphics/Grid10.png",
        alt: "Premium gifting box showcase design"
      },
      {
        src: getCloudinaryImageUrl("graphics/Hellas_Poster.png") || "/graphics/Hellas_Poster.png",
        alt: "Hellas grand opening restaurant poster"
      },
      {
        src: getCloudinaryImageUrl("graphics/Magazine.png") || "/graphics/Magazine.png",
        alt: "Vanity Fair style editorial cover design"
      },
      {
        src: getCloudinaryImageUrl("graphics/Manipulation01.jpg") || "/graphics/Manipulation01.jpg",
        alt: "Window to space photo manipulation artwork"
      },
      {
        src: getCloudinaryImageUrl("graphics/Photo_Manipulation.png") || "/graphics/Photo_Manipulation.png",
        alt: "Surreal environment photo manipulation artwork"
      },
      {
        src: getCloudinaryImageUrl("graphics/Standee09.png") || "/graphics/Standee09.png",
        alt: "Sports event standee and save the date design"
      }
    ]
  },
  {
    title: "Video Editing",
    category: "Post Production",
    summary: "Fast-paced edits, cinematic pacing, transitions, music sync, and polished delivery for digital platforms.",
    videos: [
      {
        src: getCloudinaryVideoUrl("video editing/01.mp4") || "/video%20editing/01.mp4",
        label: "Edit 01"
      },
      {
        src: getCloudinaryVideoUrl("video editing/24_2.mp4") || "/video%20editing/24_2.mp4",
        label: "Edit 24_2"
      },
      {
        src: getCloudinaryVideoUrl("video editing/Interview1_v03.mp4") || "/video%20editing/Interview1_v03.mp4",
        label: "Interview Cut"
      },
      {
        src: getCloudinaryVideoUrl("video editing/Kinetic Typography.mp4") || "/video%20editing/Kinetic%20Typography.mp4",
        label: "Kinetic Typography"
      },
      {
        src: getCloudinaryVideoUrl("video editing/Motion Graphic.mp4") || "/video%20editing/Motion%20Graphic.mp4",
        label: "Motion Graphic"
      },
      {
        src: getCloudinaryVideoUrl("video editing/Running_4.mp4") || "/video%20editing/Running_4.mp4",
        label: "Running Sequence"
      },
      {
        src: getCloudinaryVideoUrl("video editing/script03_v03.mp4") || "/video%20editing/script03_v03.mp4",
        label: "Script 03"
      },
      {
        src: getCloudinaryVideoUrl("video editing/Script06_v04.mp4") || "/video%20editing/Script06_v04.mp4",
        label: "Script 06"
      }
    ]
  },
  {
    title: "3D",
    category: "Visual Depth",
    summary: "Stylized 3D scenes, animated forms, product visualization ideas, and dimensional motion treatments.",
    videos: [
      { src: "/3d/100HRS_Flying%20Car%20and%20Robot_Credit.mp4", label: "Flying Car and Robot" },
      { src: "/3d/3D_Challenge.mp4", label: "3D Challenge" }
    ]
  },
  {
    title: "VFX",
    category: "Enhancement",
    summary: "Compositing, screen replacements, atmosphere work, and visual enhancement for stronger scenes.",
    gallery: [
      { src: "/vfx/Ancient.jpg", alt: "Ancient themed VFX concept artwork" },
      { src: "/vfx/Bumble_Bee.png", alt: "Bumble bee VFX poster artwork" }
    ],
    videos: [
      { src: "/vfx/Final_Up_%26_Down_Comparison.mp4", label: "Up and Down Comparison" },
      { src: "/vfx/The%20Hell.mp4", label: "The Hell" },
      { src: "/vfx/Vikas%20TV.mp4", label: "Vikas TV" }
    ]
  },
  {
    title: "Short Movie",
    category: "Narrative Edit",
    summary: "Narrative structure, dramatic rhythm, emotion-led cuts, and visual continuity across story beats.",
    link: "https://youtu.be/RVFP128OTyc?si=ipz-zUiTNn2Bx23l"
  },
  {
    title: "AI",
    category: "Generative Visuals",
    summary: "AI-assisted concept videos, motion experiments, prompt-based visual ideation, and hybrid creative workflows.",
    videos: [
      { src: "/ai/Ai_intro02.mp4", label: "AI Intro" },
      { src: "/ai/Jungle.mp4", label: "Jungle" },
      { src: "/ai/Zodiac.mp4", label: "Zodiac" }
    ]
  },
  {
    title: "360",
    category: "Immersive Media",
    summary: "Immersive visual storytelling, panoramic concepts, and experiential media built for spatial viewing.",
    link: "https://tour.panoee.net/69b99392e1475b0fc882ca22/r0010423"
  }
];

const initialForm = {
  name: "",
  email: "",
  projectType: "Graphics / Video Project",
  budget: "Flexible",
  message: ""
};

export default function PortfolioPage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const audioRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [formData, setFormData] = useState(initialForm);
  const [formState, setFormState] = useState({
    loading: false,
    error: "",
    success: ""
  });
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [musicPromptVisible, setMusicPromptVisible] = useState(true);
  const [musicStatus, setMusicStatus] = useState("Press Enter With Music to start playback.");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!pageRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy > *",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out"
        }
      );

      gsap.fromTo(
        ".panel-reveal",
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".content-grid",
            start: "top 75%"
          }
        }
      );

      gsap.utils.toArray(".section-block").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%"
            }
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = links
      .map((link) => {
        const id = link.getAttribute("href");
        return id ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          links.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = heroRef.current;
    if (!node) {
      return;
    }

    const moveX = gsap.quickTo(node, "rotateY", { duration: 0.22, ease: "power2.out" });
    const moveY = gsap.quickTo(node, "rotateX", { duration: 0.22, ease: "power2.out" });

    const move = (event) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth - 0.5) * 18;
      const y = (event.clientY / innerHeight - 0.5) * 18;

      moveX(x);
      moveY(-y);
    };

    gsap.set(node, { transformPerspective: 1200 });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const playWebsiteMusic = async () => {
    const audio = audioRef.current;

    if (!audio) {
      setMusicStatus("Audio player not ready yet.");
      return false;
    }

    audio.volume = 1;
    audio.muted = false;
    audio.load();

    try {
      await audio.play();
      setMusicEnabled(true);
      setMusicStatus("Now playing: Harry Styles - Sign of the Times");
      return true;
    } catch {
      setMusicEnabled(false);
      setMusicStatus("Playback was blocked. Use the player controls to start the music.");
      return false;
    }
  };

  const startMusic = async () => {
    const played = await playWebsiteMusic();
    setMusicPromptVisible(!played);
  };

  const continueWithoutMusic = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    setMusicEnabled(false);
    setMusicPromptVisible(false);
    setMusicStatus("Music is off.");
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (musicEnabled) {
      if (audio) {
        audio.pause();
      }
      setMusicEnabled(false);
      setMusicStatus("Music paused.");
      return;
    }

    await playWebsiteMusic();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormState({ loading: true, error: "", success: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        setFormState({ loading: false, error: result.message, success: "" });
        return;
      }

      const subject = `${formData.projectType} inquiry from ${formData.name}`;
      const body = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Project Type: ${formData.projectType}`,
        `Budget: ${formData.budget}`,
        "",
        formData.message
      ].join("\n");

      window.location.href = `mailto:vsvikassaini30@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setFormState({
        loading: false,
        error: "",
        success: "Your email app should open with your inquiry prefilled and ready to send."
      });
      setFormData(initialForm);
    } catch {
      setFormState({
        loading: false,
        error: "Unable to submit right now. Please try again in a moment.",
        success: ""
      });
    }
  };

  return (
    <div className="page-shell" ref={pageRef}>
      {musicPromptVisible ? (
        <div className="sound-gate">
          <div className="sound-gate-card glass">
            <p className="kicker">Website Sound</p>
            <h2>Enter with Harry Styles playing in the background.</h2>
            <p className="sound-gate-copy">
              Browsers block automatic sound on first load, so one click is needed to start the music reliably.
            </p>
            <div className="sound-gate-actions">
              <button className="primary-button" type="button" onClick={startMusic}>
                Enter With Music
              </button>
              <button className="secondary-button" type="button" onClick={continueWithoutMusic}>
                Continue Silent
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="background-music" aria-hidden="true">
        <div className="audio-panel glass">
          <div className="audio-panel-copy">
            <strong>Website Music</strong>
            <span>{musicStatus}</span>
          </div>
          <audio ref={audioRef} src="/audio/sign-of-the-times.m4a" loop preload="auto" controls />
          <button className="secondary-button audio-fallback" type="button" onClick={toggleMusic}>
            {musicEnabled ? "Pause Track" : "Play Track"}
          </button>
        </div>
      </div>
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <header className="site-header glass">
        <a className="brandmark" href="#hero">
          VIKAS SAINI
        </a>
        <nav className={`site-nav ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              className="nav-link"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleMusic}
          >
            {musicEnabled ? "Music Off" : "Play Music"}
          </button>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-copy" ref={heroRef}>
            <p className="kicker">Graphic Designer / Video Editor / Freelance Creative</p>
            <h1>
              Vikas Saini.
              <br />
              Design.
              <br />
              Edit.
            </h1>
            <p className="hero-description">
              I create bold graphics, refined edits, AI-enhanced video ideas, and visual stories with an elegant,
              playful, futuristic edge.
            </p>
            <div className="hero-tagline-row">
              {taglines.map((tagline) => (
                <span className="hero-tag" key={tagline}>
                  {tagline}
                </span>
              ))}
            </div>
            <div className="hero-actions-row">
              <a className="primary-button" href="#projects">
                View Projects
              </a>
              <a className="secondary-button" href="#contact">
                Contact Me
              </a>
              <a className="text-link" href="#resume">
                Resume
              </a>
            </div>
          </div>
          <div className="hero-visual glass panel-reveal">
            <HeroScene />
            <div className="hero-visual-copy">
              <span>3D Presence</span>
              <p>Interactive geometry responding to motion, built with Three.js.</p>
            </div>
          </div>
        </section>

        <section className="content-grid section-block" id="about">
          <div className="section-heading">
            <span className="section-index">01</span>
            <div>
              <p className="kicker">About Me</p>
              <h2>Designer energy with frontend precision.</h2>
            </div>
          </div>
          <div className="grid-two">
            <article className="glass info-card panel-reveal">
              <p>
                I craft visual identities, polished edits, motion-led storytelling, and cinematic content that
                feels sharp, contemporary, and emotionally engaging.
              </p>
            </article>
            <article className="glass info-card panel-reveal">
              <p>
                My approach is built around mood, rhythm, and clarity, mixing graphic design, video editing,
                AI visuals, and premium presentation into work that feels distinct and memorable.
              </p>
            </article>
          </div>
        </section>

        <section className="section-block" id="skills">
          <div className="section-heading">
            <span className="section-index">02</span>
            <div>
              <p className="kicker">Skills</p>
              <h2>Creative systems built for modern brands.</h2>
            </div>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => (
              <div className="glass skill-pill panel-reveal" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section-block" id="services">
          <div className="section-heading">
            <span className="section-index">03</span>
            <div>
              <p className="kicker">What I Can Help You Build</p>
              <h2>Creative output for graphics, films, motion, and AI visuals.</h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="glass service-card panel-reveal" key={service}>
                <p>{service}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="projects">
          <div className="section-heading">
            <span className="section-index">04</span>
            <div>
              <p className="kicker">Selected Work</p>
              <h2>Creative categories ready for your project data later.</h2>
            </div>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className={`glass project-card panel-reveal ${project.gallery ? "graphics-project" : ""}`}
                key={project.title}
              >
                <div className="project-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                {project.gallery ? (
                  <div className="graphics-gallery">
                    {project.gallery.map((item) => (
                      <a
                        className="graphics-shot"
                        href={item.src}
                        target="_blank"
                        rel="noreferrer"
                        key={item.src}
                      >
                        <img src={item.src} alt={item.alt} loading="lazy" />
                      </a>
                    ))}
                  </div>
                ) : null}
                {project.videos ? (
                  <div className="video-gallery">
                    {project.videos.map((item) => (
                      <div className="video-shot" key={item.src}>
                        <video controls preload="metadata" playsInline>
                          <source src={item.src} type="video/mp4" />
                        </video>
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel || "View Project"}
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="portfolio-link">
          <div className="section-heading">
            <span className="section-index">05</span>
            <div>
              <p className="kicker">Google Drive Portfolio</p>
              <h2>Browse the full portfolio archive and uploaded work samples.</h2>
            </div>
          </div>
          <div className="glass resume-card panel-reveal">
            <div>
              <p>
                This section links directly to my Google Drive portfolio, where I&apos;ll keep adding project files,
                edits, graphics, and visual work as I upload more data.
              </p>
            </div>
            <a
              className="primary-button"
              href="https://drive.google.com/drive/u/2/folders/1SU4iaH4uF4YYLpwJhnofGXpIOsIW9nXj"
              target="_blank"
              rel="noreferrer"
            >
              Open Drive Portfolio
            </a>
          </div>
        </section>

        <section className="section-block" id="resume">
          <div className="section-heading">
            <span className="section-index">06</span>
            <div>
              <p className="kicker">Resume</p>
              <h2>Available for freelance graphics, editing, AI videos, and visual storytelling.</h2>
            </div>
          </div>
          <div className="glass resume-card panel-reveal">
            <div>
              <p>
                Open for freelance collaborations across graphic design, video editing, short movies,
                AI-assisted visuals, VFX concepts, and immersive 360 creative work.
              </p>
            </div>
            <a className="primary-button" href="mailto:vsvikassaini30@gmail.com?subject=Resume%20Request">
              Request Resume
            </a>
          </div>
        </section>

        <section className="section-block" id="contact">
          <div className="section-heading">
            <span className="section-index">07</span>
            <div>
              <p className="kicker">Contact Form</p>
              <h2>Let&apos;s design something with presence.</h2>
            </div>
          </div>
          <div className="contact-layout">
            <div className="glass contact-card panel-reveal">
              <p>
                Reach out for graphics, video edits, AI video concepts, short films, 3D visuals, VFX, and 360
                storytelling work.
              </p>
              <div className="contact-links">
                <a href="mailto:vsvikassaini30@gmail.com">vsvikassaini30@gmail.com</a>
                <a href="tel:+917889174582">+91 78891 74582</a>
              </div>
            </div>

            <form className="glass contact-form panel-reveal" onSubmit={handleSubmit}>
              <label>
                Name
                <input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </label>
              <div className="form-row">
                <label>
                  Project Type
                  <select name="projectType" value={formData.projectType} onChange={handleChange}>
                    <option>Graphics / Video Project</option>
                    <option>Graphic Design</option>
                    <option>Video Editing</option>
                    <option>AI Video</option>
                    <option>3D / VFX</option>
                    <option>360 Experience</option>
                  </select>
                </label>
                <label>
                  Budget
                  <select name="budget" value={formData.budget} onChange={handleChange}>
                    <option>Flexible</option>
                    <option>Starter</option>
                    <option>Growth</option>
                    <option>Premium</option>
                  </select>
                </label>
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project"
                />
              </label>
              <button className="primary-button submit-button" type="submit" disabled={formState.loading}>
                {formState.loading ? "Sending..." : "Send Inquiry"}
              </button>
              {formState.error ? <p className="form-message error">{formState.error}</p> : null}
              {formState.success ? <p className="form-message success">{formState.success}</p> : null}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
