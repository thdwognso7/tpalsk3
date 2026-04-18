import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import posts from '../data/posts.json';

const Home = () => {
  const [visiblePosts, setVisiblePosts] = useState(3);
  
  const loadMore = () => {
    setVisiblePosts(prev => prev + 3);
  };

  return (
    <div className="home-container fade-in">
      <section className="hero">
        <h1 className="hero-title glow-text">
          ADVANCED <br />
          <span>COMPUTING</span> & <br />
          GAMING
        </h1>
        <p className="hero-subtitle">
          Exploring the limits of performance and digital entertainment.
        </p>
        <div className="hero-stats glass">
          <div className="stat-item">
            <span className="stat-value">60+</span>
            <span className="stat-label">FPS</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">4K</span>
            <span className="stat-label">RES</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">RTX</span>
            <span className="stat-label">ON</span>
          </div>
        </div>
      </section>

      <section className="featured-posts">
        <h2 className="section-title">Latest Updates</h2>
        <div className="post-grid">
          {posts.slice(0, visiblePosts).map((post) => (
            <Link to={`/post/${post.id}`} key={post.id} className="post-card-link">
              <div className="post-card glass">
                <div className="post-image-placeholder" style={{ backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div className="post-content">
                  <span className="post-tag">{post.category}</span>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-desc">{post.desc}</p>
                  <button className="read-more">READ MORE <span>→</span></button>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {visiblePosts < posts.length && (
          <div className="pagination">
            <button className="load-more-btn" onClick={loadMore}>LOAD MORE DATA</button>
          </div>
        )}
      </section>

      <div className="admin-access">
        <Link to="/write" className="write-link">SYSTEM_INPUT_MODE // WRITE NEW ENTRY</Link>
      </div>

      <style jsx>{`
        .home-container {
          padding-top: 5rem;
          padding-bottom: 5rem;
        }
        .hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 8rem;
        }
        .hero-title {
          font-size: 5rem;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
        }
        .hero-title span {
          color: var(--accent-primary);
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin-bottom: 3rem;
        }
        .hero-stats {
          display: flex;
          padding: 2rem 4rem;
          gap: 3rem;
          align-items: center;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
        }
        .stat-value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--accent-primary);
        }
        .stat-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--text-secondary);
          letter-spacing: 2px;
        }
        .stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border-color);
        }
        .section-title {
          font-size: 2.5rem;
          margin-bottom: 3rem;
          text-align: center;
        }
        .post-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .post-card-link {
          text-decoration: none;
          color: inherit;
        }
        .post-card {
          padding: 1.5rem;
          transition: transform 0.3s ease;
          height: 100%;
        }
        .post-card:hover {
          transform: translateY(-10px) scale(1.02);
          border-color: var(--accent-primary);
          box-shadow: 0 10px 30px rgba(0, 242, 255, 0.1);
        }
        .post-image-placeholder {
          width: 100%;
          height: 200px;
          background: linear-gradient(45deg, #111, #222);
          border-radius: 12px;
          margin-bottom: 1.5rem;
        }
        .post-tag {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--accent-secondary);
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
          display: inline-block;
        }
        .post-title {
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }
        .post-desc {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }
        .read-more {
          background: none;
          border: none;
          color: var(--accent-primary);
          font-weight: 800;
          font-size: 0.8rem;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .pagination {
          margin-top: 4rem;
          display: flex;
          justify-content: center;
        }
        .load-more-btn {
          background: transparent;
          border: 2px solid var(--accent-primary);
          color: var(--accent-primary);
          padding: 1rem 2.5rem;
          font-weight: 800;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .load-more-btn:hover {
          background: var(--accent-primary);
          color: black;
          box-shadow: 0 0 20px rgba(0, 242, 255, 0.3);
        }
        .admin-access {
          margin-top: 10rem;
          text-align: center;
          padding: 4rem;
          border-top: 1px solid var(--border-color);
        }
        .write-link {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-decoration: none;
          opacity: 0.5;
          transition: opacity 0.3s ease;
        }
        .write-link:hover {
          opacity: 1;
          color: var(--accent-primary);
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
          .hero-stats { 
            padding: 1.5rem;
            gap: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
