import { useEffect, useState } from "react";

function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleClose = () => setIsOpen(false);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "auto";
    }, [isOpen]);

    useEffect(() => {
        const sections = ["hero", "skills", "projects", "experience", "contact"];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.2 }
        );

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const linkClass = (section) =>
        activeSection === section ? "active-link" : "";

    const ariaCurrent = (section) =>
        activeSection === section ? "page" : undefined;

    return (
        <header className="header" role="banner">
            <nav className="nav container-base" aria-label="Primary navigation">

                <a
                    href="#hero"
                    className="nav-logo"
                    onClick={handleClose}
                    aria-label="Go to home section"
                >
                    Cherrie Pioquinto
                </a>

                <ul className="nav-links">
                    <li>
                        <a
                            href="#hero"
                            className={linkClass("hero")}
                            aria-current={ariaCurrent("hero")}
                        >
                            Home
                        </a>
                    </li>

                    <li>
                        <a
                            href="#skills"
                            className={linkClass("skills")}
                            aria-current={ariaCurrent("skills")}
                        >
                            Skills
                        </a>
                    </li>

                    <li>
                        <a
                            href="#projects"
                            className={linkClass("projects")}
                            aria-current={ariaCurrent("projects")}
                        >
                            Projects
                        </a>
                    </li>

                    <li>
                        <a
                            href="#experience"
                            className={linkClass("experience")}
                            aria-current={ariaCurrent("experience")}
                        >
                            Experience
                        </a>
                    </li>

                    <li>
                        <a
                            href="#contact"
                            className={linkClass("contact")}
                            aria-current={ariaCurrent("contact")}
                        >
                            Contact
                        </a>
                    </li>
                </ul>

                <button
                    className="nav-toggle"
                    onClick={handleToggle}
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
                    ☰
                </button>

                <div className={`mobile-menu ${isOpen ? "open" : ""}`}>

                    <button
                        className="mobile-close"
                        onClick={handleClose}
                        aria-label="Close menu"
                    >
                        ✕
                    </button>

                    <div className="mobile-links">

                        <a href="#hero" className={linkClass("hero")} onClick={handleClose}>
                            Home
                        </a>

                        <a href="#skills" className={linkClass("skills")} onClick={handleClose}>
                            Skills
                        </a>

                        <a href="#projects" className={linkClass("projects")} onClick={handleClose}>
                            Projects
                        </a>

                        <a href="#experience" className={linkClass("experience")} onClick={handleClose}>
                            Experience
                        </a>

                        <a href="#contact" className={linkClass("contact")} onClick={handleClose}>
                            Contact
                        </a>

                    </div>

                </div>

            </nav>
        </header>
    );
}

export default Header;
