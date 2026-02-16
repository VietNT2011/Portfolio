import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit2, Plus, X, Image as ImageIcon } from 'lucide-react';
import './Admin.css';

const Admin = () => {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [tags, setTags] = useState([]);
    const [newTagName, setNewTagName] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState('posts'); // 'posts', 'tags', 'editor'
    const [currentPost, setCurrentPost] = useState({ title: '', slug: '', summary: '', content: '', tags: [] });
    const [uploading, setUploading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const getSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                navigate('/login');
            } else {
                setUser(session.user);
                fetchPosts();
                fetchTags();
            }
        };
        getSession();
    }, [navigate]);

    const fetchPosts = async () => {
        const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
        if (data) setPosts(data);
    };

    const fetchTags = async () => {
        const { data } = await supabase.from('tags').select('*').order('name');
        if (data) setTags(data);
    };

    const handleAddTag = async () => {
        if (!newTagName) return;
        const { error } = await supabase.from('tags').insert([{ name: newTagName.toLowerCase() }]);
        if (!error) {
            setNewTagName('');
            fetchTags();
        }
    };

    const handleDeleteTag = async (id) => {
        if (confirm('Delete tag?')) {
            await supabase.from('tags').delete().eq('id', id);
            fetchTags();
        }
    };

    const handleImageUpload = async (file) => {
        setUploading(true);
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError, data } = await supabase.storage
            .from('blog-images')
            .upload(filePath, file);

        if (uploadError) {
            alert('Error uploading image!');
            setUploading(false);
            return null;
        }

        const { data: { publicUrl } } = supabase.storage.from('blog-images').getPublicUrl(filePath);
        setUploading(false);
        return publicUrl;
    };

    const handlePaste = async (e) => {
        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                const file = items[i].getAsFile();
                const url = await handleImageUpload(file);
                if (url) {
                    const markdownLink = `\n![image](${url})\n`;
                    setCurrentPost(prev => ({ ...prev, content: prev.content + markdownLink }));
                }
            }
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const slug = currentPost.slug || currentPost.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
        const postData = { ...currentPost, slug, user_id: user.id };

        let error;
        if (isEditing) {
            const { error: err } = await supabase.from('posts').update(postData).eq('id', currentPost.id);
            error = err;
        } else {
            const { error: err } = await supabase.from('posts').insert([postData]);
            error = err;
        }

        if (!error) {
            setIsEditing(false);
            setCurrentPost({ title: '', slug: '', summary: '', content: '', tags: [] });
            setActiveTab('posts');
            fetchPosts();
        } else {
            alert(error.message);
        }
    };

    return (
        <div className="admin-container">
            <aside className="admin-navbar">
                <div className="admin-nav-logo">DASHBOARD</div>
                <nav className="admin-nav-list">
                    <button
                        className={`admin-nav-item ${activeTab === 'posts' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('posts'); setIsEditing(false); }}
                    >
                        <Edit2 size={18} /> POSTS
                    </button>
                    <button
                        className={`admin-nav-item ${activeTab === 'editor' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('editor'); setIsEditing(false); setCurrentPost({ title: '', slug: '', summary: '', content: '', tags: [] }); }}
                    >
                        <Plus size={18} /> CREATE POST
                    </button>
                    <button
                        className={`admin-nav-item ${activeTab === 'tags' ? 'active' : ''}`}
                        onClick={() => setActiveTab('tags')}
                    >
                        <ImageIcon size={18} /> TAGS
                    </button>
                    <div className="nav-spacer"></div>
                    <button onClick={() => navigate('/')} className="admin-nav-item secondary">
                        VIEW SITE
                    </button>
                    <button onClick={() => supabase.auth.signOut().then(() => navigate('/login'))} className="admin-nav-item logout">
                        LOGOUT
                    </button>
                </nav>
            </aside>

            <main className="admin-content-area">
                {activeTab === 'posts' && (
                    <section className="admin-tab-section">
                        <div className="section-header">
                            <h2>MANAGE POSTS</h2>
                            <button className="new-post-shortcut" onClick={() => setActiveTab('editor')}>+ NEW</button>
                        </div>
                        <div className="admin-posts-grid">
                            {posts.map(post => (
                                <div key={post.id} className="admin-post-card-minimal">
                                    <div className="post-info">
                                        <h3>{post.title}</h3>
                                        <p>{new Date(post.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div className="post-item-actions">
                                        <button onClick={() => { setIsEditing(true); setCurrentPost(post); setActiveTab('editor'); }}><Edit2 size={16} /></button>
                                        <button className="delete-btn" onClick={async () => { if (confirm('Delete?')) { await supabase.from('posts').delete().eq('id', post.id); fetchPosts(); } }}><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {activeTab === 'editor' && (
                    <section className="admin-tab-section">
                        <h2>{isEditing ? 'EDITING POST' : 'WRITE SOMETHING NEW'}</h2>
                        <form onSubmit={handleSave} className="admin-editor-form">
                            <input
                                placeholder="STORY TITLE"
                                className="editor-title-input"
                                value={currentPost.title}
                                onChange={e => setCurrentPost({ ...currentPost, title: e.target.value })}
                                required
                            />
                            <div className="editor-row">
                                <div className="editor-main-col">
                                    <textarea
                                        placeholder="Brief summary for the list view..."
                                        className="summary-field"
                                        value={currentPost.summary}
                                        onChange={e => setCurrentPost({ ...currentPost, summary: e.target.value })}
                                    />
                                    <div className="content-wrapper">
                                        <textarea
                                            placeholder="Write your content here... (Markdown supported, Paste images directly)"
                                            className="main-content-field"
                                            onPaste={handlePaste}
                                            value={currentPost.content}
                                            onChange={e => setCurrentPost({ ...currentPost, content: e.target.value })}
                                        />
                                        {uploading && <div className="uploading-overlay">UPLOADING...</div>}
                                    </div>
                                </div>
                                <aside className="editor-side-col">
                                    <div className="editor-meta-box">
                                        <label>ORGANIZE BY TAGS</label>
                                        <div className="editor-tag-list">
                                            {tags.map(tag => (
                                                <button
                                                    key={tag.id}
                                                    type="button"
                                                    className={`editor-tag-btn ${currentPost.tags?.includes(tag.name) ? 'selected' : ''}`}
                                                    onClick={() => {
                                                        const newTags = currentPost.tags?.includes(tag.name)
                                                            ? currentPost.tags.filter(t => t !== tag.name)
                                                            : [...(currentPost.tags || []), tag.name];
                                                        setCurrentPost({ ...currentPost, tags: newTags });
                                                    }}
                                                >
                                                    {tag.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="editor-actions">
                                        <button type="submit" className="publish-btn">{isEditing ? 'UPDATE' : 'PUBLISH'}</button>
                                        <button type="button" onClick={() => { setActiveTab('posts'); setIsEditing(false); }} className="cancel-btn">DISCARD</button>
                                    </div>
                                </aside>
                            </div>
                        </form>
                    </section>
                )}

                {activeTab === 'tags' && (
                    <section className="admin-tab-section tags-mgmt">
                        <div className="section-header">
                            <h2>TAG MANAGEMENT</h2>
                        </div>
                        <div className="tag-creation-box">
                            <input
                                placeholder="Add a new category..."
                                value={newTagName}
                                onChange={e => setNewTagName(e.target.value)}
                            />
                            <button onClick={handleAddTag} className="add-tag-btn">CREATE TAG</button>
                        </div>
                        <div className="tags-full-list">
                            {tags.map(tag => (
                                <div key={tag.id} className="tag-mgmt-item">
                                    <span className="name">{tag.name}</span>
                                    <button onClick={() => handleDeleteTag(tag.id)} className="del"><X size={14} /></button>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Admin;
