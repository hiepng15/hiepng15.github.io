import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-text">
          <div className="copyright">© {new Date().getFullYear()} Hiep Nguyen</div>
          <div className="tagline">Vietnamese soul, global impact</div>
          <div className="version">Est. 1997 | Version 29.0 (and counting!)</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
