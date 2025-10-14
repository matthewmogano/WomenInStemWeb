import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import components
import Navbar from './components/navbar';
import Footer from './components/Footer';

// Import pages
import Home from './pages/Home';
import AstroSpace from './pages/AstroSpace';
import Blog from './pages/Blog';
import Teams from './pages/Teams';
import News from './pages/News';
import Contact from './pages/Contact';
import About from './pages/About';


// Import CSS
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar will appear on all pages */}
        <Navbar />
        
        {/* Page content will change based on the route */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/astro-space" element={<AstroSpace />} />
            
            {/* 404 page - optional but recommended */}
            <Route path="*" element={
              <div className="container-fluid py-5">
                <div className="row justify-content-center">
                  <div className="col-12 col-md-6 text-center">
                    <h1>404 - Page Not Found</h1>
                    <p className="lead">The page you're looking for doesn't exist.</p>
                    <a href="/" className="btn btn-primary">Go Home</a>
                  </div>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
      <Footer />
    </Router>
  );
}

export default App;