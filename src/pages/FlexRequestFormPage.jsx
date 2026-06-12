import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

const FlexRequestFormPage = () => {
  const navigate = useNavigate();
  const [budgetType, setBudgetType] = useState("offers"); // 'amount' or 'offers'
  const [images, setImages] = useState([]);
  const [selectedService, setSelectedService] = useState("");

  const flexServices = [
    "Catering Services (Chefs, Cooks Etc.)", "Teachers/Tutors", "Digital Marketer",
    "Fashion And Tailoring Services", "Plumbers", "Electricians", "Carpenters",
    "Painters", "AC Repair & Maintenance", "Laundry & Dry Cleaning", "Makeup & Beauty",
    "Automotive Mechanics", "Event Planning", "Gardeners & Landscapers", "Interior Designers"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/flex-match");
  };

  const handleImageUpload = () => {
    if (images.length < 3) {
      setImages([...images, "new"]);
    }
  };

  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100vh", color: "var(--color-text-main)", fontFamily: "inherit" }}>
      {/* MOBILE MINI HEADER */}
      <div style={{ 
        background: "rgba(0,0,0,0.8)", 
        backdropFilter: "blur(10px)",
        padding: "1.2rem 1.5rem", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between",
        borderBottom: "1px solid var(--color-border)",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
          <button onClick={() => navigate("/dashboard")} style={{ background: "none", border: "none", fontSize: "1.8rem", cursor: "pointer", color: "var(--color-gold)", display: "flex", alignItems: "center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          </button>
          <h2 style={{ fontSize: "1.3rem", margin: 0, fontWeight: "700", letterSpacing: "-0.5px" }}>Flex Request</h2>
        </div>
        <button onClick={handleSubmit} style={{ background: "none", border: "none", color: "var(--color-gold)", fontWeight: "bold", fontSize: "1.05rem", cursor: "pointer" }}>Proceed</button>
      </div>

      <main style={{ maxWidth: "550px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        <form onSubmit={handleSubmit}>
          
          {/* OLD FORM FIELDS ADDED BACK */}
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="form-group">
              <label className="form-label" style={{ color: "var(--color-gold)", fontWeight: "700", textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "1px" }}>Task Title</label>
              <input
                type="text"
                placeholder="e.g. Fix leaking pipe under kitchen sink"
                className="form-input"
                style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "1.2rem" }}
                required
              />
            </div>

            <div className="form-group" style={{ marginTop: "2rem" }}>
              <label className="form-label" style={{ color: "var(--color-gold)", fontWeight: "700", textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "1px" }}>Service Type</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px" }}>
                {flexServices.map(service => (
                  <div
                    key={service}
                    onClick={() => setSelectedService(service)}
                    style={{
                      padding: "10px 18px",
                      borderRadius: "999px",
                      background: selectedService === service ? "rgba(212, 175, 55, 0.15)" : "var(--color-surface)",
                      color: selectedService === service ? "var(--color-gold)" : "var(--color-text-dim)",
                      border: selectedService === service ? "1px solid var(--color-gold)" : "1px solid var(--color-border)",
                      cursor: "pointer",
                      fontSize: "0.85rem",
                      transition: "all 0.3s ease"
                    }}
                  >
                    {service}
                  </div>
                ))}
              </div>
              <input type="hidden" value={selectedService} required />
            </div>

            <div className="form-group" style={{ marginTop: "2rem" }}>
              <label className="form-label" style={{ color: "var(--color-gold)", fontWeight: "700", textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "1px" }}>Task Description</label>
              <textarea
                className="form-textarea"
                placeholder="Describe exactly what needs to be done. The more detail, the better the match..."
                rows={4}
                style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "1.2rem" }}
                required
              />
            </div>
          </div>

          <div style={{ height: "1px", background: "var(--color-border)", margin: "2rem 0" }}></div>

          {/* Budget Section */}
          <div style={{ marginBottom: "2.5rem" }}>
            <h3 style={{ fontSize: "1.1rem", color: "var(--color-text-main)", marginBottom: "1.2rem", fontWeight: "600" }}>Budgeted Amount</h3>
            <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: "16px", padding: "6px", gap: "6px", border: "1px solid var(--color-border)" }}>
              <button 
                type="button"
                onClick={() => setBudgetType("amount")}
                style={{ 
                  flex: 1, padding: "14px", borderRadius: "12px", border: "none",
                  background: budgetType === "amount" ? "var(--color-gold)" : "transparent",
                  color: budgetType === "amount" ? "black" : "var(--color-text-muted)",
                  fontWeight: "700", cursor: "pointer", transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                }}>
                Set Amount
              </button>
              <button 
                type="button"
                onClick={() => setBudgetType("offers")}
                style={{ 
                  flex: 1, padding: "14px", borderRadius: "12px", border: budgetType === "offers" ? "none" : "none",
                  background: budgetType === "offers" ? "var(--color-gold)" : "transparent",
                  color: budgetType === "offers" ? "black" : "var(--color-text-muted)",
                  fontWeight: "700", cursor: "pointer", transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                }}>
                Open To Offers
              </button>
            </div>

            {budgetType === "amount" && (
              <div style={{ marginTop: "1.5rem", animation: "fadeIn 0.3s ease" }}>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <span style={{ position: "absolute", left: "1.2rem", color: "var(--color-gold)", fontWeight: "800", fontSize: "1.1rem" }}>GHS</span>
                  <input
                    type="number"
                    placeholder="Enter your maximum budget"
                    className="form-input"
                    style={{ 
                      background: "var(--color-surface)", 
                      border: "1px solid var(--color-gold)", 
                      borderRadius: "16px", 
                      padding: "1.2rem 1.2rem 1.2rem 4rem",
                      fontSize: "1.2rem",
                      fontWeight: "700"
                    }}
                    required
                  />
                </div>
              </div>
            )}

            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "15px", padding: "0 5px" }}>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-dim)", flex: 1, lineHeight: "1.4" }}>
                {budgetType === "offers" 
                  ? "Service Providers will propose their own fee based on the job description." 
                  : "State the maximum amount you are willing to pay for this task."}
              </p>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "var(--color-gold)", color: "black", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: "800" }}>?</div>
            </div>
          </div>

          {/* Location Input Card */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ background: "var(--color-surface)", borderRadius: "20px", padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid var(--color-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
              <div style={{ flex: 1 }}>
                 <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "var(--color-gold)", fontWeight: "800", marginBottom: "8px", letterSpacing: "1px" }}>Where?</label>
                 <input 
                  type="text" 
                  placeholder="Street address or Landmark" 
                  style={{ background: "transparent", border: "none", outline: "none", fontSize: "1.15rem", width: "100%", color: "white", padding: 0 }}
                  required
                />
              </div>
              <div style={{ background: "rgba(212, 175, 55, 0.1)", width: "45px", height: "45px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-gold)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-dim)", marginTop: "12px", paddingLeft: "10px", lineHeight: "1.4" }}>
              Your precise location is only shared once a provider accepts.
            </p>
          </div>

          {/* Date & Time Card */}
          <div style={{ marginBottom: "2.5rem" }}>
            <div style={{ background: "var(--color-surface)", borderRadius: "20px", padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid var(--color-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "var(--color-gold)", fontWeight: "800", marginBottom: "8px", letterSpacing: "1px" }}>When?</label>
                <input 
                  type="text" 
                  placeholder="Date & Time" 
                  style={{ background: "transparent", border: "none", outline: "none", fontSize: "1.15rem", width: "100%", color: "white", padding: 0 }}
                  onFocus={(e) => (e.target.type = "datetime-local")}
                  onBlur={(e) => (e.target.type = "text")}
                  required
                />
              </div>
              <div style={{ background: "rgba(212, 175, 55, 0.1)", width: "45px", height: "45px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-gold)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
            </div>
          </div>

          {/* Upload Images Section */}
          <div style={{ marginBottom: "7rem" }}>
            <h3 style={{ fontSize: "1.1rem", color: "white", marginBottom: "6px", fontWeight: "600" }}>Upload Images</h3>
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-dim)", marginBottom: "1.5rem", lineHeight: "1.4" }}>
              Attach up to 3 photos to help providers understand the task better (e.g. photos of a faulty AC).
            </p>
            <div style={{ display: "flex", gap: "15px" }}>
              {[0, 1, 2].map((i) => (
                <div 
                  key={i}
                  onClick={handleImageUpload}
                  style={{ 
                    flex: 1, 
                    aspectRatio: "1/1", 
                    borderRadius: "24px", 
                    background: images[i] ? "rgba(76, 175, 80, 0.05)" : "rgba(255, 255, 255, 0.02)",
                    display: "flex", 
                    flexDirection: "column",
                    alignItems: "center", 
                    justifyContent: "center", 
                    cursor: "pointer",
                    border: images[i] ? "2px solid #4CAF50" : "2px dashed rgba(212, 175, 55, 0.2)", 
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    position: "relative",
                    overflow: "hidden"
                  }}
                  onMouseOver={(e) => {
                    if (!images[i]) {
                      e.currentTarget.style.borderColor = "var(--color-gold)";
                      e.currentTarget.style.background = "rgba(212, 175, 55, 0.05)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!images[i]) {
                      e.currentTarget.style.borderColor = "rgba(212, 175, 55, 0.2)";
                      e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                    }
                  }}
                >
                  {i === 0 && (
                    <div style={{ 
                      position: "absolute", 
                      top: "12px", 
                      left: "12px", 
                      background: "var(--color-gold)", 
                      color: "black", 
                      fontSize: "0.6rem", 
                      fontWeight: "900", 
                      padding: "4px 8px", 
                      borderRadius: "6px",
                      textTransform: "uppercase"
                    }}>
                      Cover
                    </div>
                  )}
                  
                  {images[i] ? (
                    <div style={{ textAlign: "center", animation: "scaleIn 0.3s ease" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4CAF50", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#4CAF50" }}>Uploaded</span>
                    </div>
                  ) : (
                    <div style={{ textAlign: "center" }}>
                       <div style={{ color: "var(--color-gold)", opacity: 0.6, marginBottom: "8px" }}>
                         <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                       </div>
                       <span style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--color-text-dim)" }}>Photo {i + 1}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Action Button */}
          <div style={{ marginTop: "3rem", paddingBottom: "2rem" }}>
            <button 
              type="submit" 
              className="btn-primary"
              style={{ 
                width: "100%", padding: "1.2rem", borderRadius: "18px", background: "var(--color-gold)", 
                color: "black", fontSize: "1.15rem", fontWeight: "800", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "12px",
                boxShadow: "0 15px 35px rgba(212, 175, 55, 0.25)"
              }}>
              Proceed with request
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          </div>
          
        </form>
      </main>
    </div>
  );
};

export default FlexRequestFormPage;
