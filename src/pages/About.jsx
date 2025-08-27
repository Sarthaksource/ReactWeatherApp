import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const About = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="nav">
        <Navbar />
      </div>
      <div className="main design1">
        <section className="about-info">
          <br />
          <h2>About the Dashboard</h2>
          <p>This weather dashboard is designed to provide essential weather information at a glance.</p>
          <ul>
            <li>Real-time weather updates</li>
            <li>Interactive maps for navigation</li>
            <li>Recent Searches</li>
            <li>Customizable forecast views</li>
          </ul>
        </section>
        <section className="technologies">
          <br />
          <h2>Technologies Used</h2>
          <p>This dashboard is powered by modern tools and technologies:</p>
          <ul>
            <li>Frontend: HTML, CSS, JavaScript (React)</li>
            <li>API: OpenWeatherMap API</li>
          </ul>
        </section>
        <section className="cta">
          <br />
          <h2>Get Started Now</h2>
          <p>Click below to explore real-time weather updates and maps:</p>
          <button onClick={() => navigate('/')}>Check Weather</button>
        </section>
      </div>
    </>
  );
};

export default About;