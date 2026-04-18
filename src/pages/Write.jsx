import React, { useState } from 'react';

const Write = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [desc, setDesc] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [generatedJson, setGeneratedJson] = useState('');

  const handleGenerate = () => {
    const newPost = {
      id: Date.now(),
      title,
      date: new Date().toISOString().split('T')[0],
      category,
      desc,
      content,
      image: image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000'
    };
    
    setGeneratedJson(JSON.stringify(newPost, null, 2));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedJson);
    alert('Copied to clipboard! Now paste it into src/data/posts.json');
  };

  return (
    <div className="write-container fade-in">
      <div className="editor-header">
        <h1 className="glow-text">NEW PROTOCOL</h1>
        <p>Initialize a new blog entry into the system.</p>
      </div>

      <div className="editor-grid">
        <div className="input-section glass">
          <div className="field">
            <label>Title</label>
            <input 
              type="text" 
              placeholder="Post Title..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="field-group">
            <div className="field">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Tech</option>
                <option>Games</option>
                <option>Design</option>
                <option>Future</option>
              </select>
            </div>
            <div className="field">
              <label>Image URL</label>
              <input 
                type="text" 
                placeholder="https://..." 
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label>Short Description</label>
            <textarea 
              placeholder="Write a brief summary..." 
              rows="3"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            ></textarea>
          </div>
          <div className="field">
            <label>Content (Full Text)</label>
            <textarea 
              placeholder="Main story... Use ### for headings and - for lists" 
              rows="10"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
          </div>
          <button className="generate-btn" onClick={handleGenerate}>GENERATE DATA STRING</button>
        </div>

        <div className="preview-section">
          <div className="output-container glass">
            <h3>GENERATED CODE</h3>
            <p className="instruction">Copy the block below and add it to `src/data/posts.json`</p>
            <pre>
              <code>{generatedJson || '// Progress data will appear here...'}</code>
            </pre>
            {generatedJson && (
              <button className="copy-btn" onClick={copyToClipboard}>COPY TO CLIPBOARD</button>
            )}
          </div>
          
          <div className="live-preview glass">
            <h3>LIVE PREVIEW</h3>
            <div className="preview-content">
              <h4>{title || 'Untitled'}</h4>
              <span className="p-category">{category}</span>
              <p className="p-desc">{desc || 'No description yet.'}</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .write-container {
          padding: 4rem 0;
        }
        .editor-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .editor-header h1 { font-size: 3rem; margin-bottom: 0.5rem; }
        .editor-header p { color: var(--text-secondary); letter-spacing: 2px; }
        
        .editor-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
        }
        .input-section { padding: 3rem; }
        .field { margin-bottom: 2rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .field label { 
          font-size: 0.8rem; 
          text-transform: uppercase; 
          color: var(--accent-primary); 
          font-weight: 800;
          letter-spacing: 1px;
        }
        .field-group { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        
        input, select, textarea {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          padding: 1rem;
          color: white;
          border-radius: 8px;
          font-family: inherit;
        }
        input:focus, textarea:focus {
          border-color: var(--accent-primary);
          outline: none;
          background: rgba(255, 255, 255, 0.1);
        }
        
        .generate-btn {
          width: 100%;
          padding: 1.2rem;
          background: transparent;
          border: 2px solid var(--accent-primary);
          color: var(--accent-primary);
          font-weight: 800;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .generate-btn:hover {
          background: var(--accent-primary);
          color: black;
          box-shadow: 0 0 20px rgba(0, 242, 255, 0.4);
        }
        
        .output-container { padding: 2rem; height: auto; margin-bottom: 1.5rem; }
        .output-container h3 { margin-bottom: 1rem; color: var(--accent-secondary); }
        .instruction { font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 1rem; }
        pre {
          background: #000;
          padding: 1rem;
          border-radius: 8px;
          overflow-x: auto;
          max-height: 300px;
          font-size: 0.8rem;
          border: 1px solid #333;
        }
        code { color: #0f0; }
        
        .copy-btn {
          margin-top: 1rem;
          width: 100%;
          padding: 0.8rem;
          background: var(--accent-secondary);
          border: none;
          color: black;
          font-weight: 800;
          cursor: pointer;
        }
        
        .live-preview { padding: 2rem; }
        .live-preview h3 { margin-bottom: 1.5rem; font-size: 0.9rem; color: var(--text-secondary); }
        .preview-content h4 { font-size: 1.5rem; margin-bottom: 0.5rem; }
        .p-category { font-size: 0.7rem; color: var(--accent-primary); font-weight: 800; text-transform: uppercase; }
        .p-desc { margin-top: 1rem; color: var(--text-secondary); font-size: 0.9rem; }
        
        @media (max-width: 1024px) {
          .editor-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Write;
