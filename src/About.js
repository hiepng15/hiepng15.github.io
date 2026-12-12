import React from 'react';
import './About.css';
import profilePic from './hiep_profile_studio.webp';

const About = () => {
  return (
    <section id="about">
      <h2 className="section-heading"><span>01.</span>About Me</h2>
      <div className="about-container">
        <div className="about-text">
          <p>
            I grew up in Vĩnh Phúc, Vietnam, with a passion for physics and a curiosity about how
            things work. This led me to pursue a bachelor’s degree in Mechatronics at Leibniz
            University Hannover in Germany, where I discovered my love for programming.
          </p>
          <p>
            Over time, I became fascinated by how machines learn and interact with the world.
            I’m now pursuing a master’s degree in Electrical Engineering and Information Technology,
            specializing in Machine Learning, with interests in computer vision, signal processing,
            robotics, and AutoML.
          </p>
          <p>
            Alongside my studies, I work as a student research assistant at the Institute of
            Information Processing. Looking ahead, I hope to combine my engineering background
            with AI to develop intelligent systems that solve real-world problems.
          </p>
        </div>
        <img className="about-image" src={profilePic} width="840" height="840" alt="Huy Hiep Nguyen" loading="lazy" />
      </div>
    </section>
  );
};

export default About;
