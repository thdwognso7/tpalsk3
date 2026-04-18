import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import posts from '../data/posts.json';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="not-found container glass">
        <h2>Post Not Found</h2>
        <button onClick={() => navigate('/')} className="back-btn">Back to Home</button>
      </div>
    );
  }

  return (
    <div className="post-detail-container fade-in">
      <div className="post-header glass">
        <button onClick={() => navigate(-1)} className="back-link">← GO BACK</button>
        <div className="post-meta">
          <span className="post-category">{post.category}</span>
          <span className="post-date">{post.date}</span>
        </div>
        <h1 className="post-title glow-text">{post.title}</h1>
      </div>

      <div className="post-image" style={{ backgroundImage: `url(${post.image})` }}></div>

      <div className="post-content glass">
        {post.content.split('\n').map((para, index) => (
          para.startsWith('###') ? 
            <h3 key={index}>{para.replace('###', '')}</h3> :
            para.startsWith('-') ?
            <li key={index}>{para.replace('-', '')}</li> :
            <p key={index}>{para}</p>
        ))}
      </div>

      <style jsx>{`
        .post-detail-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem 0;
        }
        .post-header {
          padding: 3rem;
          border-radius: 20px 20px 0 0;
          margin-bottom: -10px;
          border-bottom: none;
        }
        .back-link {
          background: none;
          border: none;
          color: var(--accent-primary);
          font-weight: 800;
          cursor: pointer;
          margin-bottom: 2rem;
          padding: 0;
          font-size: 0.9rem;
          letter-spacing: 1px;
        }
        .post-meta {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1rem;
        }
        .post-category {
          color: var(--accent-secondary);
          font-weight: 800;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 1px;
        }
        .post-date {
          color: var(--text-secondary);
          font-size: 0.8rem;
        }
        .post-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin: 0;
        }
        .post-image {
          width: 100%;
          height: 400px;
          background-size: cover;
          background-position: center;
          margin-bottom: 2rem;
          border: 1px solid var(--border-color);
          position: relative;
          z-index: -1;
        }
        .post-content {
          padding: 4rem;
          border-radius: 0 0 20px 20px;
          line-height: 1.8;
          font-size: 1.1rem;
          color: var(--text-primary);
        }
        .post-content h3 {
          color: var(--accent-primary);
          margin: 2.5rem 0 1rem;
          font-size: 1.5rem;
        }
        .post-content p {
          margin-bottom: 1.5rem;
        }
        .post-content li {
          margin-bottom: 0.5rem;
          list-style: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .post-content li::before {
          content: '>';
          color: var(--accent-primary);
          font-weight: 800;
        }
        .not-found {
          padding: 5rem;
          text-align: center;
          margin-top: 5rem;
        }
        .back-btn {
          background: var(--accent-primary);
          border: none;
          padding: 1rem 2rem;
          color: black;
          font-weight: 800;
          border-radius: 5px;
          cursor: pointer;
          margin-top: 2rem;
        }
        @media (max-width: 768px) {
          .post-title { font-size: 2.5rem; }
          .post-content { padding: 2rem; }
          .post-header { padding: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default PostDetail;
