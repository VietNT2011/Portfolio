import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about-main">
                <h2 className="about-header">OVERVIEW</h2>
                <p className="about-description">
                    Based in Hồ Chí Minh, Việt Nam. I specialize in backend development with ASP.NET Core,
                    but I love creating fluid frontend experiences like this one.
                </p>
            </div>

            <div className="about-side">
                <div>
                    <h3 className="about-label">TECHNICAL SKILLS</h3>
                    <div className="skills-container">
                        {[
                            { name: 'C#', color: '#178600' },
                            { name: 'ASP.NET Core', color: '#512bd4' },
                            { name: 'ReactJS', color: '#61dafb' },
                            { name: 'Blazor', color: '#512bd4' },
                            { name: 'MSSQL', color: '#CC2927' },
                            { name: 'MongoDB', color: '#47A248' },
                            { name: 'Docker', color: '#2496ed' },
                            { name: 'Git', color: '#f05032' }
                        ].map(skill => (
                            <span
                                key={skill.name}
                                className="skill-chip"
                                style={{
                                    '--skill-color': skill.color,
                                    '--skill-color-soft': `${skill.color}44`,
                                    '--skill-bg-soft': `${skill.color}11`
                                }}
                            >
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="about-label">EDUCATION</h3>
                    <p className="education-desc">B.I.T at HCMC University of Education</p>
                    <p className="education-year">2021 - 2025</p>
                </div>
            </div>

            <div className="experience-grid">
                <div className="experience-card">
                    <h3 className="experience-title">Experience</h3>
                    <p>Intern .NET Developer at HCMUE</p>
                    <p className="experience-date">Jun 2024 - April 2025</p>
                </div>
            </div>
        </section>
    );
};

export default About;
