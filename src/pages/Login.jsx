import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    React.useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                navigate('/admin');
            }
        };
        checkUser();
    }, [navigate]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (isSignUp) {
            const { error } = await supabase.auth.signUp({
                email,
                password,
            });
            if (error) setError(error.message);
            else alert('Check your email for confirmation!');
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            if (error) setError(error.message);
            else navigate('/admin');
        }
        setLoading(false);
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2 className="login-title">{isSignUp ? 'ADMIN SIGNUP' : 'ADMIN LOGIN'}</h2>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label>EMAIL</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>PASSWORD</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="login-error">{error}</p>}
                    <button type="submit" disabled={loading} className="login-button">
                        {loading ? 'PROCESSING...' : (isSignUp ? 'SIGN UP' : 'LOGIN')}
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsSignUp(!isSignUp)}
                        className="toggle-button"
                    >
                        {isSignUp ? 'BACK TO LOGIN' : 'CREATE ACCOUNT'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
