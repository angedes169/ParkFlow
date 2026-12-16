
import '../styles/ParkingSlots.css';

function ParkingSlots({ slots, onCancel }) {
  const total = slots.length;
  const occupied = slots.filter(slot => slot.status === 'occupied').length;
  const available = slots.filter(slot => slot.status === 'available').length;

  return (
    <main className="parking-slots-page">
      <div className="parking-slots-heading">
        <div>
          <span className="parking-slots-eyebrow">PARKING MANAGEMENT</span>
          <h1>Parking Slots</h1>
          <p>Monitor and manage all parking spaces.</p>
        </div>

        <button className="parking-slots-back" onClick={onCancel}>
          ← Back to Dashboard
        </button>
      </div>

      <section className="parking-slots-stats">
        <div className="parking-slots-stat">
          <span>Total Slots</span>
          <h2>{total}</h2>
        </div>
        <div className="parking-slots-stat available-stat">
          <span>Available Slots</span>
          <h2>{available}</h2>
        </div>
        <div className="parking-slots-stat occupied-stat">
          <span>Occupied Slots</span>
          <h2>{occupied}</h2>
        </div>
      </section>

      <section className="parking-slots-panel">
        <div className="parking-slots-panel-heading">
          <div>
            <h2>All Parking Spaces</h2>
            <p>Current status of every parking space.</p>
          </div>

          <div className="parking-slots-legend">
            <span><i className="legend-available"></i> Available</span>
            <span><i className="legend-occupied"></i> Occupied</span>
          </div>
        </div>

        <div className="parking-slots-grid">
          {slots.map(slot => (
            <div
              className={`parking-slot-card ${
                slot.status === 'occupied' ? 'slot-occupied' : 'slot-available'
              }`}
              key={slot.id}
            >
              <div className="parking-slot-top">
                <strong>{slot.id}</strong>
                <span className="parking-slot-indicator"></span>
              </div>

              <h3>{slot.status === 'occupied' ? 'Occupied' : 'Available'}</h3>

              <p>
                {slot.status === 'occupied'
                  ? slot.vehicle || 'Vehicle parked'
                  : 'Ready for parking'}
              </p>

              <small>{slot.parkingLot || 'Lot A'}</small>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ParkingSlots;
