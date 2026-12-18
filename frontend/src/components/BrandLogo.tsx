import React from 'react';
import './BrandLogo.css';

const BrandLogo: React.FC = () => {
  return (
    <div className="brand-logo">
      <h1>Deep Relationship</h1>
      <p>凡人修仙传</p>
      <a
        className="brand-author"
        href="https://kuhung.me/?utm_source=fanren"
        target="_blank"
        rel="noopener noreferrer"
      >
        by kuhung.me
      </a>
    </div>
  );
};

export default BrandLogo;
