import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

// Mock Data for past complaints/support tickets
const MOCK_TICKETS = [
  {
    id: "TKT-00142",
    subject: "Artisan arrived late and charged extra",
    associatedRequest: "REQ-0945 (Electrical Repairs)",
    date: "06 Oct, 2026",
    status: "Resolved",
    lastUpdate: "Support team refunded GHS 50.00 to wallet."
  },
  {
    id: "TKT-00189",
    subject: "Quality of cleaning service was poor",
    associatedRequest: "REQ-0882 (Cleaning)",
    date: "29 Sep, 2026",
    status: "In Review",
    lastUpdate: "Awaiting response from artisan."
  }
];

const ComplaintsPage = ({ isEmbedded }) => {
  const [activeTab, setActiveTab] = useState("new"); // 'new' | 'history'

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    alert("Your complaint has been submitted. Our support team will review it within 24 hours.");
    setActiveTab("history"); // Switch to history tab after submission
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Open": return "#2196f3";       // Blue
      case "In Review": return "#d4af37";  // Gold
      case "Resolved": return "#4caf50";   // Green
      default: return "#888";
    }
  };

  return (
    <div className={isEmbedded ? "" : "page"}>
      {!isEmbedded && <Navbar />}
      <main className={isEmbedded ? "" : "page-content"} style={{ maxWidth: '900px', margin: '0 auto', width: '100%', padding: isEmbedded ? '0' : '2rem 1rem', minHeight: isEmbedded ? 'auto' : '70vh' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: "2rem" }}>
          <div>
            <h1 style={{ fontSize: isEmbedded ? "1.8rem" : "2rem", color: "var(--color-text-main)", margin: "0 0 4px 0" }}>Support Center</h1>
            <p style={{ color: "var(--color-text-muted)", margin: 0 }}>Report an issue, dispute a charge, or get help.</p>
          </div>
          {!isEmbedded && <Link to="/dashboard" style={{ color: "var(--color-gold)", textDecoration: "none" }}>← Back to Dashboard</Link>}
        </div>

        {/* Tab Navigation */}
        <div style={{ display: "flex", gap: "1rem", borderBottom: "1px solid var(--color-border)", marginBottom: "2rem" }}>
          <button 
            onClick={() => setActiveTab('new')} 
            style={{ 
              background: "transparent", 
              border: "none", 
              padding: "1rem", 
              color: activeTab === 'new' ? "var(--color-gold)" : "var(--color-text-dim)", 
              borderBottom: activeTab === 'new' ? "2px solid var(--color-gold)" : "2px solid transparent", 
              cursor: "pointer", 
              fontSize: "1.1rem", 
              fontWeight: activeTab === 'new' ? "600" : "400" 
            }}
          >
            Submit New Ticket
          </button>
          <button 
            onClick={() => setActiveTab('history')} 
            style={{ 
              background: "transparent", 
              border: "none", 
              padding: "1rem", 
              color: activeTab === 'history' ? "var(--color-gold)" : "var(--color-text-dim)", 
              borderBottom: activeTab === 'history' ? "2px solid var(--color-gold)" : "2px solid transparent", 
              cursor: "pointer", 
              fontSize: "1.1rem", 
              fontWeight: activeTab === 'history' ? "600" : "400" 
            }}
          >
            Ticket History
          </button>
        </div>

        {/* Content Area */}
        {activeTab === 'new' ? (
          <div style={{ background: "var(--color-surface)", borderRadius: "16px", padding: "2.5rem", border: "1px solid var(--color-border)" }}>
            <h2 style={{ fontSize: "1.5rem", color: "var(--color-text-main)", marginBottom: "1.5rem" }}>Open a Dispute</h2>
            <form onSubmit={handleSubmitTicket}>
              
              <div className="form-group">
                <label className="form-label">Related Request / Booking (Optional)</label>
                <select className="form-select" defaultValue="">
                  <option value="" disabled>Select a recent booking</option>
                  <option value="REQ-1029">REQ-1029: Plumbing - Fix Kitchen Sink (In Progress)</option>
                  <option value="REQ-0945">REQ-0945: Electrical Repairs - AC Installation (Completed)</option>
                  <option value="REQ-0882">REQ-0882: Cleaning - 3 Bedroom Deep Clean (Cancelled)</option>
                  <option value="none">Not related to a specific booking</option>
                </select>
              </div>

              <div className="form-group" style={{ marginTop: "1.5rem" }}>
                <label className="form-label">Subject</label>
                <select className="form-select" defaultValue="" required>
                  <option value="" disabled>Select the nature of your issue</option>
                  <option value="artisan_no_show">Artisan did not show up</option>
                  <option value="poor_quality">Poor quality of service</option>
                  <option value="overcharged">I was overcharged or asked to pay outside the app</option>
                  <option value="unprofessional_behavior">Unprofessional behavior</option>
                  <option value="app_bug">App bug or technical issue</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group" style={{ marginTop: "1.5rem" }}>
                <label className="form-label">Description</label>
                <textarea 
                  className="form-textarea" 
                  placeholder="Please provide as much detail as possible about what happened..." 
                  rows={5}
                  required
                ></textarea>
              </div>

              <div className="form-group" style={{ marginTop: "1.5rem" }}>
                <label className="form-label">Attachments (Photos/Screenshots)</label>
                <div style={{ border: "2px dashed var(--color-border)", padding: "2rem", textAlign: "center", borderRadius: "8px", background: "var(--color-bg)", cursor: "pointer", color: "var(--color-text-dim)" }}>
                   📸 Click to upload evidence (Max 3 files)
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: "2rem", width: "100%", padding: "14px", fontSize: "1.1rem" }}>
                Submit Support Ticket
              </button>
              <p style={{ textAlign: "center", color: "var(--color-text-muted)", fontSize: "0.85rem", marginTop: "1rem" }}>
                Our trust & safety team typically responds within 1-2 hours.
              </p>
            </form>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {MOCK_TICKETS.length > 0 ? (
              MOCK_TICKETS.map(ticket => (
                <div key={ticket.id} style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "12px",
                  padding: "1.5rem"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                    <div>
                      <div style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "4px" }}>
                        {ticket.id} • {ticket.date}
                      </div>
                      <h3 style={{ margin: "0 0 4px 0", color: "var(--color-text-main)", fontSize: "1.2rem" }}>
                        {ticket.subject}
                      </h3>
                      {ticket.associatedRequest && (
                        <span style={{ fontSize: "0.9rem", color: "var(--color-gold)" }}>Re: {ticket.associatedRequest}</span>
                      )}
                    </div>
                    <span style={{ 
                      background: `${getStatusColor(ticket.status)}20`, 
                      color: getStatusColor(ticket.status),
                      padding: "4px 12px",
                      borderRadius: "12px",
                      fontSize: "0.85rem",
                      fontWeight: "600"
                    }}>
                      {ticket.status}
                    </span>
                  </div>
                  
                  <div style={{ background: "var(--color-bg)", padding: "1rem", borderRadius: "8px", borderLeft: `3px solid ${getStatusColor(ticket.status)}` }}>
                    <p style={{ margin: 0, color: "var(--color-text-dim)", fontSize: "0.95rem" }}>
                      <strong>Latest Update:</strong> {ticket.lastUpdate}
                    </p>
                  </div>
                  
                  <div style={{ marginTop: "1rem", display: "flex", justifyContent: "flex-end" }}>
                    <button style={{ background: "transparent", color: "var(--color-text-main)", border: "1px solid var(--color-border)", padding: "6px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "0.9rem" }}>
                      View Full Thread
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "4rem 2rem", background: "var(--color-surface)", borderRadius: "12px", border: "1px dashed var(--color-border)" }}>
                <h3 style={{ color: "var(--color-text-main)", marginBottom: "0.5rem" }}>No Tickets Found</h3>
                <p style={{ color: "var(--color-text-dim)" }}>You have not submitted any complaints or support requests yet.</p>
              </div>
            )}
          </div>
        )}

      </main>
      {!isEmbedded && <Footer />}
    </div>
  );
};

export default ComplaintsPage;
