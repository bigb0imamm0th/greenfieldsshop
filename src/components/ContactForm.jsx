"use client";

import { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  function handleChange(event) {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ state: 'loading', message: 'Sending...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Failed to send, check EmailJS keys');
      }

      setForm(initialState);
      setStatus({ state: 'success', message: 'Message sent via EmailJS' });
    } catch (error) {
      setStatus({ state: 'error', message: error.message });
    }
  }

  return (
    <div className="panel">
      <h3>Need a custom bundle?</h3>
      <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
        Drop a note and we will route this through EmailJS using your template.
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" value={form.message} onChange={handleChange} required />

        <button className="btn btn-primary" type="submit" disabled={status.state === 'loading'}>
          {status.state === 'loading' ? 'Sending...' : 'Send message'}
        </button>
      </form>
      {status.state !== 'idle' && (
        <p
          className="status-chip"
          style={{
            marginTop: '1rem',
            color: status.state === 'error' ? '#be123c' : 'var(--accent-dark)',
          }}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}

