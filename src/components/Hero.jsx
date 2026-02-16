import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import './Hero.css';

const Hero = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        let animationFrame;
        let bodies = [];

        const initPhysics = () => {
            if (!window.physicsEngine) {
                setTimeout(initPhysics, 100);
                return;
            }

            const engine = window.physicsEngine;
            const items = containerRef.current.querySelectorAll('.physics-item');

            // First calculate all rects before modifying styles to prevent layout shifts
            const data = Array.from(items).map(el => ({
                el,
                rect: el.getBoundingClientRect()
            }));

            bodies = data.map(({ el, rect }, index) => {
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;

                const body = Matter.Bodies.rectangle(x, y, rect.width, rect.height, {
                    restitution: 0.6,
                    friction: 0.1,
                    chamfer: { radius: 10 },
                    label: `hero-${index}`,
                    isStatic: false
                });

                // Since Matter.js doesn't have gravityScale on bodies by default,
                // and PhysicsEnvironment has gravity, we can either use isStatic
                // or just manually counteract it if we want them to float.
                // For now, let's keep them dynamic but they will fall. 
                // To keep them where they are initially, we need to set their position after calculation.

                Matter.Composite.add(engine.world, body);

                // Now safe to set fixed position
                el.style.opacity = '1';
                el.style.visibility = 'visible';
                el.style.position = 'fixed';
                el.style.left = '0';
                el.style.top = '0';
                el.style.margin = '0';

                return { el, body };
            });

            const update = () => {
                bodies.forEach(({ el, body }) => {
                    const { x, y } = body.position;
                    const angle = body.angle;
                    el.style.transform = `translate(${x - el.offsetWidth / 2}px, ${y - el.offsetHeight / 2}px) rotate(${angle}rad)`;
                });
                animationFrame = requestAnimationFrame(update);
            };

            update();
        };

        initPhysics();

        // Reveal animation for "Developer" - Looping
        gsap.to('.fill-text', {
            width: '100%',
            duration: 2,
            ease: "power2.inOut",
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.5
        });

        // Exit animation on scroll
        gsap.to('.physics-item', {
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            opacity: 0,
            y: 100,
            stagger: 0.05
        });

        return () => {
            cancelAnimationFrame(animationFrame);
            if (window.physicsEngine) {
                bodies.forEach(({ body }) => Matter.Composite.remove(window.physicsEngine.world, body));
            }
        };
    }, []);

    return (
        <section className="hero" ref={containerRef}>
            <div className="hero-content">
                <h1 className="hero-name">
                    <span className="physics-item">NGUYEN</span>
                    <span className="physics-item">THANH VIET</span>
                </h1>

                <div className="hero-title-wrapper physics-item">
                    <h2 className="hero-title">
                        DEVELOPER
                        <span className="fill-text">
                            DEVELOPER
                        </span>
                    </h2>
                </div>
            </div>
        </section>
    );
};

export default Hero;
