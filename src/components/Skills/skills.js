import React from 'react';
import './skills.css';
import UIDesign from '../../assets/ui-design.png';
import WebDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';

const Skills = () => {
  return (
    <section id='skills'>
      <span className="skillTitle">What I Do</span>
      <span className="skillDesc">
        I am a skilled and passionate web designer with experience in creating visually appealing and user-friendly websites.
      </span>

      <div className="skillBars">

        <div className="skillBar">
          <img src={UIDesign} alt="UI Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>UI/UX Design</h2>
            <p>Designing clean, intuitive interfaces focused on usability and user experience.</p>
          </div>
        </div>

        <div className="skillBar">
          <img src={WebDesign} alt="Web Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Web Design</h2>
            <p>Building responsive, user-friendly websites with modern web technologies.</p>
          </div>
        </div>

        <div className="skillBar">
          <img src={AppDesign} alt="App Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>App Design</h2>
            <p>Creating simple and functional app interfaces for smooth user interaction.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
