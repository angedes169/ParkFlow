
import { useState } from 'react';
import '../styles/VehicleEntry.css';

function VehicleEntry({ slots, sessions, onRegister, onCancel }) {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('Car');
  const [phone, setPhone] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [photo, setPhoto] = useState('');
  const [error, setError] = useState('');
  const [ticket, setTicket] = useState(null);

  const availableSlots = slots.filter(
    (slot) => slot.status === 'available'
  );

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must not exceed 5MB.');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result);
      setError('');
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanNumber = vehicleNumber.trim().toUpperCase();

    if (!cleanNumber || !selectedSlot) {
      setError('Please enter the vehicle number and select a parking slot.');
      return;
    }

    const duplicate = sessions.some(
      (session) =>
        session.vehicle.toUpperCase() === cleanNumber &&
        session.status === 'Active'
    );

    if (duplicate) {
      setError('This vehicle is already registered in the parking lot.');
      return;
    }

    const slot = slots.find((item) => item.id === selectedSlot);

    if (!slot || slot.status !== 'available') {
      setError('This parking slot is no longer available. Select another slot.');
      return;
    }

    const newTicket = {
      id: `TKT-${Date.now().toString().slice(-6)}`,
      vehicle: cleanNumber,
      type: vehicleType,
      phone: phone.trim(),
      slot: selectedSlot,
      entryTime: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      }),
      entryDate: new Date().toLocaleDateString(),
      status: 'Active',
      photo
    };

    onRegister(newTicket);
    setTicket(newTicket);
  };

  if (ticket) {
    return (
      <main className="vehicle-entry-page">
        <div className="ticket-success">
          <div className="success-check">✓</div>
          <span className="entry-eyebrow">REGISTRATION COMPLETE</span>
          <h1>Vehicle Registered!</h1>
          <p>The vehicle has successfully entered the parking lot.</p>

          <div className="generated-ticket">
            <div className="ticket-brand">
              <div className="ticket-logo">P</div>
              <strong>ParkFlow</strong>
            </div>

            <div className="ticket-reference">
              <span>TICKET REFERENCE</span>
              <strong>{ticket.id}</strong>
            </div>

            {ticket.photo && (
              <img
                src={ticket.photo}
                alt="Registered vehicle"
                className="ticket-photo"
              />
            )}

            <div className="ticket-details">
              <div><span>Vehicle Number</span><strong>{ticket.vehicle}</strong></div>
              <div><span>Vehicle Type</span><strong>{ticket.type}</strong></div>
              <div><span>Parking Slot</span><strong>{ticket.slot}</strong></div>
              <div><span>Entry Time</span><strong>{ticket.entryTime}</strong></div>
              <div><span>Entry Date</span><strong>{ticket.entryDate}</strong></div>
              <div><span>Status</span><strong className="ticket-active">Active</strong></div>
            </div>

            <div className="ticket-bottom">
              Keep this ticket reference for vehicle exit.
            </div>
          </div>

          <div className="ticket-actions">
            <button
              className="entry-secondary-button"
              onClick={onCancel}
            >
              Back to Dashboard
            </button>

            <button
              className="entry-primary-button"
              onClick={() => {
                setTicket(null);
                setVehicleNumber('');
                setVehicleType('Car');
                setPhone('');
                setSelectedSlot('');
                setPhoto('');
              }}
            >
              Register Another Vehicle
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="vehicle-entry-page">
      <div className="entry-page-heading">
        <div>
          <span className="entry-eyebrow">PARKING OPERATIONS</span>
          <h1>Vehicle Entry</h1>
          <p>Register a new vehicle and assign an available parking space.</p>
        </div>

        <button className="entry-back-button" onClick={onCancel}>
          ← Back to Dashboard
        </button>
      </div>

      <form className="vehicle-entry-form" onSubmit={handleSubmit}>
        <section className="entry-form-section">
          <div className="entry-section-heading">
            <div className="entry-section-icon">01</div>
            <div>
              <h2>Vehicle Information</h2>
              <p>Enter the details of the arriving vehicle.</p>
            </div>
          </div>

          <div className="entry-fields-grid">
            <div className="entry-field">
              <label htmlFor="vehicleNumber">
                Vehicle Registration Number *
              </label>
              <input
                id="vehicleNumber"
                type="text"
                placeholder="e.g. RAB 123 A"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                required
              />
            </div>

            <div className="entry-field">
              <label htmlFor="vehicleType">Vehicle Type *</label>
              <select
                id="vehicleType"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="Car">Car</option>
                <option value="Motorcycle">Motorcycle</option>
                <option value="Van">Van</option>
                <option value="Truck">Truck</option>
              </select>
            </div>

            <div className="entry-field full-width">
              <label htmlFor="phone">Driver Phone Number (Optional)</label>
              <input
                id="phone"
                type="tel"
                placeholder="+250 7XX XXX XXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="entry-form-section">
          <div className="entry-section-heading">
            <div className="entry-section-icon">02</div>
            <div>
              <h2>Parking Space</h2>
              <p>Select an available parking slot for this vehicle.</p>
            </div>
          </div>

          <div className="entry-field">
            <label htmlFor="parkingSlot">Available Parking Slot *</label>
            <select
              id="parkingSlot"
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              required
            >
              <option value="">Choose an available slot</option>
              {availableSlots.map((slot) => (
                <option key={slot.id} value={slot.id}>
                  {slot.id} — Available
                </option>
              ))}
            </select>

            <span className="available-slot-note">
              {availableSlots.length} parking spaces currently available
            </span>
          </div>
        </section>

        <section className="entry-form-section">
          <div className="entry-section-heading">
            <div className="entry-section-icon">03</div>
            <div>
              <h2>Vehicle Photo</h2>
              <p>Upload a photo or capture the vehicle using your camera.</p>
            </div>
          </div>

          <div className="photo-upload-area">
            {photo ? (
              <div className="photo-preview">
                <img src={photo} alt="Vehicle preview" />
                <button
                  type="button"
                  className="remove-photo"
                  onClick={() => setPhoto('')}
                >
                  Remove Photo
                </button>
              </div>
            ) : (
              <>
                <div className="upload-icon">▧</div>
                <strong>Upload vehicle photo</strong>
                <p>Choose a photo from your device or take a picture.</p>

                <div className="photo-buttons">
                  <label className="photo-button">
                    Choose Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhoto}
                    />
                  </label>

                  <label className="photo-button camera-button">
                    Take Photo
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handlePhoto}
                    />
                  </label>
                </div>

                <small>Maximum image size: 5MB</small>
              </>
            )}
          </div>
        </section>

        {error && (
          <div className="entry-error" role="alert">
            {error}
          </div>
        )}

        <div className="entry-form-actions">
          <button
            type="button"
            className="entry-secondary-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="entry-primary-button">
            Register Vehicle →
          </button>
        </div>
      </form>
    </main>
  );
}

export default VehicleEntry;
