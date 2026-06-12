import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import logo from "../assets/logo_dark.png";

// Professional SVG Icons for Artisan Dashboard
const Icons = {
  Dashboard: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
  Jobs: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>,
  Earnings: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>,
  Profile: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  Settings: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1-2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>,
  Logout: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>,
  Notification: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>,
  Check: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>,
  Star: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
};

const ArtisanDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");
  const [acceptedJobs, setAcceptedJobs] = useState([]);
  const artisanName = localStorage.getItem("user_name") || "David Osei";
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const [jobRequests, setJobRequests] = useState([]);

  const sidebarLinks = [
    { name: "Overview", icon: <Icons.Dashboard /> },
    { name: "Job Pool", icon: <Icons.Jobs /> },
    { name: "Earnings", icon: <Icons.Earnings /> },
    { name: "Profile", icon: <Icons.Profile /> },
    { name: "Settings", icon: <Icons.Settings /> },
  ];

  const handleAcceptJob = (jobId) => {
    setAcceptedJobs([...acceptedJobs, jobId]);
    setTimeout(() => {
      setJobRequests(jobRequests.filter(j => j.id !== jobId));
      alert("Job added to 'My Projects' successfully!");
    }, 800);
  };

  return (
    <div className="dashboard-layout">
      {/* ARTISAN SIDEBAR */}
      <aside className="dashboard-sidebar" style={{ background: '#0a0a0a' }}>
        <Link to="/" className="sidebar-logo" style={{ textDecoration: 'none', marginBottom: '40px' }}>
           <img src={logo} alt="CraftLink Logo" style={{ width: '32px', height: '32px' }} />
           <span style={{ color: 'var(--color-gold)' }}>Provider Hub</span>
        </Link>

        <nav className="sidebar-menu">
          {sidebarLinks.map(link => (
            <div
              key={link.name}
              className={`sidebar-link ${activeTab === link.name ? 'active' : ''}`}
              onClick={() => setActiveTab(link.name)}
              style={{ color: activeTab === link.name ? 'var(--color-gold)' : '#888' }}
            >
              <span>{link.icon}</span> {link.name}
            </div>
          ))}
          
          {/* User Account Section at Bottom */}
          <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '20px', position: 'relative' }}>
            <div 
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '12px', 
                borderRadius: '16px', 
                cursor: 'pointer',
                background: profileMenuOpen ? 'rgba(255,255,255,0.05)' : 'transparent',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: 'var(--color-gold)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'black',
                fontWeight: '800',
                fontSize: '1rem'
              }}>
                {artisanName.charAt(0)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}>{artisanName}</div>
                <div style={{ color: '#4caf50', fontSize: '0.75rem' }}>Pro Member</div>
              </div>
              <div style={{ color: '#888', transform: profileMenuOpen ? 'rotate(180deg)' : 'none', transition: 'all 0.3s ease' }}>
                ▼
              </div>
            </div>

            {profileMenuOpen && (
              <div style={{ 
                position: 'absolute', 
                bottom: '80px', 
                left: '0', 
                width: '100%', 
                background: '#1a1a1a', 
                border: '1px solid #333', 
                borderRadius: '16px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                padding: '8px',
                zIndex: 1000
              }}>
                <div 
                  className="sidebar-link" 
                  onClick={() => { setActiveTab("Profile"); setProfileMenuOpen(false); }}
                  style={{ padding: '10px 14px', color: '#eee' }}
                >
                  <Icons.Profile /> My Profile
                </div>
                <div 
                  className="sidebar-link" 
                  onClick={() => { setActiveTab("Settings"); setProfileMenuOpen(false); }}
                  style={{ padding: '10px 14px', color: '#eee' }}
                >
                  <Icons.Settings /> Hub Settings
                </div>
                <div 
                  className="sidebar-link" 
                  onClick={() => navigate("/")}
                  style={{ padding: '10px 14px', color: '#ff4d4d' }}
                >
                  <Icons.Logout /> Log Out
                </div>
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main" style={{ background: '#050505', minHeight: '100vh', color: 'white' }}>
        
        {/* Top Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>Welcome, <span style={{ color: 'var(--color-gold)' }}>{artisanName}</span></h1>
            <p style={{ color: '#888', margin: 0 }}>You are currently <span style={{ color: '#4caf50', fontWeight: 'bold' }}>● Online</span> and visible to clients.</p>
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
             <div style={{ background: '#111', padding: '10px', borderRadius: '50%', cursor: 'pointer', border: '1px solid #222' }}><Icons.Notification /></div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#111', padding: '5px 15px', borderRadius: '30px', border: '1px solid #222' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#333', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {artisanName.substring(0, 2).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.9rem' }}>0.0 <Icons.Star /></span>
             </div>
          </div>
        </header>        {activeTab === "Overview" && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: '#111', padding: '2rem', borderRadius: '20px', border: '1px solid #222', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-5px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
                <p style={{ color: '#888', marginBottom: '8px' }}>Total Earnings</p>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--color-gold)' }}>GHS 0.00</h2>
                <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '10px' }}>No earnings yet</p>
              </div>
              <div style={{ background: '#111', padding: '2rem', borderRadius: '20px', border: '1px solid #222', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-5px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
                <p style={{ color: '#888', marginBottom: '8px' }}>Jobs Completed</p>
                <h2 style={{ fontSize: '2.5rem' }}>0</h2>
                <p style={{ color: 'var(--color-gold)', fontSize: '0.9rem', marginTop: '10px' }}>New Artisan Partner</p>
              </div>
              <div style={{ background: '#111', padding: '2rem', borderRadius: '20px', border: '1px solid #222', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-5px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
                <p style={{ color: '#888', marginBottom: '8px' }}>Active Projects</p>
                <h2 style={{ fontSize: '2.5rem', color: '#2196f3' }}>0</h2>
                <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '10px' }}>No active projects</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
              
              {/* Job Pool Preview */}
              <div style={{ background: '#111', padding: '2rem', borderRadius: '20px', border: '1px solid #222' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                  <h3 style={{ margin: 0 }}>Nearby Flex Requests</h3>
                  <span style={{ color: 'var(--color-gold)', cursor: 'pointer', fontSize: '0.9rem' }} onClick={() => setActiveTab("Job Pool")}>Enter Pool</span>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {jobRequests.map(job => (
                     <div key={job.id} style={{ background: '#0a0a0a', padding: '1.5rem', borderRadius: '15px', border: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'border-color 0.2s' }} onMouseOver={e=>e.currentTarget.style.borderColor='var(--color-gold)'} onMouseOut={e=>e.currentTarget.style.borderColor='#222'}>
                        <div>
                          <h4 style={{ margin: '0 0 5px 0' }}>{job.task}</h4>
                          <p style={{ margin: 0, fontSize: '0.9rem', color: '#888' }}>{job.client} • {job.location} ({job.distance})</p>
                          <span style={{ fontSize: '0.8rem', color: 'var(--color-gold)', marginTop: '5px', display: 'block' }}>{job.time}</span>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '10px' }}>{job.budget}</p>
                          <button 
                            className="btn-primary" 
                            style={{ 
                              padding: '8px 20px', 
                              fontSize: '0.85rem',
                              background: acceptedJobs.includes(job.id) ? '#4caf50' : 'var(--color-gold)',
                              borderColor: acceptedJobs.includes(job.id) ? '#4caf50' : 'var(--color-gold)'
                            }}
                            onClick={() => handleAcceptJob(job.id)}
                            disabled={acceptedJobs.includes(job.id)}
                          >
                            {acceptedJobs.includes(job.id) ? 'Accepted ✓' : 'Accept Job'}
                          </button>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              {/* Performance Chart / Ratings */}
              <div style={{ background: '#111', padding: '2rem', borderRadius: '20px', border: '1px solid #222' }}>
                <h3 style={{ marginBottom: '2rem' }}>Performance Summary</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ textAlign: 'center', padding: '1rem' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#333' }}>0.0</div>
                    <div style={{ display: 'flex', justifyContent: 'center', color: '#222', margin: '10px 0' }}>
                       <Icons.Star /> <Icons.Star /> <Icons.Star /> <Icons.Star /> <Icons.Star />
                    </div>
                    <p style={{ color: '#555' }}>No reviews yet</p>
                  </div>
                  
                  <div style={{ borderTop: '1px solid #222', paddingTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                       <span style={{ color: '#888', fontSize: '0.9rem' }}>Response Rate</span>
                       <span style={{ color: 'white', fontWeight: 'bold' }}>0%</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: '#222', borderRadius: '3px' }}>
                       <div style={{ width: '0%', height: '100%', background: '#4caf50', borderRadius: '3px' }}></div>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                       <span style={{ color: '#888', fontSize: '0.9rem' }}>Completion Rate</span>
                       <span style={{ color: 'white', fontWeight: 'bold' }}>0%</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: '#222', borderRadius: '3px' }}>
                       <div style={{ width: '0%', height: '100%', background: 'var(--color-gold)', borderRadius: '3px' }}></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* JOB POOL SECTION */}
        {activeTab === "Job Pool" && (
           <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.8rem', margin: 0 }}>Available Work Listings</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                   <button style={{ padding: '8px 16px', borderRadius: '8px', background: '#111', border: '1px solid #333', color: 'white', cursor: 'pointer' }}>Filter: Domestic</button>
                   <button style={{ padding: '8px 16px', borderRadius: '8px', background: '#111', border: '1px solid #333', color: 'white', cursor: 'pointer' }}>Sort: Nearest</button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                 {[].map(job => (
                   <div key={job.id} style={{ background: '#111', padding: '2rem', borderRadius: '24px', border: '1px solid #222', position: 'relative' }}>
                      <span style={{ position: 'absolute', top: '20px', right: '20px', padding: '4px 10px', borderRadius: '10px', background: job.type === 'Premium' ? 'rgba(212,175,55,0.1)' : 'rgba(33,150,243,0.1)', color: job.type === 'Premium' ? 'var(--color-gold)' : '#2196f3', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{job.type}</span>
                      <h3 style={{ marginTop: 0, fontSize: '1.3rem', marginBottom: '10px' }}>{job.task}</h3>
                      <p style={{ color: '#888', fontSize: '0.95rem', marginBottom: '20px' }}>📍 {job.location}</p>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #222', paddingTop: '1.5rem' }}>
                         <div>
                            <span style={{ color: '#555', fontSize: '0.8rem', display: 'block', marginBottom: '2px' }}>ESTIMATED PAY</span>
                            <strong style={{ fontSize: '1.2rem', color: 'white' }}>{job.budget}</strong>
                         </div>
                         <button className="btn-primary" style={{ padding: '10px 20px' }}>Send Quote</button>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        )}

        {/* EARNINGS SECTION */}
        {activeTab === "Earnings" && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', margin: 0 }}>Earnings Financial Hub</h2>
            
            {/* Balance Overview Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: '#111', padding: '2rem', borderRadius: '24px', border: '1px solid #222' }}>
                <p style={{ color: '#888', margin: '0 0 10px 0' }}>Total Balance</p>
                <h2 style={{ fontSize: '2.5rem', margin: '0 0 20px 0' }}>GHS 0.00</h2>
                <button className="btn-primary" style={{ width: '100%', padding: '12px' }} disabled>Request Payout</button>
              </div>
              <div style={{ background: '#111', padding: '2rem', borderRadius: '24px', border: '1px solid #222' }}>
                <p style={{ color: '#888', margin: '0 0 10px 0' }}>Pending Clearance</p>
                <h2 style={{ fontSize: '2.5rem', margin: '0 0 20px 0', color: 'var(--color-gold)' }}>GHS 0.00</h2>
                <p style={{ color: '#555', fontSize: '0.85rem' }}>No pending clearance</p>
              </div>
              <div style={{ background: '#111', padding: '2rem', borderRadius: '24px', border: '1px solid #222' }}>
                <p style={{ color: '#888', margin: '0 0 10px 0' }}>Total Paid Out</p>
                <h2 style={{ fontSize: '2.5rem', margin: '0 0 20px 0', color: '#4caf50' }}>GHS 0.00</h2>
                <p style={{ color: '#555', fontSize: '0.85rem' }}>No previous payouts</p>
              </div>
            </div>

            {/* Transaction History */}
            <div style={{ background: '#111', padding: '2rem', borderRadius: '24px', border: '1px solid #222' }}>
              <h3 style={{ margin: '0 0 1.5rem 0' }}>Recent Transactions</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #222', color: '#888', fontSize: '0.85rem' }}>
                      <th style={{ padding: '12px 15px' }}>DESCRIPTION</th>
                      <th style={{ padding: '12px 15px' }}>DATE</th>
                      <th style={{ padding: '12px 15px' }}>STATUS</th>
                      <th style={{ padding: '12px 15px', textAlign: 'right' }}>AMOUNT</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: '#555' }}>
                        No transaction history available.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PORTFOLIO / PROFILE SECTION */}
        {activeTab === "Profile" && (
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
              {/* Profile Card */}
              <div>
                <div style={{ background: '#111', padding: '2rem', borderRadius: '24px', border: '1px solid #222', textAlign: 'center' }}>
                   <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#333', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                     {artisanName.substring(0, 2).toUpperCase()}
                   </div>
                   <h2 style={{ margin: '0 0 5px 0' }}>{artisanName}</h2>
                   <p style={{ color: '#888', margin: '0 0 20px 0' }}>Artisan Partner</p>
                   
                   <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '2rem' }}>
                      <div style={{ background: 'rgba(255,255,255,0.05)', color: '#666', padding: '5px 12px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 'bold' }}>NEW MEMBER</div>
                   </div>

                   <button className="btn-secondary" style={{ width: '100%', marginBottom: '10px' }}>Edit Detailed Bio</button>
                   <button className="btn-primary" style={{ width: '100%', background: 'transparent', border: '1px solid #333', color: 'white' }}>Share Profile Link</button>
                </div>
              </div>

              {/* Portfolio Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>Work Portfolio</h3>
                    <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>+ Add Project</button>
                 </div>
                 
                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: '#444', border: '1px dashed #222', borderRadius: '16px' }}>
                      No projects added yet.
                    </div>
                 </div>
              </div>
           </div>
        )}

        {/* Placeholder for other tabs */}
        {activeTab !== "Overview" && activeTab !== "Job Pool" && activeTab !== "Profile" && activeTab !== "Earnings" && (
           <div style={{ padding: '4rem', textAlign: 'center', background: '#111', borderRadius: '20px', border: '1px dashed #333' }}>
              <h2 style={{ color: '#888' }}>{activeTab} Module Coming Soon</h2>
              <p style={{ color: '#555' }}>We are finalizing the {activeTab.toLowerCase()} interface for artisan partners.</p>
              <button className="btn-secondary" style={{ marginTop: '20px' }} onClick={() => setActiveTab("Overview")}>Back to Dashboard</button>
           </div>
        )}

      </main>
    </div>
  );
};

export default ArtisanDashboard;
