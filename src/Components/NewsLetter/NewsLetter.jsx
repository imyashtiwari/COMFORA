import React, { useState } from 'react';
import './NewsLetter.css';

const NewsLetter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <span className="newsletter-tag">THE COMFORA JOURNAL</span>
        <h1>Private Drops, Sculpted Tables &amp; Member Offers</h1>
        <p>
          Get early access to limited furniture runs, seasonal styling edits, and private invites.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            required
          />
          <button type="submit">
            {submitted ? 'Joined' : 'Subscribe'}
          </button>
        </form>

        <span className="newsletter-note">
          {submitted
            ? 'You are on the list — watch your inbox for our next edit.'
            : 'Curated dispatches only. Unsubscribe anytime.'}
        </span>
      </div>
    </section>
  );
};

export default NewsLetter;
