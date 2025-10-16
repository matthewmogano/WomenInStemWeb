import React from 'react';

const Teams = () => {
  return (
    <div style={{ padding: '60px 0', minHeight: '100vh', background: '#f8f9fa' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2d3748', marginBottom: '15px' }}>
            Our Teams
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#718096', maxWidth: '600px', margin: '0 auto' }}>
            Meet the dedicated teams working to advance STEM, Astronomy, and Space Science education across Africa.
          </p>
        </div>

        <div className="row g-4">
          {/* Leadership Team */}
          <div className="col-md-6">
            <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#c43c2dff', marginBottom: '20px', fontSize: '1.5rem' }}>Leadership Team</h3>
              <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                Our leadership team guides the strategic direction and vision of Women in STEM - International, 
                ensuring we meet our mission of empowering individuals through education and outreach.
              </p>
              <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '15px' }}>
                Content coming soon...
              </p>
            </div>
          </div>

          {/* Education & Outreach Team */}
          <div className="col-md-6">
            <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#c43c2dff', marginBottom: '20px', fontSize: '1.5rem' }}>Education & Outreach</h3>
              <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                This team develops and delivers workshops, training programs, and educational content 
                to students, teachers, and communities across Botswana and Africa.
              </p>
              <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '15px' }}>
                Content coming soon...
              </p>
            </div>
          </div>

          {/* Research & Development Team */}
          <div className="col-md-6">
            <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#c43c2dff', marginBottom: '20px', fontSize: '1.5rem' }}>Research & Development</h3>
              <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                Our R&D team focuses on innovative approaches to STEM education and works on 
                collaborative research projects in astronomy and space science.
              </p>
              <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '15px' }}>
                Content coming soon...
              </p>
            </div>
          </div>

          {/* Partnerships & Collaboration Team */}
          <div className="col-md-6">
            <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#c43c2dff', marginBottom: '20px', fontSize: '1.5rem' }}>Partnerships & Collaboration</h3>
              <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                Building strategic partnerships with local and international organizations to 
                expand our reach and impact in the STEM and Space sectors.
              </p>
              <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '15px' }}>
                Content coming soon...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teams;