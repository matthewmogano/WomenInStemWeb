import React from 'react';

const News = () => {
  return (
    <div style={{ padding: '60px 0', minHeight: '100vh', background: '#f8f9fa' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2d3748', marginBottom: '15px' }}>
            Opportunities & News
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#718096', maxWidth: '700px', margin: '0 auto' }}>
            Stay updated with the latest opportunities, news, and developments in STEM, Astronomy, and Space industries.
          </p>
        </div>

        {/* Opportunities Section */}
        <div style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2rem', color: '#c43c2dff', marginBottom: '30px' }}>Latest Opportunities</h2>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', height: '100%' }}>
                <div style={{ background: '#ea8966ff', color: 'white', padding: '5px 15px', borderRadius: '5px', display: 'inline-block', marginBottom: '15px', fontSize: '0.85rem' }}>
                  Scholarship
                </div>
                <h4 style={{ color: '#2d3748', marginBottom: '15px' }}>Opportunity Title</h4>
                <p style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Brief description of the opportunity will go here. Details about deadlines and requirements.
                </p>
                <p style={{ color: '#718096', fontSize: '0.85rem', marginTop: '15px' }}>
                  Deadline: TBA
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', height: '100%' }}>
                <div style={{ background: '#a2544bff', color: 'white', padding: '5px 15px', borderRadius: '5px', display: 'inline-block', marginBottom: '15px', fontSize: '0.85rem' }}>
                  Workshop
                </div>
                <h4 style={{ color: '#2d3748', marginBottom: '15px' }}>Opportunity Title</h4>
                <p style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Brief description of the opportunity will go here. Details about deadlines and requirements.
                </p>
                <p style={{ color: '#718096', fontSize: '0.85rem', marginTop: '15px' }}>
                  Deadline: TBA
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', height: '100%' }}>
                <div style={{ background: '#667eea', color: 'white', padding: '5px 15px', borderRadius: '5px', display: 'inline-block', marginBottom: '15px', fontSize: '0.85rem' }}>
                  Competition
                </div>
                <h4 style={{ color: '#2d3748', marginBottom: '15px' }}>Opportunity Title</h4>
                <p style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Brief description of the opportunity will go here. Details about deadlines and requirements.
                </p>
                <p style={{ color: '#718096', fontSize: '0.85rem', marginTop: '15px' }}>
                  Deadline: TBA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* News Section */}
        <div>
          <h2 style={{ fontSize: '2rem', color: '#c43c2dff', marginBottom: '30px' }}>Latest News</h2>
          
          <div className="row g-4">
            <div className="col-lg-8">
              <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '10px' }}>October 12, 2025</p>
                <h3 style={{ color: '#2d3748', marginBottom: '15px' }}>News Article Title</h3>
                <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                  This is where the news article content will go. Summary of recent events, 
                  announcements, or developments in STEM and Space industries relevant to our community.
                </p>
                <a href="#" style={{ color: '#c43c2dff', textDecoration: 'none', fontWeight: '600' }}>Read More →</a>
              </div>

              <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '10px' }}>October 10, 2025</p>
                <h3 style={{ color: '#2d3748', marginBottom: '15px' }}>Another News Article</h3>
                <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                  This is where the news article content will go. Summary of recent events, 
                  announcements, or developments in STEM and Space industries relevant to our community.
                </p>
                <a href="#" style={{ color: '#c43c2dff', textDecoration: 'none', fontWeight: '600' }}>Read More →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;