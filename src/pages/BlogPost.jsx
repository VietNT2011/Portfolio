import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Clock, Tag } from 'lucide-react';
import './BlogPost.css';

const BlogPost = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .eq('slug', slug)
                .single();
            if (data) setPost(data);
            setLoading(false);
        };
        fetchPost();
    }, [slug]);

    if (loading) return <div className="blog-loading">LOADING...</div>;
    if (!post) return <div className="blog-container"><h1>Post not found</h1><Link to="/blog">Back to blog</Link></div>;

    return (
        <div className="blog-post-container">
            <Link to="/blog" className="back-link">
                <ArrowLeft size={16} /> BACK TO JOURNAL
            </Link>

            <article className="blog-article">
                <header className="article-header">
                    <div className="article-meta">
                        <span className="article-date">
                            <Clock size={14} />
                            {new Date(post.created_at).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric'
                            })}
                        </span>
                        {post.tags && post.tags.length > 0 && post.tags.map(tag => (
                            <span key={tag} className="article-tag">
                                <Tag size={12} /> {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="article-title">{post.title}</h1>
                    <p className="article-summary">{post.summary}</p>
                </header>

                <div className="article-content">
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>
            </article>
        </div>
    );
};

export default BlogPost;
