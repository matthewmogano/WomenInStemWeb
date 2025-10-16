import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import components
import Navbar from './components/navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Import public pages
import Home from './pages/Home';
import AstroSpace from './pages/AstroSpace';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Teams from './pages/Teams';
import News from './pages/News';
import Contact from './pages/Contact';
import About from './pages/About';

// Import admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageBlogs from './pages/admin/ManageBlogs';
import CreateBlog from './pages/admin/CreateBlog';
import EditBlog from './pages/admin/EditBlog';

// Import Context
import { AuthProvider } from './context/AuthContext';

// Import CSS
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          {/* Navbar will appear on all pages */}
          <Navbar />
          
          {/* Page content will change based on the route */}
          <main className="flex-grow-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/news" element={<News />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/astro-space" element={<AstroSpace />} />
              
              {/* Admin Login (Not Protected) */}
              <Route path="/admin/login" element={<AdminLogin />} />
              
              {/* Protected Admin Routes */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin/blogs" 
                element={
                  <ProtectedRoute>
                    <ManageBlogs />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin/blogs/create" 
                element={
                  <ProtectedRoute>
                    <CreateBlog />
                  </ProtectedRoute>
                } 
              />

              <Route 
  path="/admin/blogs/edit/:id" 
  element={
    <ProtectedRoute>
      <EditBlog />
    </ProtectedRoute>
  } 
/>
              
              {/* 404 page */}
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
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;