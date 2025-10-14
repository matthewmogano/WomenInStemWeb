import React from 'react';

const AstroSpace = () => {
  return (
    <div style={{ padding: '60px 0', minHeight: '100vh', background: '#f8f9fa' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2d3748', marginBottom: '15px' }}>
            Astro-Space Talk Series
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#718096', maxWidth: '700px', margin: '0 auto' }}>
            Join us for engaging discussions about space exploration, astronomy, and the wonders of the universe.
          </p>
        </div>

        {/* Podcast Info */}
        <div style={{ background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '50px' }}>
          <div className="row align-items-center">
            <div className="col-md-8">
              <h2 style={{ color: '#c43c2dff', marginBottom: '20px' }}>About the Podcast</h2>
              <p style={{ color: '#4a5568', lineHeight: '1.8', fontSize: '1.05rem' }}>
                The Astro-Space Talk Series is a podcast dedicated to exploring the fascinating world of 
                space science, astronomy, and technology. Our hosts bring you insightful conversations, 
                interviews with experts, and discussions about the latest developments in space exploration.
              </p>
              <div style={{ marginTop: '25px' }}>
                <a 
                  href="https://creators.spotify.com/pod/show/1xZW5J6ex9v5AjFuD6GK9Q/episodes" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ 
                    background: 'linear-gradient(135deg, #ea8966ff 0%, #a2544bff 100%)', 
                    color: 'white', 
                    padding: '12px 30px', 
                    borderRadius: '25px', 
                    textDecoration: 'none', 
                    display: 'inline-block',
                    fontWeight: '600'
                  }}
                >
                  🎧 Listen on Spotify
                </a>
              </div>
            </div>
            <div className="col-md-4" style={{ textAlign: 'center', marginTop: '20px' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                width: '150px', 
                height: '150px', 
                borderRadius: '50%', 
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem'
              }}>
                🎙️
              </div>
            </div>
          </div>
        </div>

        {/* Hosts Section */}
        <div>
          <h2 style={{ fontSize: '2rem', color: '#c43c2dff', marginBottom: '30px', textAlign: 'center' }}>
            Meet Our Hosts
          </h2>
          
          <div className="row g-4">
            {/* Host 1 */}
            <div className="col-md-4">
              <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center', height: '100%' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, #ea8966ff 0%, #a2544bff 100%)', 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '50%', 
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem'
                }}>
                  👤
                </div>
                <h4 style={{ color: '#2d3748', marginBottom: '10px' }}>Host Name 1</h4>
                <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '15px' }}>Title/Role</p>
                <p style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Brief bio and background information about the host will go here. 
                  Their expertise and interests in space science.
                </p>
              </div>
            </div>

            {/* Host 2 */}
            <div className="col-md-4">
              <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center', height: '100%' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '50%', 
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem'
                }}>
                  👤
                </div>
                <h4 style={{ color: '#2d3748', marginBottom: '10px' }}>Host Name 2</h4>
                <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '15px' }}>Title/Role</p>
                <p style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Brief bio and background information about the host will go here. 
                  Their expertise and interests in space science.
                </p>
              </div>
            </div>

            {/* Host 3 */}
            <div className="col-md-4">
              <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center', height: '100%' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)', 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '50%', 
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem'
                }}>
                  👤
                </div>
                <h4 style={{ color: '#2d3748', marginBottom: '10px' }}>Host Name 3</h4>
                <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '15px' }}>Title/Role</p>
                <p style={{ color: '#4a5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Brief bio and background information about the host will go here. 
                  Their expertise and interests in space science.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Episodes Placeholder */}
        <div style={{ marginTop: '50px', background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#2d3748', marginBottom: '20px' }}>Recent Episodes</h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
            Episode list and descriptions coming soon. Visit our Spotify page to listen to the latest episodes!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AstroSpace;