import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import './Header.css';

const Header = () => {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  return (
    <header style={{ top: visible ? '0' : '-100px' }}>
      <nav>
        <ul>
          <li><Link href="#about" to="about" smooth={true} duration={500}>About Me</Link></li>
          <li><Link href="#experience" to="experience" smooth={true} duration={500}>Experience</Link></li>
          <li><Link href="#work" to="work" smooth={true} duration={500}>Projects</Link></li>
          <li><Link href="#whatsnext" to="whatsnext" smooth={true} duration={500}>Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
