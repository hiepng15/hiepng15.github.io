import React from 'react';
import './Social.css';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const Social = () => {
  return (
    <div className="social-links">
      <a aria-label="LinkedIn" href="https://www.linkedin.com/in/huyhiepnguyen/" target="_blank" rel="noopener noreferrer">
        <FaLinkedin />
      </a>
      <a aria-label="GitHub" href="https://github.com/hiepng15" target="_blank" rel="noopener noreferrer">
        <FaGithub />
      </a>
      <a aria-label="Instagram" href="https://www.instagram.com/andrhn15/" target="_blank" rel="noopener noreferrer">
        <FaInstagram />
      </a>
    </div>
  );
};

export default Social;
