import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

const AccountSettingsPage = ({ isEmbedded, initialTab = "profile" }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Sync state if prop changes
  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const [profileData, setProfileData] = useState({
    firstName: "Kwame",
    lastName: "Boadi",
    email: "kwame.b@example.com",
    phone: "+233 55 123 4567",
    address: "East Legon, Accra"
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: false,
    marketing: false
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    alert("Profile information updated successfully!");
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    alert("Password changed successfully!");
  };

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={isEmbedded ? "" : "page"}>
      {!isEmbedded && <Navbar />}
      <main className={isEmbedded ? "" : "page-content"} style={{ maxWidth: '1000px', margin: '0 auto', width: '100%', padding: isEmbedded ? '0' : '2rem 1rem', minHeight: isEmbedded ? 'auto' : '70vh' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: "2rem" }}>
          <h1 style={{ fontSize: isEmbedded ? "1.8rem" : "2rem", color: "var(--color-text-main)", margin: 0 }}>
            {initialTab === 'profile' ? "My Account" : "Platform Settings"}
          </h1>
          {!isEmbedded && <Link to="/dashboard" style={{ color: "var(--color-gold)", textDecoration: "none" }}>← Back to Dashboard</Link>}
        </div>

        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", flexDirection: window.innerWidth > 768 ? "row" : "column" }}>
          {/* Sidebar Tabs */}
          <aside style={{ width: "250px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
             
             {/* If we are in 'Account' mode, only show profile info */}
             {initialTab === 'profile' && (
               <button 
                onClick={() => setActiveTab('profile')} 
                style={{ padding: "14px 16px", textAlign: "left", background: activeTab === 'profile' ? 'var(--color-surface)' : 'transparent', color: activeTab === 'profile' ? 'var(--color-gold)' : 'var(--color-text-main)', border: activeTab === 'profile' ? "1px solid var(--color-border)" : "1px solid transparent", borderRadius: "8px", cursor: "pointer", fontSize: "1rem", fontWeight: activeTab === 'profile' ? '600' : '400', transition: 'all 0.2s' }}
              >
                👤 Profile Information
               </button>
             )}

             {/* If we are in 'Settings' mode, show security and notifications */}
             {initialTab !== 'profile' && (
               <>
                 <button 
                  onClick={() => setActiveTab('security')} 
                  style={{ padding: "14px 16px", textAlign: "left", background: activeTab === 'security' ? 'var(--color-surface)' : 'transparent', color: activeTab === 'security' ? 'var(--color-gold)' : 'var(--color-text-main)', border: activeTab === 'security' ? "1px solid var(--color-border)" : "1px solid transparent", borderRadius: "8px", cursor: "pointer", fontSize: "1rem", fontWeight: activeTab === 'security' ? '600' : '400', transition: 'all 0.2s' }}
                >
                  🔒 Security & Password
                </button>
                 <button 
                  onClick={() => setActiveTab('notifications')} 
                  style={{ padding: "14px 16px", textAlign: "left", background: activeTab === 'notifications' ? 'var(--color-surface)' : 'transparent', color: activeTab === 'notifications' ? 'var(--color-gold)' : 'var(--color-text-main)', border: activeTab === 'notifications' ? "1px solid var(--color-border)" : "1px solid transparent", borderRadius: "8px", cursor: "pointer", fontSize: "1rem", fontWeight: activeTab === 'notifications' ? '600' : '400', transition: 'all 0.2s' }}
                >
                  🔔 Notification Preferences
                </button>
               </>
             )}
          </aside>

          {/* Main Content Areas */}
          <div style={{ flex: 1, background: "var(--color-surface)", padding: "2.5rem", borderRadius: "16px", border: "1px solid var(--color-border)" }}>
            
            {activeTab === 'profile' && (
              <div>
                <h2 style={{ fontSize: "1.5rem", color: "var(--color-text-main)", marginBottom: "1.5rem" }}>Profile Information</h2>
                
                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem", paddingBottom: "2rem", borderBottom: "1px solid var(--color-border)" }}>
                  <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "var(--color-gold)", color: "#000", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "2rem", fontWeight: "bold" }}>
                    {profileData.firstName[0]}{profileData.lastName[0]}
                  </div>
                  <div>
                    <h3 style={{ margin: "0 0 8px 0", color: "var(--color-text-main)", fontSize: "1.2rem" }}>Profile Picture</h3>
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <button className="btn-secondary" style={{ padding: "6px 16px", fontSize: "0.9rem" }}>Upload New</button>
                      <button style={{ background: "transparent", color: "#f44336", border: "none", cursor: "pointer", fontSize: "0.9rem" }}>Remove</button>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleProfileUpdate}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input type="text" className="form-input" value={profileData.firstName} onChange={(e) => setProfileData({...profileData, firstName: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input type="text" className="form-input" value={profileData.lastName} onChange={(e) => setProfileData({...profileData, lastName: e.target.value})} required />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: "1.5rem" }}>
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-input" value={profileData.email} onChange={(e) => setProfileData({...profileData, email: e.target.value})} required />
                  </div>
                  <div className="form-group" style={{ marginTop: "1.5rem" }}>
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-input" value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} required />
                  </div>
                  <div className="form-group" style={{ marginTop: "1.5rem" }}>
                    <label className="form-label">Home / Default Address</label>
                    <input type="text" className="form-input" value={profileData.address} onChange={(e) => setProfileData({...profileData, address: e.target.value})} required />
                  </div>
                  <button type="submit" className="btn-primary" style={{ marginTop: "2rem" }}>Save Changes</button>
                </form>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 style={{ fontSize: "1.5rem", color: "var(--color-text-main)", marginBottom: "1.5rem" }}>Security & Password</h2>
                <form onSubmit={handlePasswordUpdate}>
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input type="password" className="form-input" placeholder="Enter current password" required />
                  </div>
                  <div className="form-group" style={{ marginTop: "1.5rem" }}>
                    <label className="form-label">New Password</label>
                    <input type="password" className="form-input" placeholder="Create new password" required />
                  </div>
                  <div className="form-group" style={{ marginTop: "1.5rem" }}>
                    <label className="form-label">Confirm New Password</label>
                    <input type="password" className="form-input" placeholder="Confirm new password" required />
                  </div>
                  <button type="submit" className="btn-primary" style={{ marginTop: "2rem" }}>Update Password</button>
                </form>

                <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--color-border)" }}>
                  <h3 style={{ color: "#f44336", marginBottom: "1rem" }}>Danger Zone</h3>
                  <p style={{ color: "var(--color-text-dim)", marginBottom: "1rem" }}>Once you delete your account, there is no going back. Please be certain.</p>
                  <button style={{ background: "transparent", color: "#f44336", border: "1px solid #f44336", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Delete Account</button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 style={{ fontSize: "1.5rem", color: "var(--color-text-main)", marginBottom: "1.5rem" }}>Notification Preferences</h2>
                <p style={{ color: "var(--color-text-muted)", marginBottom: "2rem" }}>Choose how we communicate with you regarding your service requests and account updates.</p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1.5rem", borderBottom: "1px solid var(--color-border)" }}>
                    <div>
                      <h4 style={{ margin: "0 0 4px 0", color: "var(--color-text-main)", fontSize: "1.1rem" }}>Email Notifications</h4>
                      <p style={{ margin: 0, color: "var(--color-text-dim)", fontSize: "0.9rem" }}>Receive booking updates and receipts via email.</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={notifications.email} onChange={() => toggleNotification('email')} />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1.5rem", borderBottom: "1px solid var(--color-border)" }}>
                    <div>
                      <h4 style={{ margin: "0 0 4px 0", color: "var(--color-text-main)", fontSize: "1.1rem" }}>SMS / Text Messages</h4>
                      <p style={{ margin: 0, color: "var(--color-text-dim)", fontSize: "0.9rem" }}>Get critical updates (like artisan arrival) instantly on your phone.</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={notifications.sms} onChange={() => toggleNotification('sms')} />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1.5rem", borderBottom: "1px solid var(--color-border)" }}>
                    <div>
                      <h4 style={{ margin: "0 0 4px 0", color: "var(--color-text-main)", fontSize: "1.1rem" }}>Push Notifications</h4>
                      <p style={{ margin: 0, color: "var(--color-text-dim)", fontSize: "0.9rem" }}>Receive live match alerts and chat messages in your browser or app.</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={notifications.push} onChange={() => toggleNotification('push')} />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <h4 style={{ margin: "0 0 4px 0", color: "var(--color-text-main)", fontSize: "1.1rem" }}>Marketing & Promotions</h4>
                      <p style={{ margin: 0, color: "var(--color-text-dim)", fontSize: "0.9rem" }}>Get notified about weekly discounts and new service categories.</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={notifications.marketing} onChange={() => toggleNotification('marketing')} />
                      <span className="slider round"></span>
                    </label>
                  </div>

                </div>

                {/* CSS for toggle switch inside component strictly for simplicity */}
                <style dangerouslySetInnerHTML={{__html: `
                  .switch {
                    position: relative;
                    display: inline-block;
                    width: 50px;
                    height: 28px;
                  }
                  .switch input { 
                    opacity: 0;
                    width: 0;
                    height: 0;
                  }
                  .slider {
                    position: absolute;
                    cursor: pointer;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: #333;
                    -webkit-transition: .4s;
                    transition: .4s;
                  }
                  .slider:before {
                    position: absolute;
                    content: "";
                    height: 20px;
                    width: 20px;
                    left: 4px;
                    bottom: 4px;
                    background-color: white;
                    -webkit-transition: .4s;
                    transition: .4s;
                  }
                  input:checked + .slider {
                    background-color: var(--color-gold);
                  }
                  input:checked + .slider:before {
                    -webkit-transform: translateX(22px);
                    -ms-transform: translateX(22px);
                    transform: translateX(22px);
                  }
                  .slider.round {
                    border-radius: 34px;
                  }
                  .slider.round:before {
                    border-radius: 50%;
                  }
                `}} />

              </div>
            )}

          </div>
        </div>

      </main>
      {!isEmbedded && <Footer />}
    </div>
  );
};

export default AccountSettingsPage;
