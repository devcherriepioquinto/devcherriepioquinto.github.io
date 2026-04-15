import { useState } from "react";
import resumePDF from "../assets/files/cherrie-pioquinto-CV-2026.pdf";
import hero1024 from "../assets/images/portfolio-hero-1024.webp";
import hero1600 from "../assets/images/portfolio-hero-1600.webp";
import hero480 from "../assets/images/portfolio-hero-480.webp";
import hero768 from "../assets/images/portfolio-hero-768.webp";
import heroImage from "../assets/images/portfolio-hero.webp";

function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="hero-section section" id="hero" aria-label="Hero section">
      <div className="hero-container container-base">

        {/* LEFT COLUMN */}
        <div className="hero-left">
          <p className="subtitle hero-subtitle">
            Web Designer & Developer
          </p>

          <h1 className="hero-title">
            Crafting <span className="emphasis">Digital</span> Experiences.
          </h1>

          <p className="hero-description">
            Hi, I’m Cherrie. I’m a web designer and developer with professional
            and freelance experience in full-stack WordPress and React development.
            I build responsive, accessible, and visually engaging websites.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>

            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>

            <a
              href={resumePDF}
              download="cherrie-pioquinto-CV-2026.pdf"
              className="btn btn-transparent"
              aria-label="Download Resume PDF"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="hero-right">
          <div className={`hero-image-wrapper ${isLoaded ? "is-visible" : ""}`}>
            <img
              src={heroImage}
              srcSet={`
                ${hero480} 480w,
                ${hero768} 768w,
                ${hero1024} 1024w,
                ${hero1600} 1600w
              `}
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 40vw"
              alt="Image of laptop with code"
              className="hero-image"
              loading="eager"
              onLoad={() => setIsLoaded(true)}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
