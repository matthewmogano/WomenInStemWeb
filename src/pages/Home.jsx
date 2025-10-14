import React from 'react';
import wisLogoBlue from "../assets/LOGO1 COPY PNG@300x.png"
const Home = () => {
  return (
    <>
      <style>{`
        .hero-section {
          background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url('/src/assets/nasa-background.jpg');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          position: relative;
        }

        .hero-content {
          text-align: center;
          padding: 40px 20px;
          max-width: 900px;
          animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: bold;
          margin-bottom: 20px;
          text-shadow: 2px 2px 8px rgba(0,0,0,0.7);
          line-height: 1.2;
        }

        .hero-subtitle {
          font-size: 1.8rem;
          margin-bottom: 15px;
          text-shadow: 1px 1px 4px rgba(0,0,0,0.7);
          font-weight: 300;
        }

        .hero-description {
          font-size: 1.2rem;
          margin-bottom: 30px;
          text-shadow: 1px 1px 4px rgba(0,0,0,0.7);
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-btn {
          padding: 15px 35px;
          font-size: 1.1rem;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          font-weight: 600;
        }

        .btn-primary-hero {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary-hero:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary-hero {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 2px solid white;
          backdrop-filter: blur(10px);
        }

        .btn-secondary-hero:hover {
          background: white;
          color: #667eea;
          transform: translateY(-3px);
        }

        .opportunities-section {
          background: white;
          padding: 80px 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-header h2 {
          font-size: 2.5rem;
          font-weight: bold;
          color: #2d3748;
          margin-bottom: 15px;
        }

        .section-header p {
          font-size: 1.2rem;
          color: #718096;
          max-width: 700px;
          margin: 0 auto;
        }

        .card {
          border: none;
          border-radius: 15px;
          overflow: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          height: 100%;
          background: white;
        }

        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .card-icon {
          width: 80px;
          height: 80px;
          margin: 30px auto 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
        }

        .card-body {
          padding: 20px 30px 30px;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #2d3748;
          margin-bottom: 15px;
          text-align: center;
        }

        .card-text {
          color: #4a5568;
          font-size: 1rem;
          line-height: 1.6;
          text-align: center;
        }

        .card-link {
          display: block;
          text-align: center;
          margin-top: 20px;
          color: #667eea;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .card-link:hover {
          color: #764ba2;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-subtitle {
            font-size: 1.3rem;
          }
          .hero-description {
            font-size: 1rem;
          }
          .section-header h2 {
            font-size: 2rem;
          }
        }
      `}</style>

      {/* Hero Section with Background Image */}
      <section className="hero-section">
        <div className="hero-content">
          <img 
            src={wisLogoBlue} 
            alt="Women in STEM International Logo" 
            style={{ maxWidth: '300px', marginBottom: '30px', animation: 'fadeInUp 1.2s ease-out' }}
          />
          <h1 className="hero-title">
            STEM, Astronomy and Space Education
          </h1>
          <h2 className="hero-subtitle">
            Outreach and Consulting
          </h2>
          <p className="hero-description">
            Women in STEM - International provides STEM, Astronomy and Space Technology 
            intelligence, consulting, news and opportunities for Botswana and Africa space industry
          </p>
          <div className="hero-buttons">
            <a href="/about" className="hero-btn btn-primary-hero">Learn More</a>
            <a href="/contact" className="hero-btn btn-secondary-hero">Get Involved</a>
          </div>
        </div>
      </section>

      {/* Opportunities & News Section */}
      <section className="opportunities-section">
        <div className="container">
          <div className="section-header">
            <h2>What We Offer</h2>
            <p>Empowering communities through education, training, and opportunities in STEM and Space Sciences</p>
          </div>

          <div className="row g-4">
            {/* Training & Workshops Card */}
            <div className="col-md-6 col-lg-3">
              <div className="card">
                <div className="card-icon">
                  🎓
                </div>
                <div className="card-body">
                  <h3 className="card-title">Training & Workshops</h3>
                  <p className="card-text">
                    We offer training courses and workshops on STEM, Astronomy, Space Science, 
                    and Technology for youth, students, girls, young women, and teachers.
                  </p>
                  <a href="#" className="card-link">Learn More →</a>
                </div>
              </div>
            </div>

            {/* Professional Development Card */}
            <div className="col-md-6 col-lg-3">
              <div className="card">
                <div className="card-icon">
                  💼
                </div>
                <div className="card-body">
                  <h3 className="card-title">Professional Development</h3>
                  <p className="card-text">
                    We provide career coaching, guidance, mentorship, and counseling to support 
                    building careers in the Astronomy and Space sector.
                  </p>
                  <a href="#" className="card-link">Explore Careers →</a>
                </div>
              </div>
            </div>

            {/* Social Responsibility Card */}
            <div className="col-md-6 col-lg-3">
              <div className="card">
                <div className="card-icon">
                  🤝
                </div>
                <div className="card-body">
                  <h3 className="card-title">Social Responsibility</h3>
                  <p className="card-text">
                    We facilitate educational and outreach programs for underprivileged communities 
                    to advance quality education and sustainable careers.
                  </p>
                  <a href="#" className="card-link">Our Impact →</a>
                </div>
              </div>
            </div>

            {/* News & Opportunities Card */}
            <div className="col-md-6 col-lg-3">
              <div className="card">
                <div className="card-icon">
                  📰
                </div>
                <div className="card-body">
                  <h3 className="card-title">News & Opportunities</h3>
                  <p className="card-text">
                    Building a change-driven global community by sharing news, resources, 
                    and opportunities in STEM, Astronomy, and Space industries.
                  </p>
                  <a href="#" className="card-link">View All →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;