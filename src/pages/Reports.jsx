
import { useMemo, useState } from 'react';
import '../styles/Reports.css';

function Reports({ sessions, slots, onCancel }) {
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedLot, setSelectedLot] = useState('All');

  const parkingLots = [
    'All',
    ...new Set([
      ...slots.map(slot => slot.parkingLot || 'Lot A'),
      ...sessions.map(session => session.parkingLot || 'Lot A')
    ])
  ].filter(Boolean);

  const filteredSessions = useMemo(() => {
    return sessions.filter(session => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (session.id || '').toLowerCase().includes(searchText) ||
        (session.vehicle || '').toLowerCase().includes(searchText) ||
        (session.slot || '').toLowerCase().includes(searchText);

      const sessionDate = session.entryDate || '';
      const matchesStart = !startDate || sessionDate >= startDate;
      const matchesEnd = !endDate || sessionDate <= endDate;

      const matchesLot =
        selectedLot === 'All' ||
        (session.parkingLot || 'Lot A') === selectedLot;

      return matchesSearch && matchesStart && matchesEnd && matchesLot;
    });
  }, [sessions, search, startDate, endDate, selectedLot]);

  const totalSessions = sessions.length;
  const totalSlots = slots.length;
  const occupied = slots.filter(slot => slot.status === 'occupied').length;
  const available = slots.filter(slot => slot.status === 'available').length;
  const active = sessions.filter(session => session.status === 'Active').length;

  const occupancy = totalSlots > 0
    ? Math.round((occupied / totalSlots) * 100)
    : 0;

  const exportCSV = () => {
    const headers = [
      'Ticket Reference',
      'Vehicle Number',
      'Vehicle Type',
      'Parking Slot',
      'Parking Lot',
      'Entry Date',
      'Entry Time',
      'Status'
    ];

    const rows = filteredSessions.map(session => [
      session.id,
      session.vehicle,
      session.type,
      session.slot,
      session.parkingLot || 'Lot A',
      session.entryDate || 'Not recorded',
      session.entryTime,
      session.status
    ]);

    const csvContent = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? '').replace(/"/g, '""')}"`
        ).join(',')
      )
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'ParkFlow-Report.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="reports-page">
      <div className="reports-heading">
        <div>
          <span className="reports-eyebrow">PARKING ANALYTICS</span>
          <h1>Parking Reports</h1>
          <p>Review parking activity and monitor parking performance.</p>
        </div>

        <button
          type="button"
          className="reports-back-button"
          onClick={onCancel}
        >
          ← Back to Dashboard
        </button>
      </div>

      <section className="reports-stats">
        <div className="report-stat-card">
          <span>Total Sessions</span>
          <h2>{totalSessions}</h2>
          <small>All registered parking records</small>
        </div>

        <div className="report-stat-card">
          <span>Active Sessions</span>
          <h2>{active}</h2>
          <small>Vehicles currently parked</small>
        </div>

        <div className="report-stat-card">
          <span>Total Parking Slots</span>
          <h2>{totalSlots}</h2>
          <small>All registered spaces</small>
        </div>

        <div className="report-stat-card">
          <span>Available Slots</span>
          <h2>{available}</h2>
          <small>Spaces ready for use</small>
        </div>

        <div className="report-stat-card">
          <span>Occupied Slots</span>
          <h2>{occupied}</h2>
          <small>Spaces currently in use</small>
        </div>

        <div className="report-stat-card">
          <span>Occupancy Rate</span>
          <h2>{occupancy}%</h2>
          <small>Parking space utilization</small>
        </div>
      </section>

      <section className="reports-panel">
        <div className="reports-panel-heading">
          <div>
            <h2>Parking Activity Report</h2>
            <p>Filter, search and export parking records.</p>
          </div>

          <button
            type="button"
            className="reports-export-button"
            onClick={exportCSV}
          >
            ↓ Export CSV
          </button>
        </div>

        <div className="reports-filters">
          <div className="reports-search">
            <label htmlFor="report-search">Search records</label>
            <input
              id="report-search"
              type="search"
              placeholder="Search ticket, vehicle or slot..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="reports-date-filter">
            <label htmlFor="start-date">Start date</label>
            <input
              id="start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={e => setStartDate(e.target.value)}
            />
          </div>

          <div className="reports-date-filter">
            <label htmlFor="end-date">End date</label>
            <input
              id="end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={e => setEndDate(e.target.value)}
            />
          </div>

          <div className="reports-date-filter">
            <label htmlFor="parking-lot">Parking Lot</label>
            <select
              id="parking-lot"
              value={selectedLot}
              onChange={e => setSelectedLot(e.target.value)}
            >
              {parkingLots.map(lot => (
                <option key={lot} value={lot}>{lot}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Ticket Reference</th>
                <th>Vehicle Number</th>
                <th>Vehicle Type</th>
                <th>Parking Slot</th>
                <th>Parking Lot</th>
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
                    <td>{session.parkingLot || 'Lot A'}</td>
                    <td>{session.entryDate || 'Not recorded'}</td>
                    <td>{session.entryTime}</td>
                    <td>
                      <span className={
                        session.status === 'Active'
                          ? 'report-status-active'
                          : 'report-status-completed'
                      }>
                        {session.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="reports-empty">
                    No matching parking records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="reports-table-footer">
          Showing {filteredSessions.length} of {totalSessions} records
        </div>
      </section>
    </main>
  );
}

export default Reports;
