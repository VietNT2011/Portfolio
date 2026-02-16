import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const projects = [
    {
        title: "SFSCR",
        description: "System For Student Certification Registration. Managing student certification with claim-based authentication.",
        tech: ["C#", "ASP.NET MVC", "SQL Server"],
        link: "#"
    },
    {
        title: "IoT Physics Lab",
        description: "Cross-platform desktop app for IoT data visualization and device communication via MQTT.",
        tech: ["AvaloniaUI", "ASP.NET API", "MQTT"],
        link: "#"
    },
    {
        title: "Hotel Management",
        description: "Backend system for room bookings, customer records, and reporting.",
        tech: ["ASP.NET Core", "EF Core", "MSSQL"],
        link: "#"
    },
    {
        title: "Multimedia Document EMS",
        description: "Full-stack website for managing multimedia documents with metadata tagging and access control.",
        tech: ["Blazor WASM", "FluentUI", "MongoDB"],
        link: "#"
    }
];

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        if (!window.physicsEngine) return;
        const engine = window.physicsEngine;
        const rect = cardRef.current.getBoundingClientRect();

        const body = Matter.Bodies.rectangle(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            rect.width,
            rect.height,
            {
                restitution: 0.5,
                friction: 0.1,
                isStatic: false,
                label: `project-${index}`
            }
        );

        Matter.Composite.add(engine.world, body);

        const update = () => {
            if (cardRef.current) {
                const { x, y } = body.position;
                const angle = body.angle;
                cardRef.current.style.transform = `translate(${x - rect.width / 2}px, ${y - rect.height / 2}px) rotate(${angle}rad)`;
            }
            requestAnimationFrame(update);
        };

        return () => Matter.Composite.remove(engine.world, body);
    }, []);

    return (
        <div ref={cardRef} className="project-card">
            <div className="project-card-header">
                <h3 className="project-title">{project.title}</h3>
                <ExternalLink size={18} opacity={0.5} />
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-tech-list">
                {project.tech.map(t => (
                    <span key={t} className="tech-tag">
                        {t}
                    </span>
                ))}
            </div>
        </div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="projects">
            <h2 className="projects-header">PROJECTS</h2>
            <div className="projects-grid">
                {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
            </div>
        </section>
    );
};

export default Projects;
