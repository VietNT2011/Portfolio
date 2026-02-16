import React from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <h2 className="contact-header">LET'S CONNECT</h2>

            <div className="contact-links">
                <a href="mailto:thanhviet.netdev@gmail.com" className="contact-link">
                    <Mail size={40} />
                    <span>Email</span>
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-link">
                    <Github size={40} />
                    <span>Github</span>
                </a>
                <a href="#" className="contact-link">
                    <Linkedin size={40} />
                    <span>LinkedIn</span>
                </a>
            </div>

            <div className="contact-form-container">
                <form className="contact-form">
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">NAME</label>
                            <input
                                type="text"
                                placeholder="YOUR NAME"
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">EMAIL ADDRESS</label>
                            <input
                                type="email"
                                placeholder="YOUR EMAIL"
                                className="form-input"
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">MESSAGE</label>
                        <textarea
                            placeholder="TELL ME ABOUT YOUR PROJECT"
                            rows={4}
                            className="form-textarea"
                        />
                    </div>
                    <button type="submit" className="submit-button">
                        SEND MESSAGE <Send size={18} />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
