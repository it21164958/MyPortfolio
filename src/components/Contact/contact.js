import React, { useRef } from 'react';
import './contact.css';
import HTML from '../../assets/HTML.png';
import JS from '../../assets/JS.png';
import Angular from '../../assets/Angular.png';
import C from '../../assets/C.png';
import Figma from '../../assets/Figma.png';
import ReactLogo from '../../assets/ReactLogo.png';
import FacebookIcon from '../../assets/facebook-icon.png';
import LinkedinIcon from '../../assets/linkedin-icon.png';
import InstagramIcon from '../../assets/instagram-icon.png';
import YoutubeIcon from '../../assets/youtube-icon.png';
import emailjs from '@emailjs/browser';


const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_hshrcte', 'service_hshrcte', form.current, {
        publicKey: '29XS•••••••••••••••••',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <section id="contactPage">
      
      {/* CLIENTS / SKILLS */}
      <div id="clients">
        <h1 className="contactpageTitle">My clients</h1>
        <p className="clientDesc">
          I have worked with these technologies/skills so far, and I really enjoy it.
        </p>

        <div className="clientImgs">
          <img src={HTML} alt="HTML" className="clientImg" />
          <img src={JS} alt="JavaScript" className="clientImg" />
          <img src={Angular} alt="Angular" className="clientImg" />
          <img src={C} alt="C++" className="clientImg" />
          <img src={Figma} alt="Figma" className="clientImg" />
          <img src={ReactLogo} alt="React" className="clientImg" />
        </div>
      </div>

      {/* CONTACT */}
      <div id="contact">
        <h1 className="contactPageTitle">Contact Me</h1>
        <span className="contactDesc">
          Please fill out the form below to discuss any work opportunities
        </span>

        <form className="contactForm" ref={form} onSubmit={sendEmail}>
          <input type="text" className="name" placeholder='Your Name' name='your_name' />
          <input type="email" className="email" placeholder='Your Email' name='your_email' />
          <textarea
            className="msg"
            name="message"
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button type="submit" className="submitBtn">
            Submit
          </button>

          {/* SOCIAL ICONS */}
          <div className="links">
            <div className="iconWrap">
              <img src={FacebookIcon} alt="Facebook" />
            </div>

            <div className="iconWrap linkedin">
              <img src={LinkedinIcon} alt="LinkedIn" />
            </div>

            <div className="iconWrap">
              <img src={InstagramIcon} alt="Instagram" />
            </div>

            <div className="iconWrap">
              <img src={YoutubeIcon} alt="YouTube" />
            </div>
          </div>
        </form>
      </div>

    </section>
  );
};

export default Contact;