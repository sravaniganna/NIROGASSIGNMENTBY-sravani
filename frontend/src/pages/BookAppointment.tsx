import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const BookAppointment: React.FC = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('https://nirog-backend.onrender.com/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doctorId: id, ...form })
    });
    const data = await res.json();
    setMessage(data.message);
    setForm({ name: '', email: '', datetime: '' });
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="border p-2 w-full rounded"
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="border p-2 w-full rounded"
        />
        <input
          type="datetime-local"
          name="datetime"
          value={form.datetime}
          onChange={handleChange}
          required
          className="border p-2 w-full rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Confirm Booking
        </button>
      </form>
      {message && <p className="mt-4 text-blue-600 font-semibold">{message}</p>}
    </div>
  );
};

export default BookAppointment;