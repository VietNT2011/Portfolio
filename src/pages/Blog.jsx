import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';
import './Blog.css';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .order('created_at', { ascending: false });
            if (data) setPosts(data);
            setLoading(false);
        };
        fetchPosts();
    }, []);

    if (loading) return <div className="blog-loading">LOADING...</div>;

    return (
        <div className="blog-container">
            <header className="blog-page-header">
                <h1 className="blog-title">JOURNAL</h1>
                <p className="blog-subtitle">Thoughts on development, design, and physics.</p>
            </header>

            <div className="blog-grid">
                {posts.length === 0 ? (
                    <p className="no-posts">No posts yet. Check back soon!</p>
                ) : (
                    posts.map(post => (
                        <Link to={`/blog/${post.slug}`} key={post.id} className="blog-card">
                            <div className="blog-card-meta">
                                {new Date(post.created_at).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </div>
                            <h2 className="blog-card-title">{post.title}</h2>
                            <p className="blog-card-summary">{post.summary}</p>
                            {post.tags && post.tags.length > 0 && (
                                <div className="blog-card-tags">
                                    {post.tags.map(tag => (
                                        <span key={tag} className="blog-tag">#{tag}</span>
                                    ))}
                                </div>
                            )}
                            <div className="blog-card-footer">
                                READ MORE <span>→</span>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default Blog;
