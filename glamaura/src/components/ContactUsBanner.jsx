import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './ContactUsBanner.css'; // Your custom styles

const ContactUsBanner = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="luxury-banner">
      <div className="content-container">
        <h1 className="main-title" data-aos="fade-up">Get in Touch</h1>
        <h2 className="headline" data-aos="fade-up" data-aos-delay="200">
          Step into the World of Elegance
        </h2>
        <p className="description" data-aos="fade-up" data-aos-delay="400">
          Whether you have a question, suggestion, or just want to say hello — we're always here to connect. Your journey with GlamAura begins now.
        </p>
        <a href="/contactus" className="cta-button" data-aos="fade-up" data-aos-delay="600">
          <b>Contact Us</b>
        </a>
      </div>
    </div>
  );
};

export default ContactUsBanner;
