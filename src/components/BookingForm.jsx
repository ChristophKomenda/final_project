import { useState } from 'react';

const availableTimes = [
  '17:00', '18:00', '19:00',
  '20:00', '21:00', '22:00'
];

function localDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingForm() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('1');
  const [occasion, setOccasion] = useState('none');
  const [confirmation, setConfirmation] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    if (!date || date < localDate()) return;
    if (!availableTimes.includes(time)) return;

    const count = Number(guests);

    if (!Number.isInteger(count) || count < 1 || count > 10) {
      return;
    }

    setConfirmation({ date, time, guests: count, occasion });
  }

  return (
    <section className="booking-form">
      <h2>Reserve a table</h2>

      <p>
        This is a demonstration form.
        No actual reservation will be made.
      </p>

      <form onSubmit={handleSubmit}
            onChange={() => setConfirmation(null)}>
        <fieldset>
          <div>
            <label htmlFor="book-date">Choose Date:</label>
            <input
              id="book-date"
              type="date"
              min={localDate()}
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="book-time">Choose Time:</label>
            <select
              id="book-time"
              value={time}
              onChange={e => setTime(e.target.value)}
              required
            >
              <option value="">Select a Time</option>
              {availableTimes.map(slot => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="book-guests">
              Number of Guests:
            </label>
            <input
              id="book-guests"
              type="number"
              min="1"
              max="10"
              step="1"
              value={guests}
              onChange={e => setGuests(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="book-occasion">Occasion:</label>
            <select
              id="book-occasion"
              value={occasion}
              onChange={e => setOccasion(e.target.value)}
            >
              <option value="none">No special occasion</option>
              <option value="birthday">Birthday</option>
              <option value="anniversary">Anniversary</option>
            </select>
          </div>

          <div className="reservation-button">
            <button type="submit">
              Make Your Reservation
            </button>
          </div>
        </fieldset>
      </form>

      {confirmation && (
        <div role="status" aria-live="polite">
          <h3>Reservation preview</h3>
          <p>
            {confirmation.date} at {confirmation.time}
            {' — '}{confirmation.guests} guest(s).
          </p>
          <p>
            Demo completed. No booking has been submitted.
          </p>
        </div>
      )}
    </section>
  );
}
