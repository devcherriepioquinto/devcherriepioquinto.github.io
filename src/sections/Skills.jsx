
import BeIcon from "../assets/icons/backend-systems-icon.svg?react";
import CmsIcon from "../assets/icons/cms-architecture-icon.svg?react";
import FeIcon from "../assets/icons/frontend-engineering-icon.svg?react";
import UiuxIcon from "../assets/icons/ui-ux-design-icon.svg?react";

function Skills() {
    return (
        <section className="skills-section section" id="skills" aria-label="skills section">
            <div className="skills-container container-base">

                <p className="subtitle skills-subtitle">
                    Mastery
                </p>

                <h2 className="skills-title">
                    Core Expertise
                </h2>

                <p className="skills-description">
                    Merging  technical expertise with user-centric design to deliver digital experiences.
                </p>

                <ul className="skills-list">
                    <li className="skill-item">
                        <FeIcon className="skill-icon" aria-hidden="true"/>
                        <h3 className="skill-name">Frontend Engineering</h3>
                        <p className="skill-description"> Crafting fluid, responsive, and accessible interfaces with different frontend frameworks and languages. </p>
                        <div className="skill-examples-container">
                            <span className="skill-example">HTML5</span>
                            <span className="skill-example">CSS3</span>
                            <span className="skill-example">React</span>
                            <span className="skill-example">Bootstrap</span>
                            <span className="skill-example">Tailwind</span>
                        </div>
                    </li>
                    <li className="skill-item">
                        <BeIcon className="skill-icon" aria-hidden="true" />
                        <h3 className="skill-name">Backend & Systems</h3>
                        <p className="skill-description"> Providing backend functionalities from NodeJS development to custom plugin extensions. </p>
                        <div className="skill-examples-container">
                            <span className="skill-example">NodeJS</span>
                            <span className="skill-example">Javascript</span>
                            <span className="skill-example">PHP</span>
                            <span className="skill-example">Python</span>
                            <span className="skill-example">Typescript</span>
                        </div>
                    </li>
                    <li className="skill-item">
                        <CmsIcon className="skill-icon" aria-hidden="true" />
                        <h3 className="skill-name">CMS Architecture</h3>
                        <p className="skill-description"> Specializing in CMS architecture, including the development of custom WordPress and page-builder (Divi, Elementor, Wix) websites. </p>
                        <div className="skill-examples-container">
                            <span className="skill-example">WordPress (ACF/Twig)</span>
                            <span className="skill-example">Elementor</span>
                            <span className="skill-example">Wix</span>
                        </div>
                    </li>
                    <li className="skill-item">
                        <UiuxIcon className="skill-icon" aria-hidden="true" />
                        <h3 className="skill-name">UI/UX Design</h3>
                        <p className="skill-description"> Utilizing Figma and Adobe XD within a research-driven design process. </p>
                        <div className="skill-examples-container">
                            <span className="skill-example">Figma</span>
                            <span className="skill-example">Adobe XD</span>
                            <span className="skill-example">Responsive Design</span>
                        </div>
                    </li>
                </ul>
                
            </div>
        </section>
    );
}

export default Skills;
