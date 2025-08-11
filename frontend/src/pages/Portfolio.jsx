import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import codingImg from '../assets/coding.jpg';
import osuImg from '../assets/osu.jpg';
import machineShopImg from '../assets/machine_shop.jpeg';
import './Portfolio.css';

const Portfolio = () => (
  <>
    <Header />
    <div className="resume-container">
      <div className="section-container">
        <div className="section-image">
          <img src={codingImg} alt="Projects & Programming" />
        </div>
        <div className="section-text">
          <div className="section-title">
            <h2>Projects & Programming</h2>
          </div>
          <div className="section-body">
            <p>Throughout my educational journey, I have created many different projects and experimented with various programming languages and frameworks. One of my most notable projects was developed with a partner in class. For this project, the entire class was to divide into teams of two and compete to make the most innovative and engaging game in C, using one of Ohio State's libraries. My teammate and I ended up winning Best in Class with a Blackjack emulator!</p>
          </div>
        </div>
      </div>
      <div className="section-container reverse">
        <div className="section-image">
          <img src={osuImg} alt="Education and Leadership" />
        </div>
        <div className="section-text">
          <div className="section-title">
            <h2>Education and Leadership</h2>
          </div>
          <div className="section-body">
            <p>At The Ohio State University, I am a member of the Delta Theta Sigma agricultural fraternity, where I currently serve as the Director of Communications. In this role, I am responsible for posting on the Delta Theta Sigma Instagram and Facebook pages as well as maintaining and improving the website. Apart from the fraternity, I am a member of BDAA (Big Data Analytics Association).</p>
          </div>
        </div>
      </div>
      <div className="section-container">
        <div className="section-image">
          <img src={machineShopImg} alt="Career Experience" />
        </div>
        <div className="section-text">
          <div className="section-title">
            <h2>Career Experience</h2>
          </div>
          <div className="section-body">
            <p>Working in the manufacturing industry has taught me many valuable lessons about attention to detail and that small changes in a machine can have a tremendous impact on the machined part. Many different variables such as temperature, tool wear, and coolant levels can drastically change how a part may turn out. I apply this lesson to programming by recognizing that a single line of code can drastically change a project, and that understanding an entire system is vital to problem solving within it.</p>
          </div>
        </div>
      </div>
  <a href="/EMERSON_SCHNIPKE_RESUME_2024.pdf" download="EMERSON_SCHNIPKE_RESUME" className="download">DOWNLOAD RESUME</a>
    </div>
    <Footer />
  </>
);

export default Portfolio;
