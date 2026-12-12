import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience">
      <h2 className="section-heading"><span>02.</span>Where I Work</h2>
      <h3 className="job-role">Student Research Assistant</h3>
      <div className="company-title">@ Institute of Information Processing, Leibniz University Hannover</div>
      <div className="range">2024 – Present</div>
      <div className="job-desc">
        <p>
          My research at the institute has spanned different areas of applied machine learning
          and data analysis, from detecting wire breaks in bridges using acoustic signals to
          developing geospatial analysis tools for wind farm planning across Germany.
        </p>
        <p>
          Alongside my research, I’ve also supported teaching staff with academic duties,
          including exam supervision.
        </p>
      </div>
    </section>
  );
};

export default Experience;
