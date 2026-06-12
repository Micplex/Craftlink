import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

const ServiceRequestPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const artisanParam = searchParams.get("artisan");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Redirect after showing success modal
      setTimeout(() => {
        navigate("/my-requests");
      }, 3000);
    }, 1500);
  };

  return (
    <div className="page" style={{ position: "relative" }}>
      <Navbar />
      <main className="page-content" style={{ maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        <div className="page-header" style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h1 className="page-title">
            {artisanParam ? `Book ${artisanParam}` : "Request a Service"}
          </h1>
          <p className="page-subtitle">Provide the details below so we can get your job sorted.</p>
        </div>

        <div className="form-container" style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", padding: "3rem" }}>
          <form onSubmit={handleSubmit}>
            
            {!artisanParam && (
              <div className="form-group">
                <label className="form-label">Service category</label>
                <select className="form-select" defaultValue="" required>
                  <option value="" disabled>Select category</option>
                  <option value="domestic">Domestic (Plumbing, Electrical, Cleaning)</option>
                  <option value="commercial">Commercial (Office setup, CCTV)</option>
                  <option value="industrial">Industrial (Welding, Equipment)</option>
                  <option value="professional">Professional (Tutors, Marketing)</option>
                </select>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Specific service needed</label>
              <input
                type="text"
                placeholder="e.g. Fix leaking tap in the kitchen"
                className="form-input"
                required
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "24px" }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Location / Address</label>
                <input
                  type="text"
                  placeholder="e.g. East Legon, Accra"
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Preferred Date & Time</label>
                <input
                  type="datetime-local"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Additional details & specific instructions</label>
              <textarea
                className="form-textarea"
                placeholder="Share any extra information that will help the artisan understand the job (size of the room, specific tool requirements, etc.)..."
                rows={4}
              />
            </div>

            <div className="form-group" style={{ marginTop: "1.5rem" }}>
              <label className="form-label">Upload Reference Photos (Optional)</label>
              <div style={{ 
                border: "2px dashed var(--color-border)", 
                padding: "2rem", 
                textAlign: "center", 
                borderRadius: "12px", 
                background: "var(--color-bg)", 
                cursor: "pointer", 
                color: "var(--color-text-dim)",
                transition: "all 0.2s"
              }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = "var(--color-gold)"}
              onMouseOut={(e) => e.currentTarget.style.borderColor = "var(--color-border)"}
              >
                 <div style={{ fontSize: "2rem", marginBottom: "8px" }}>📸</div>
                 Click to upload photos of the issue (Max 5MB)
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '24px', padding: "16px", fontSize: "1.1rem", opacity: isSubmitting ? 0.7 : 1 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing Request..." : (artisanParam ? "Confirm Booking" : "Submit Request")}
            </button>
          </form>
        </div>
      </main>
      <Footer />

      {/* Success Modal */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="match-modal" style={{ maxWidth: "400px" }}>
            <div style={{ fontSize: "4rem", marginBottom: "16px" }}>✅</div>
            <h2 style={{ color: "var(--color-gold)", margin: "0 0 16px 0" }}>Request Successful!</h2>
            <p style={{ color: "var(--color-text-main)", marginBottom: "24px" }}>
              Your booking has been confirmed and placed in escrow. Redirecting you to your tracking dashboard...
            </p>
            <div className="radar-pulse" style={{ position: 'relative', width: '40px', height: '40px', margin: '0 auto', border: '2px solid var(--color-gold)' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceRequestPage;
