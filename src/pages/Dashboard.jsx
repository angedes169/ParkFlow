
import { useState } from 'react';
import '../styles/Dashboard.css';

function Dashboard({ slots, sessions, onNavigate, onLogout, role = 'Attendant' }) {
  const [filter, setFilter] = useState('all');
  const [activeMenu, setActiveMenu] = useState('Dashboard');

  const occupied = slots.filter(slot => slot.status === 'occupied').length;
  const available = slots.filter(slot => slot.status === 'available').length;
  const total = slots.length;
  const activeSessions = sessions.filter(session => session.status === 'Active').length;
  const occupancyRate = total > 0 ? Math.round((occupied / total) * 100) : 0;

  const filteredSlots = slots.filter(slot =>
    filter === 'all' || slot.status === filter
  );

  const permissions = {
    Owner: ['Dashboard', 'Parking Slots', 'Vehicle Entry', 'Active Sessions', 'Reports'],
    Manager: ['Dashboard', 'Parking Slots', 'Vehicle Entry', 'Active Sessions', 'Reports'],
    Attendant: ['Dashboard', 'Parking Slots', 'Vehicle Entry', 'Active Sessions'],
    Cashier: ['Dashboard', 'Active Sessions', 'Reports']
  };

  const allowedPages = permissions[role] || permissions.Attendant;

  const allMenuItems = [
    { icon: '▦', name: 'Dashboard' },
    { icon: '▤', name: 'Parking Slots' },
    { icon: '＋', name: 'Vehicle Entry' },
    { icon: '◷', name: 'Active Sessions' },
    { icon: '▥', name: 'Reports' }
  ];

  const menuItems = allMenuItems.filter(item =>
    allowedPages.includes(item.name)
  );

  const handleNavigation = (name) => {
    setActiveMenu(name);
    if (name !== 'Dashboard') {
      onNavigate(name);
    }
  };

  return (
    <div className="parkflow-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">P</div>
          <div>
            <h2>ParkFlow</h2>
            <span>SMART PARKING</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.name}
              type="button"
              className={`nav-item ${activeMenu === item.name ? 'selected' : ''}`}
              onClick={() => handleNavigation(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
              {item.name === 'Vehicle Entry' && <span className="nav-add">+</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">?</div>
            <strong>Need help?</strong>
            <p>Contact your system administrator.</p>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">{role.charAt(0)}</div>
            <div className="profile-info">
              <strong>{role}</strong>
              <span>ParkFlow Account</span>
            </div>
            <button
              type="button"
              className="profile-menu"
              onClick={onLogout}
              title="Logout"
              aria-label="Logout"
            >
              ↪
            </button>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Pages</span>
            <span>/</span>
            <strong>{activeMenu}</strong>
          </div>

          <div className="topbar-actions">
            <button
              className="notification-button"
              aria-label="Notifications"
              type="button"
            >
              ♧
              <span></span>
            </button>

            <div className="topbar-user">
              <div className="profile-avatar">{role.charAt(0)}</div>
              <div>
                <strong>{role}</strong>
                <span>ParkFlow Account</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content-area">
          <section className="dashboard-welcome">
            <div>
              <span className="welcome-tag">PARKING MANAGEMENT</span>
              <h1>Good morning, {role}! <span>✦</span></h1>
              <p>Here's what's happening with your parking lot today.</p>
            </div>

            <div className="welcome-date">
              <span>●</span> System Online
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon total-icon">▦</div>
              <div className="stat-info">
                <span>Total Parking Slots</span>
                <h2>{total}</h2>
                <small>All parking spaces</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon available-icon">✓</div>
              <div className="stat-info">
                <span>Available Slots</span>
                <h2>{available}</h2>
                <small>Ready for vehicles</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon occupied-icon">▣</div>
              <div className="stat-info">
                <span>Occupied Slots</span>
                <h2>{occupied}</h2>
                <small>Currently in use</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon sessions-icon">◷</div>
              <div className="stat-info">
                <span>Active Sessions</span>
                <h2>{activeSessions}</h2>
                <small>Vehicles in parking</small>
              </div>
            </div>
          </section>

          <section className="parking-panel">
            <div className="panel-heading">
              <div>
                <h2>Parking Overview</h2>
                <p>Monitor your parking spaces in real time.</p>
              </div>
              <div className="occupancy-info">
                <strong>{occupancyRate}%</strong>
                <span>Occupancy</span>
              </div>
            </div>

            <div className="occupancy-progress">
              <div
                className="occupancy-progress-fill"
                style={{ width: `${occupancyRate}%` }}
              ></div>
            </div>

            <div className="parking-toolbar">
              <div className="parking-legend">
                <span><i className="legend-available"></i>Available</span>
                <span><i className="legend-occupied"></i>Occupied</span>
              </div>

              <div className="parking-filters">
                <button
                  type="button"
                  className={filter === 'all' ? 'active-filter' : ''}
                  onClick={() => setFilter('all')}
                >
                  All
                </button>
                <button
                  type="button"
                  className={filter === 'available' ? 'active-filter' : ''}
                  onClick={() => setFilter('available')}
                >
                  Available
                </button>
                <button
                  type="button"
                  className={filter === 'occupied' ? 'active-filter' : ''}
                  onClick={() => setFilter('occupied')}
                >
                  Occupied
                </button>
              </div>
            </div>

            <div className="parking-slots-grid">
              {filteredSlots.map(slot => (
                <div
                  key={slot.id}
                  className={`parking-slot ${slot.status}`}
                >
                  <div className="slot-top">
                    <span className="slot-indicator"></span>
                    <strong>{slot.id}</strong>
                  </div>
                  <div className="slot-status">
                    {slot.status === 'occupied' ? 'Occupied' : 'Available'}
                  </div>
                  {slot.vehicle && (
                    <div className="slot-vehicle">{slot.vehicle}</div>
                  )}
                </div>
              ))}

              {filteredSlots.length === 0 && (
                <p className="empty-slots">No parking slots found.</p>
              )}
            </div>

            <div className="parking-panel-footer">
              <span>{available} spaces available</span>
              <span>{occupied} spaces occupied</span>
            </div>
          </section>

          <section className="activity-panel">
            <div className="activity-heading">
              <div>
                <h2>Recent Parking Activity</h2>
                <p>Latest vehicle registrations in your parking lot.</p>
              </div>
              <span className="activity-count">{sessions.length} Records</span>
            </div>

            <div className="activity-table-wrapper">
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>Ticket Reference</th>
                    <th>Vehicle Number</th>
                    <th>Vehicle Type</th>
                    <th>Parking Slot</th>
                    <th>Entry Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.length > 0 ? (
                    sessions.slice(0, 8).map(session => (
                      <tr key={session.id}>
                        <td><strong>{session.id}</strong></td>
                        <td>{session.vehicle}</td>
                        <td>{session.type}</td>
                        <td>{session.slot}</td>
                        <td>{session.entryTime}</td>
                        <td>
                          <span className={`session-status ${
                            session.status === 'Active'
                              ? 'status-active'
                              : 'status-completed'
                          }`}>
                            {session.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-activity">
                        No parking activity available yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 ParkFlow. Smart spaces. Better management.</span>
            <span>Version 1.0.0</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
