import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import './PhysicsEnvironment.css';

const PhysicsEnvironment = () => {
    const sceneRef = useRef(null);
    const engineRef = useRef(Matter.Engine.create({
        gravity: { x: 0, y: 0.8 } // Default gravity
    }));

    useEffect(() => {
        const engine = engineRef.current;
        const render = Matter.Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: window.innerWidth,
                height: window.innerHeight,
                wireframes: false,
                background: 'transparent',
            }
        });

        if (render.canvas) {
            render.canvas.style.display = 'none';
        }

        // Boundaries
        const ground = Matter.Bodies.rectangle(
            window.innerWidth / 2,
            window.innerHeight + 50,
            window.innerWidth,
            100,
            { isStatic: true }
        );
        const leftWall = Matter.Bodies.rectangle(
            -50,
            window.innerHeight / 2,
            100,
            window.innerHeight,
            { isStatic: true }
        );
        const rightWall = Matter.Bodies.rectangle(
            window.innerWidth + 50,
            window.innerHeight / 2,
            100,
            window.innerHeight,
            { isStatic: true }
        );

        Matter.Composite.add(engine.world, [ground, leftWall, rightWall]);

        // Mouse constraint for interaction
        const mouse = Matter.Mouse.create(render.canvas);
        const mouseConstraint = Matter.MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: { visible: false }
            }
        });

        Matter.Composite.add(engine.world, mouseConstraint);

        // Sync with window resize
        const handleResize = () => {
            render.canvas.width = window.innerWidth;
            render.canvas.height = window.innerHeight;
            Matter.Body.setPosition(ground, { x: window.innerWidth / 2, y: window.innerHeight + 50 });
            Matter.Body.setPosition(rightWall, { x: window.innerWidth + 50, y: window.innerHeight / 2 });
        };

        window.addEventListener('resize', handleResize);

        Matter.Runner.run(engine);
        // Matter.Render.run(render); 

        // Global access for other components to add bodies
        window.physicsEngine = engine;

        return () => {
            // Matter.Render.stop(render);
            Matter.Engine.clear(engine);
            if (render.canvas) render.canvas.remove();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return <div ref={sceneRef} className="physics-container" />;
};

export default PhysicsEnvironment;
