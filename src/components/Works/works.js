import React from 'react';
import './works.css';

import portfolio1 from '../../assets/portfolio-1.png';
import portfolio2 from '../../assets/portfolio-2.png';
import portfolio3 from '../../assets/portfolio-3.png';

const Works = () => {
  return (
    <section id="works">

      {/* TITLE */}
      <h2 className="worksTitle">My Portfolio</h2>

      {/* INTRO */}
      <span className="workDesc">
        I take pride in paying attention to the smallest details and making sure
        that my work is pixel perfect. Below is a clear overview of my projects,
        categorized by design focus and technology.
      </span>

      {/* IMAGE PREVIEW */}
      <div className="worksImgs">
        <img src={portfolio1} alt="UI UX Projects" className="worksImg" />
        <img src={portfolio2} alt="Web Projects" className="worksImg" />
        <img src={portfolio3} alt="App Projects" className="worksImg" />
      </div>

      {/* ================= UI / UX ================= */}
      <div className="projectsSection">
        <h3 className="categoryTitle">UI / UX DESIGN PROJECTS</h3>
        <p className="categoryNote">
          (Design-focused, layout, user experience)
        </p>

        <div className="projectItem">
          <h4>Online Job Portal Android App (UI/UX)</h4>
          <p>User-friendly job search app interface with clean navigation and modern layouts.</p>
          <span>Tech: Kotlin, SQLite, Figma</span>
        </div>

        <div className="projectItem">
          <h4>Predictive Maintenance System for Solar PV Panels (UI/UX + Frontend)</h4>
          <p>Dashboard UI for monitoring solar panel performance and maintenance insights.</p>
          <span>Tech: React, Figma, CSS</span>
        </div>

        <div className="projectItem">
          <h4>Employee Visit Management System (UI/UX + Frontend + Backoffice)</h4>
          <p>Responsive UI for managing employee visits across web and mobile.</p>
          <span>Tech: React, CSS, Figma</span>
        </div>
      </div>

      {/* ================= WEB ================= */}
      <div className="projectsSection">
        <h3 className="categoryTitle">WEB DESIGN / WEB APPLICATIONS</h3>

        <div className="projectItem">
          <h4>Fuel Station Management System</h4>
          <p>Web-based system to manage fuel inventory, sales, and reports.</p>
          <span>Tech: MongoDB, Express, React, Node</span>
        </div>

        <div className="projectItem">
          <h4>Crypto Banking System</h4>
          <p>Secure web platform for crypto transactions and user account management.</p>
          <span>Tech: HTML, CSS, JavaScript, PHP, SQL</span>
        </div>

        <div className="projectItem">
          <h4>Shopping Mall Web Application</h4>
          <p>E-commerce web app with product browsing, cart, and checkout features.</p>
          <span>Tech: React, Node.js, MongoDB</span>
        </div>

        <div className="projectItem">
          <h4>Birthday Wishes Website (Frontend)</h4>
          <p>Creative frontend website to send personalized birthday wishes.</p>
          <span>Tech: HTML, CSS, JavaScript</span>
        </div>
      </div>

      {/* ================= APP ================= */}
      <div className="projectsSection">
        <h3 className="categoryTitle">APP DESIGN / APPLICATIONS</h3>

        <div className="projectItem">
          <h4>Online Job Portal Android App</h4>
          <p>Native Android app for job searching and applications.</p>
          <span>Tech: Kotlin, SQLite</span>
        </div>

        <div className="projectItem">
          <h4>Budget Planner Application</h4>
          <p>Angular-based application for tracking income and expenses.</p>
          <span>Tech: Angular 17</span>
        </div>

        <div className="projectItem">
          <h4>Social Media Platform for Fitness Enthusiasts</h4>
          <p>Social platform focused on fitness tracking, posts, and community interaction.</p>
          <span>Tech: Spring Boot, MongoDB</span>
        </div>
      </div>

      {/* SEE MORE */}
      <button className="workBtn">See More</button>

    </section>
  );
};

export default Works;
