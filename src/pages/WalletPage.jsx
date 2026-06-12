import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

// Mock Data for Transactions
const MOCK_TRANSACTIONS = [];

const WalletPage = ({ isEmbedded }) => {
  const [balance, setBalance] = useState(0);
  const [showFundModal, setShowFundModal] = useState(false);
  const [fundAmount, setFundAmount] = useState("");

  const handleFundWallet = (e) => {
    e.preventDefault();
    if (!fundAmount) return;
    const newBalance = balance + parseFloat(fundAmount);
    setBalance(newBalance);
    localStorage.setItem("wallet_balance", newBalance.toFixed(2));
    alert(`Wallet funded with GHS ${fundAmount} successfully!`);
    setShowFundModal(false);
    setFundAmount("");
    if (isEmbedded) window.location.reload(); // Refresh to sync other dashboard parts
  };

  return (
    <div className={isEmbedded ? "" : "page"}>
      {!isEmbedded && <Navbar />}
      <main className={isEmbedded ? "" : "page-content"} style={{ maxWidth: '900px', margin: '0 auto', width: '100%', padding: isEmbedded ? '0' : '2rem 1rem', minHeight: isEmbedded ? 'auto' : '70vh' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: "2rem" }}>
          <h1 style={{ fontSize: isEmbedded ? "1.8rem" : "2rem", color: "var(--color-text-main)", margin: 0 }}>My Wallet</h1>
          {!isEmbedded && <Link to="/dashboard" style={{ color: "var(--color-gold)", textDecoration: "none" }}>← Back to Dashboard</Link>}
        </div>

        {/* Balance Card */}
        <div style={{ 
          background: "linear-gradient(135deg, var(--color-surface) 0%, #1a1a1a 100%)", 
          border: "1px solid var(--color-gold)", 
          borderRadius: "16px", 
          padding: "2rem", 
          marginBottom: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem"
        }}>
          <div>
            <p style={{ color: "var(--color-text-dim)", marginBottom: "0.5rem", fontSize: "1.1rem" }}>Total Balance</p>
            <h2 style={{ color: "var(--color-gold)", fontSize: "3rem", margin: "0" }}>GHS {balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
            <p style={{ color: "var(--color-text-muted)", marginTop: "0.5rem", fontSize: "0.9rem" }}>Available for instant booking & escrow.</p>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button 
              className="btn-primary" 
              onClick={() => setShowFundModal(true)}
              style={{ padding: "12px 24px", fontSize: "1.1rem" }}
            >
              + Fund Wallet
            </button>
          </div>
        </div>

        {/* Transaction History */}
        <div>
          <h3 style={{ color: "var(--color-text-main)", marginBottom: "1rem", fontSize: "1.3rem" }}>Transaction History</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {MOCK_TRANSACTIONS.map((txn) => (
              <div key={txn.id} style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "12px",
                padding: "1rem 1.5rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "1rem"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ 
                    width: "48px", 
                    height: "48px", 
                    borderRadius: "50%", 
                    background: txn.type === "deposit" ? "rgba(76, 175, 80, 0.1)" : "rgba(244, 67, 54, 0.1)",
                    color: txn.type === "deposit" ? "#4caf50" : "#f44336",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "1.5rem"
                  }}>
                    {txn.type === "deposit" ? "↓" : "↑"}
                  </div>
                  <div>
                    <h4 style={{ color: "var(--color-text-main)", margin: "0 0 4px 0", fontSize: "1.1rem" }}>{txn.description}</h4>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>{txn.date} • {txn.id}</span>
                  </div>
                </div>
                
                <div style={{ textAlign: "right" }}>
                  <div style={{ 
                    color: txn.type === "deposit" ? "#4caf50" : "var(--color-text-main)", 
                    fontWeight: "bold", 
                    fontSize: "1.2rem",
                    marginBottom: "4px"
                  }}>
                    {txn.amount}
                  </div>
                  <span style={{ 
                    fontSize: "0.85rem", 
                    color: txn.status === "Success" || txn.status === "Completed" ? "#4caf50" : (txn.status === "Escrow" ? "var(--color-gold)" : "#888"),
                    background: txn.status === "Success" || txn.status === "Completed" ? "rgba(76, 175, 80, 0.1)" : (txn.status === "Escrow" ? "rgba(212, 175, 55, 0.1)" : "rgba(136, 136, 136, 0.1)"),
                    padding: "2px 8px",
                    borderRadius: "12px"
                  }}>
                    {txn.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* Fund Modal Overlay */}
      {showFundModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, 
          background: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
        }}>
          <div style={{
            background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "2rem", width: "100%", maxWidth: "400px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ color: "var(--color-text-main)", margin: 0 }}>Fund Wallet</h3>
              <button onClick={() => setShowFundModal(false)} style={{ background: "transparent", border: "none", color: "var(--color-text-muted)", cursor: "pointer", fontSize: "1.5rem" }}>×</button>
            </div>
            
            <form onSubmit={handleFundWallet}>
              <div className="form-group">
                <label className="form-label" style={{ color: "var(--color-text-dim)" }}>Amount (GHS)</label>
                <input 
                  type="number" 
                  min="10"
                  className="form-input" 
                  placeholder="e.g. 100" 
                  value={fundAmount}
                  onChange={(e) => setFundAmount(e.target.value)}
                  style={{ background: "var(--color-surface)", fontSize: "1.2rem" }}
                  required
                />
              </div>
              
              <div style={{ margin: "1.5rem 0", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
                <p>Select Payment Method:</p>
                <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <input type="radio" name="payment_method" defaultChecked /> Mobile Money
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <input type="radio" name="payment_method" /> Card
                  </label>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: "100%", padding: "12px" }}>Proceed to Pay</button>
            </form>
          </div>
        </div>
      )}

      {!isEmbedded && <Footer />}
    </div>
  );
};

export default WalletPage;
