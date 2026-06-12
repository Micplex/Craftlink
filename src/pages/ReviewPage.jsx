import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

const InteractiveStars = ({ rating, setRating }) => {
  return (
    <div style={{ display: 'flex', gap: '8px', fontSize: '2rem', cursor: 'pointer', color: '#333' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{ color: rating >= star ? '#d4af37' : '#333', transition: 'color 0.2s' }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

const ReviewPage = () => {
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="page">
      <Navbar />
      <main className="page-content" style={{ maxWidth: '600px' }}>
        <div className="page-header">
          <h1 className="page-title">Leave a Review</h1>
          <p className="page-subtitle">Share your experience to help others find the best artisans.</p>
        </div>

        <div className="form-container">
          <form onSubmit={(e) => {
            e.preventDefault();
            if (rating === 0) {
              alert("Please select a rating star first.");
              return;
            }
            alert("Review submitted! Thank you.");
            navigate('/dashboard');
          }}>
            <div className="form-group" style={{ textAlign: 'center', padding: '20px 0' }}>
              <label className="form-label" style={{ fontSize: '1.2rem', color: '#fff' }}>Rate your experience</label>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <InteractiveStars rating={rating} setRating={setRating} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Write your review</label>
              <textarea
                className="form-textarea"
                placeholder="Tell us what went well, how the communication was, and what could be better..."
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
              Submit Review
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReviewPage;

