import emailjs from "@emailjs/browser";
import { useState } from "react";
import EmailIcon from "../assets/icons/email-icon.svg?react";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSending) return;

        setIsSending(true);
        setStatus(null);

        try {
            await emailjs.send(
                "service_v9tdduj",
                "template_l703k89",
                {
                    name: formData.name,
                    email: formData.email,
                    message: formData.message
                },
                "Zy2EB1kDFsldhS6rr"
            );

            setStatus("success");

            setFormData({
                name: "",
                email: "",
                message: ""
            });

        } catch (error) {
            console.error("EmailJS Error:", error);
            setStatus("error");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section className="contact-section section" id="contact" aria-label="contact section">
            <div className="contact-container container-base">

                <div className="contact-text-container">
                    <p className="subtitle contact-subtitle">
                        Collaboration
                    </p>

                    <h2 className="contact-title">
                        Start a <span className="emphasis">Conversation.</span>
                    </h2>

                    <p className="contact-description">
                        Looking for a developer for your personal or business website or hiring for a web developer position? Let’s discuss to see how we can collaborate and build websites together.
                    </p>

                    <div className="contact-details-list">
                        <div className="contact-detail-container">
                            <div className="contact-detail-icon-container">
                                <EmailIcon
                                    className="contact-detail-icon"
                                    aria-hidden="true"
                                />
                            </div>

                            <div className="contact-detail-text">
                                <p className="contact-detail-label">Inquiries</p>

                                <a
                                    href="mailto:devcherriepioquinto@gmail.com"
                                    className="contact-detail-email"
                                    aria-label="Send email to devcherriepioquinto@gmail.com"
                                >
                                    devcherriepioquinto@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container">
                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        aria-label="Contact form"
                    >

                        <div className="form-group">
                            <label className="form-group-label" htmlFor="name">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="John Doe"
                                required
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-group-label" htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="john@company.com"
                                required
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-group-label" htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Describe your vision and requirements..."
                                required
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary contact-submit-btn"
                            aria-label="Send message"
                            disabled={isSending}
                        >
                            {isSending ? "Sending..." : "Send Message"}
                        </button>

                        {status === "success" && (
                            <p className="form-success" role="status">
                                Message sent successfully.
                            </p>
                        )}

                        {status === "error" && (
                            <p className="form-error" role="alert">
                                Something went wrong. Please try again.
                            </p>
                        )}

                    </form>
                </div>

            </div>
        </section>
    );
}

export default Contact;
