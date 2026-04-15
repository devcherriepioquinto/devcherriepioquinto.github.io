import ArrowIcon from "../assets/icons/arrow-icon.svg?react";
import bigreachImage from "../assets/images/portfolio-bigreach.webp";
import climbImage from "../assets/images/portfolio-climb.webp";
import kampusImage from "../assets/images/portfolio-kampus24.webp";
import kbiImage from "../assets/images/portfolio-kbi.webp";

function Projects() {
    return (
        <section className="projects-section section" id="projects" aria-label="projects section">
            <div className="projects-container container-base">

                <h2 className="projects-title">
                    Selected Works
                </h2>

                <div className="projects-subtitle-container">
                    <div className="projects-subtitle-border"></div>
                    <p className="subtitle projects-subtitle">
                        Project websites
                    </p>
                </div>
                
                <ul className="projects-list">
                    <li className="project-item project-item-default">
                        <div className="project-item-image-container">
                            <img
                                src={bigreachImage}
                                alt="Image of bigreach website"
                                className="project-item-image"
                                loading="lazy"
                                width="650"
                                height="350"
                            />
                        </div>
                        <div className="project-item-details-container">
                            <p className="project-tags">Digital Agency / WordPress / Solo</p>
                            <h3 className="project-name">bigreach</h3>
                            <p className="project-description"> A solo development project for a digital AI agency. Developed with a custom WordPress theme, utilizing ACF, Twig, jQuery, and Tailwind CSS.</p>
                            <div className="project-tools-list">
                                <span className="project-tool">Custom WordPress</span>
                                <span className="project-tool">Twig</span>
                                <span className="project-tool">jQuery</span>
                                <span className="project-tool">PHP</span>
                            </div>
                            <div className="project-item-link-container">
                                <a href="https://bigreach.io/"  target="_blank"  rel="noopener noreferrer" className="project-item-link">
                                    Visit Website
                                </a>
                                <ArrowIcon className="project-item-link-arrow" aria-hidden="true"/>
                            </div>
                        </div>
                    </li>
                    <li className="project-item project-item-reverse">
                        <div className="project-item-image-container">
                            <img
                                src={kbiImage}
                                alt="Image of KBI website"
                                className="project-item-image"
                                loading="lazy"
                                width="650"
                                height="350"
                            />
                        </div>
                        <div className="project-item-details-container">
                            <p className="project-tags">Insurance / WordPress / Solo</p>
                            <h3 className="project-name">KBI</h3>
                            <p className="project-description"> A solo development project for an insurance agency. Developed with a custom WordPress theme, utilizing ACF, PHP, Tailwind CSS, and custom plugins.</p>
                            <div className="project-tools-list">
                                <span className="project-tool">Custom WordPress</span>
                                <span className="project-tool">ACF</span>
                                <span className="project-tool">Tailwind</span>
                                <span className="project-tool">PHP</span>
                            </div>
                            <div className="project-item-link-container">
                                <a href="https://kbi.com.au/"  target="_blank"  rel="noopener noreferrer" className="project-item-link">
                                    Visit Website
                                </a>
                                <ArrowIcon className="project-item-link-arrow" aria-hidden="true"/>
                            </div>
                        </div>
                    </li>
                    <li className="project-item project-item-default">
                        <div className="project-item-image-container">
                            <img
                                src={climbImage}
                                alt="Image of KBI website"
                                className="project-item-image"
                                loading="lazy"
                                width="650"
                                height="350"
                            />
                        </div>
                        <div className="project-item-details-container">
                            <p className="project-tags">Digital Agency / WordPress / Collaboration</p>
                            <h3 className="project-name">Climb</h3>
                            <p className="project-description"> A collaborative development project for a digital marketing agency. Developed with a custom WordPress theme, utilizing ACF, Twig, jQuery, and frontend libraries.</p>
                            <div className="project-tools-list">
                                <span className="project-tool">Custom WordPress</span>
                                <span className="project-tool">ACF</span>
                                <span className="project-tool">Javascript</span>
                                <span className="project-tool">PHP</span>
                            </div>
                            <div className="project-item-link-container">
                                <a href="https://climbagency.com/"  target="_blank"  rel="noopener noreferrer" className="project-item-link">
                                    Visit Website
                                </a>
                                <ArrowIcon className="project-item-link-arrow" aria-hidden="true"/>
                            </div>
                        </div>
                    </li>
                    <li className="project-item project-item-reverse">
                        <div className="project-item-image-container">
                            <img
                                src={kampusImage}
                                alt="Image of sample Kampus microsites"
                                className="project-item-image"
                                loading="lazy"
                                width="650"
                                height="350"
                            />
                        </div>
                        <div className="project-item-details-container">
                            <p className="project-tags">Education / React / Collaboration</p>
                            <h3 className="project-name">Kampus</h3>
                            <p className="project-description"> A collaborative development project for an educational web application. Specifically worked on the development of school microsites, with special focus on frontend development and minor focus on relevant backend features.</p>
                            <div className="project-tools-list">
                                <span className="project-tool">React</span>
                                <span className="project-tool">Typescript</span>
                                <span className="project-tool">NodeJS</span>
                                <span className="project-tool">NextJS</span>
                            </div>
                        </div>
                    </li>
                </ul>
                
            </div>
        </section>
    );
}

export default Projects;
