import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import PhysicsEnvironment from './components/PhysicsEnvironment';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Login from './pages/Login';
import Admin from './pages/Admin';
import { Sun, Moon, Rss } from 'lucide-react';
import { supabase } from './lib/supabase';
import './App.css';

const Portfolio = () => (
    <main className="container">
        <Hero />
        <About />
        <Projects />
        <Contact />
    </main>
);

function AppContent() {
    const [theme, setTheme] = useState('light');
    const [session, setSession] = useState(null);
    const location = useLocation();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        // Check initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    };

    return (
        <div className="app">
            <nav className="nav-container">
                <div className="nav-links">
                    <Link to="/" className="nav-link-item">PORTFOLIO</Link>
                    <Link to="/blog" className="nav-link-item">BLOG</Link>
                </div>
                <button onClick={toggleTheme} className="theme-toggle">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    <span className="theme-label">
                        {theme === 'dark' ? 'LIGHT' : 'DARK'}
                    </span>
                </button>
            </nav>

            <PhysicsEnvironment />
            <Cursor />

            <Routes>
                <Route path="/" element={<Portfolio />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>

            <footer className="footer">
                <p>© {new Date().getFullYear()} Nguyễn Thanh Viết. Built with Antigravity Principles.</p>
                {session ? (
                    <Link to="/admin" className="admin-link">Admin Dashboard</Link>
                ) : (
                    <Link to="/login" className="admin-link">Admin Login</Link>
                )}
            </footer>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
