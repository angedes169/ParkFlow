
import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import VehicleEntry from './pages/VehicleEntry';
import ActiveSessions from './pages/ActiveSessions';
import Reports from './pages/Reports';
import ParkingSlots from './pages/ParkingSlots';
import { initialParkingSlots, initialSessions } from './data/parkingData';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Attendant');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const [slots, setSlots] = useState(initialParkingSlots);
  const [sessions, setSessions] = useState(initialSessions);
  const [activePage, setActivePage] = useState('Dashboard');

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email/phone and password.');
      return;
    }

    if (password.length < 4) {
      setError('Password must contain at least 4 characters.');
      return;
    }

    setError('');
    setLoggedIn(true);
    setActivePage('Dashboard');
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setEmail('');
    setPassword('');
    setRole('Attendant');
    setShowPassword(false);
    setError('');
    setActivePage('Dashboard');
  };

  const handleRegister = (newTicket) => {
    const selectedSlot = slots.find(slot => slot.id === newTicket.slot);

    const completeTicket = {
      ...newTicket,
      parkingLot: newTicket.parkingLot || selectedSlot?.parkingLot || 'Lot A',
      entryDate: newTicket.entryDate || new Date().toISOString().slice(0, 10),
      status: 'Active'
    };

    setSessions(previous => [completeTicket, ...previous]);

    setSlots(previous =>
      previous.map(slot =>
        slot.id === completeTicket.slot
          ? {
              ...slot,
              status: 'occupied',
              vehicle: completeTicket.vehicle
            }
          : slot
      )
    );

    setActivePage('Dashboard');
  };

  if (loggedIn) {
    if (activePage === 'Vehicle Entry') {
      return (
        <VehicleEntry
          slots={slots}
          sessions={sessions}
          onRegister={handleRegister}
          onCancel={() => setActivePage('Dashboard')}
        />
      );
    }

    if (activePage === 'Active Sessions') {
      return (
        <ActiveSessions
          sessions={sessions}
          onCancel={() => setActivePage('Dashboard')}
        />
      );
    }

    if (activePage === 'Reports') {
      return (
        <Reports
          sessions={sessions}
          slots={slots}
          onCancel={() => setActivePage('Dashboard')}
        />
      );
    }

    if (activePage === 'Parking Slots') {
      return (
        <ParkingSlots
          slots={slots}
          onCancel={() => setActivePage('Dashboard')}
        />
      );
    }

    return (
      <Dashboard
        slots={slots}
        sessions={sessions}
        role={role}
        onNavigate={setActivePage}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="visual-content">
          <div className="brand">
            <div className="brand-icon">P</div>
            <span>ParkFlow</span>
          </div>

          <div className="visual-message">
            <span className="eyebrow">SMART PARKING MANAGEMENT</span>
            <h1>Parking made<br />simple and smart.</h1>
            <p>
              Manage parking spaces, monitor vehicles and keep
              your parking operations running smoothly.
            </p>
          </div>

          <div className="visual-footer">
            <span>Smart spaces. Better management.</span>
            <span>© 2026 ParkFlow</span>
          </div>
        </div>
      </section>

      <section className="login-section">
        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-icon">P</div>
            <span>ParkFlow</span>
          </div>

          <div className="login-heading">
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Sign in to ParkFlow</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email or Phone Number</label>
              <input
                id="email"
                type="text"
                placeholder="Enter your email or phone"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="role">Select your role</label>
              <select
                id="role"
                value={role}
                onChange={e => setRole(e.target.value)}
              >
                <option value="Owner">Owner</option>
                <option value="Manager">Manager</option>
                <option value="Attendant">Attendant</option>
                <option value="Cashier">Cashier</option>
              </select>
            </div>

            {error && (
              <div className="error-message">{error}</div>
            )}

            <button type="submit" className="login-button">
              Sign In <span>→</span>
            </button>
          </form>

          <div className="login-note">
            <span className="security-icon">◆</span>
            Secure parking management platform
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
