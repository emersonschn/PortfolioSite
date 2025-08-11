import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './about.css'; // Adjust if you move styles
import myself from '../assets/senior_picture2.jpg';

const About = () => (
  <>
    <Header />
    <div className="container">
      <div className="left">
        <img src={myself} className="myself" alt="Emerson Schnipke" />
      </div>
      <div className="right">
        <h1 className="p-title">About Me</h1>
        <p>
          Hi! My name is Emerson Schnipke and I am studying Computer Science and Engineering at The Ohio State University. I am very passionate about programming and have been doing it since grade school. I also enjoy reading, camping, and playing guitar in my free time.<br /><br />
          Keep up with all of my most recent projects and experiences on my blog and GitHub! For any business inquiries or project collaboration requests, feel free to reach out to me via email or LinkedIn.
        </p>
      </div>
    </div>
    <Footer />
  </>
);

export default About;
