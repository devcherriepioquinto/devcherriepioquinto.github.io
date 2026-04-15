
function Footer() {
    return (
        <footer className="footer section" aria-label="Site footer">
            <div className="footer-container container-base">

                <div className="footer-text-container">

                    <h3 className="footer-name">
                        Cherrie Pioquinto
                    </h3>

                    <p className="footer-tagline">
                        Frontend Developer building and designing modern web experiences and applications.
                    </p>
                </div>

                <div className="footer-nav-container">
                    <div className="footer-nav-list">
                        <p className="footer-list-title">Explore</p>
                        <a href="#hero" className="footer-link">Home</a>
                        <a href="#skills" className="footer-link">Skills</a>
                        <a href="#projects" className="footer-link">Projects</a>
                        <a href="#experience" className="footer-link">Experience</a>
                        <a href="#contact" className="footer-link">Contact</a>
                    </div>
                    <div className="footer-nav-list">
                        <p className="footer-list-title">Contact</p>
                        <a href="https://www.linkedin.com/in/cherrie-luz-pioquinto/" target="_blank" rel="noopener noreferrer" className="footer-link">Linkedin</a>
                        <a href="mailto:devcherriepioquinto@gmail.com" aria-label="Send email" className="footer-link">Email</a>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p className="footer-copyright">
                    © {new Date().getFullYear()} Cherrie Pioquinto. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
