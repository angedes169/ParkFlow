
import { useState } from 'react';
import '../styles/ActiveSessions.css';

function ActiveSessions({ sessions, onCancel }) {
  const [search, setSearch] = useState('');

  const activeSessions = sessions.filter(session =>
    session.status === 'Active'
  );

  const filteredSessions = activeSessions.filter(session =>
    session.vehicle.toLowerCase().includes(search.toLowerCase()) ||
    session.id.toLowerCase().includes(search.toLowerCase()) ||
    session.slot.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="active-sessions-page">

      <div className="sessions-heading">
        <div>
          <span className="sessions-eyebrow">PARKING OPERATIONS</span>
          <h1>Active Parking Sessions</h1>
          <p>Monitor all vehicles currently inside your parking lot.</p>
        </div>

        <button className="sessions-back-button" onClick={onCancel}>
          ← Back to Dashboard
        </button>
      </div>

      <section className="sessions-summary">
        <div className="sessions-summary-icon">◷</div>
        <div>
          <span>Currently Active</span>
          <h2>{activeSessions.length}</h2>
          <small>Vehicles inside the parking lot</small>
        </div>
      </section>

      <section className="sessions-table-panel">

        <div className="sessions-panel-heading">
          <div>
            <h2>Parking Records</h2>
            <p>View and search registered parking sessions.</p>
          </div>

          <span className="sessions-record-count">
            {filteredSessions.length} Records
          </span>
        </div>

        <div className="sessions-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search ticket, vehicle number or slot..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="sessions-table-wrapper">
          <table className="sessions-table">
            <thead>
              <tr>
                <th>Ticket Reference</th>
                <th>Vehicle Number</th>
                <th>Vehicle Type</th>
                <th>Parking Slot</th>
                <th>Entry Date</th>
                <th>Entry Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredSessions.length > 0 ? (
                filteredSessions.map(session => (
                  <tr key={session.id}>
                    <td><strong>{session.id}</strong></td>
                    <td>{session.vehicle}</td>
                    <td>{session.type}</td>
                    <td>{session.slot}</td>
                    <td>{session.entryDate || 'Not recorded'}</td>
                    <td>{session.entryTime}</td>
                    <td>
                      <span className="active-session-status">
                        ● Active
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="sessions-empty">
                    {search
                      ? 'No matching parking sessions found.'
                      : 'There are currently no active parking sessions.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </section>

    </main>
  );
}

export default ActiveSessions;
