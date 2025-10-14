import React, { useState } from 'react';

const Blog = () => {

  const [posts] = useState([
    {
      id: 1,
      title: "Getting Started with React",
      author: "John Doe",
      date: "October 5, 2025",
      excerpt: "Learn the basics of React and start building modern web applications with component-based architecture.",
      content: "React is a powerful JavaScript library for building user interfaces. It makes creating interactive UIs painless with its component-based approach."
    },
    {
      id: 2,
      title: "Understanding Bootstrap",
      author: "Jane Smith",
      date: "October 3, 2025",
      excerpt: "Bootstrap is the most popular CSS framework for developing responsive and mobile-first websites.",
      content: "With Bootstrap, you can quickly prototype and build responsive websites using its extensive library of components and utilities."
    },
    {
      id: 3,
      title: "Web Development Best Practices",
      author: "Mike Johnson",
      date: "October 1, 2025",
      excerpt: "Discover essential best practices that every web developer should follow to create maintainable code.",
      content: "Writing clean, maintainable code is crucial for long-term project success. Always comment your code and follow consistent naming conventions."
    }
  ]);

  return (
    <>
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet"
      />
      
      <div className="container my-5">
        <div className="row">
          <div className="col-12 mb-4">
            <h1 className="display-4">Blog Posts</h1>
            <p className="lead text-muted">Latest articles and updates</p>
          </div>
        </div>
        
        <div className="row">
          {posts.map(post => (
            <div key={post.id} className="col-md-12 mb-4">
              <div className="card">
                <div className="card-body">
                  <h2 className="card-title">{post.title}</h2>
                  <p className="text-muted">
                    By {post.author} | {post.date}
                  </p>
                  <p className="card-text">{post.excerpt}</p>
                  <button className="btn btn-primary">Read More</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;