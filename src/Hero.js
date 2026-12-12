import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero">
      <div className="hero-content">
        <p className="intro">Hi, my name is</p>
        <h1>Huy Hiep Nguyen.</h1>
        <h2>Master’s Student &amp; Research Assistant.</h2>
        <p>
          Currently based in Hannover, Germany, with a focus on Machine Learning and Artificial Intelligence.
        </p>
        <a href="mailto:hiep.nguyen@stud.uni-hannover.de" className="contact-button">Get In Touch</a>
      </div>
    </section>
  );
};

export default Hero;
