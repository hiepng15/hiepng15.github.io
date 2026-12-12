import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import './WhatsNext.css';

const WhatsNext = () => {
  return (
    <section id="whatsnext" aria-labelledby="contact-heading">
      <h2 className="section-heading" id="contact-heading"><span>04.</span>Get in Touch</h2>
      <p>
        Have a question about my work or an idea for a collaboration?
        Feel free to email me or send me a message on LinkedIn.
      </p>
      <div className="contact-actions">
        <a href="mailto:hiep.nguyen@stud.uni-hannover.de" className="contact-button-whatsnext">
          Email Me
        </a>
        <a href="https://www.linkedin.com/in/huyhiepnguyen/" className="contact-button-whatsnext contact-linkedin"
          target="_blank" rel="noopener noreferrer">
          LinkedIn <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default WhatsNext;
