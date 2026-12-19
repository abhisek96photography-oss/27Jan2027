'use client';

import { useEffect, useState } from 'react';

const weddingDate = new Date('2027-01-27T18:00:00+05:30').getTime();

function Countdown() {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const update = () => {
      const distance = weddingDate - Date.now();
      if (distance <= 0) {
        setRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setRemaining({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = remaining
    ? [['Days', remaining.days], ['Hours', remaining.hours], ['Minutes', remaining.minutes], ['Seconds', remaining.seconds]]
    : [['Days', '--'], ['Hours', '--'], ['Minutes', '--'], ['Seconds', '--']];

  return <div className="countdown">{units.map(([label, value]) => (
    <div className="count-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
  ))}</div>;
}

const events = [
  { day: '24', month: 'JANUARY 2027', title: 'Mehendi & Sangeet', time: 'An evening of colour, music & celebration', note: 'Let the festivities begin', icon: '✦', tone: 'mehendi' },
  { day: '26', month: 'JANUARY 2027', title: 'Haldi', time: 'A morning wrapped in sunshine & blessings', note: 'A little turmeric, a lot of love', icon: '❋', tone: 'haldi' },
  { day: '27', month: 'JANUARY 2027', title: 'The Wedding', time: 'The beginning of forever', note: 'Your presence will make our day complete', icon: '❧', tone: 'wedding' },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [attendance, setAttendance] = useState('Joyfully accepting');
  const [submitted, setSubmitted] = useState(false);

  function sendRsvp(e) {
    e.preventDefault();
    // Demo behaviour only: connect an RSVP email or database before launch.
    setSubmitted(true);
  }

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">THE HOUSE <i>of</i> TALES</a>
        <a className="nav-link" href="#celebrations">The Celebrations <span>↗</span></a>
      </nav>

      <section className={`hero ${opened ? 'hero-opened' : ''}`} id="home">
        <div className="hero-glow" />
        <div className="corner corner-tl">✦</div><div className="corner corner-tr">✦</div>
        <div className="corner corner-bl">✦</div><div className="corner corner-br">✦</div>
        <div className="hero-inner">
          <p className="eyebrow gold">A CELEBRATION OF LOVE & TOGETHERNESS</p>
          <div className="ornament"><span />❦<span /></div>
          <p className="invitation-line">Together with our families</p>
          <h1><span>Subham</span><em>&</em><span>Pooja</span></h1>
          <p className="hero-date">27 <b>·</b> JANUARY <b>·</b> 2027</p>
          <div className="ornament lower"><span />✧<span /></div>
          <p className="hero-copy">Two hearts. Two families. One beautiful beginning.</p>
          <button className="open-button" onClick={() => { setOpened(true); document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <span>{opened ? 'Invitation Opened' : 'Open the Invitation'}</span><b>↓</b>
          </button>
        </div>
        <div className="hero-bottom">KOLKATA · INDIA</div>
      </section>

      <section className="welcome section" id="welcome">
        <div className="section-kicker">WITH THE BLESSINGS OF OUR PARENTS</div>
        <div className="welcome-grid">
          <div className="person">
            <span className="person-label">THE GROOM</span>
            <h2>Subham<br/>Gupta</h2>
            <div className="small-flourish">❦</div>
            <p>Son of<br/><strong>Pramod Gupta</strong><br/>&amp; <strong>Sangita Gupta</strong></p>
          </div>
          <div className="ampersand">and</div>
          <div className="person">
            <span className="person-label">THE BRIDE</span>
            <h2>Pooja<br/>Shaw</h2>
            <div className="small-flourish">❦</div>
            <p>Daughter of<br/><strong>Rakesh Shaw</strong><br/>&amp; <strong>Sangeeta Shaw</strong></p>
          </div>
        </div>
        <p className="welcome-note">With hearts full of joy, we invite you to join us as we celebrate the union of two souls and the coming together of two families.</p>
      </section>

      <section className="celebrations section" id="celebrations">
        <div className="section-kicker light-kicker">SAVE THE DATES</div>
        <h2 className="section-title light-title">The Celebrations</h2>
        <p className="section-subtitle">Three beautiful moments. A lifetime of memories.</p>
        <div className="event-grid">
          {events.map((event) => (
            <article className={`event-card ${event.tone}`} key={event.title}>
              <div className="event-symbol">{event.icon}</div>
              <div className="event-date"><strong>{event.day}</strong><span>{event.month}</span></div>
              <div className="event-rule" />
              <h3>{event.title}</h3>
              <p>{event.time}</p>
              <small>{event.note}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="count-section section">
        <div className="section-kicker">THE COUNTDOWN BEGINS</div>
        <h2 className="section-title">Until Forever</h2>
        <p className="section-subtitle">Counting every moment until we say “I do”.</p>
        <Countdown />
        <div className="count-date">27 JANUARY 2027 <span>·</span> KOLKATA</div>
      </section>

      <section className="venue section">
        <div className="venue-art"><div className="arch"><div className="arch-inner"><span>❦</span><b>THE<br/>WEDDING</b><i>27 · 01 · 2027</i></div></div></div>
        <div className="venue-info">
          <div className="section-kicker">JOIN US FOR THE WEDDING</div>
          <h2 className="section-title">A Place for<br/><i>Our Forever</i></h2>
          <div className="venue-rule">✧</div>
          <h3>Bandana AC Banquet Hall</h3>
          <p>Kolkata, West Bengal, India</p>
          <a className="map-button" href="https://share.google/NQc64ZOMIafEtwETB" target="_blank" rel="noreferrer">View Venue on Google Maps <span>↗</span></a>
          <small className="venue-note">Wedding ceremony · 27 January 2027</small>
        </div>
      </section>

      <section className="rsvp section" id="rsvp">
        <div className="section-kicker light-kicker">KINDLY RESPOND</div>
        <h2 className="section-title light-title">Will You Join Us?</h2>
        <p className="section-subtitle">Your presence is the most precious gift.</p>
        <form className="rsvp-form" onSubmit={sendRsvp}>
          <label>Your Name<input required value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Enter your full name" /></label>
          <div className="form-row">
            <label>Number of Guests<select value={guestCount} onChange={e => setGuestCount(e.target.value)}><option value="1">1 Guest</option><option value="2">2 Guests</option><option value="3">3 Guests</option><option value="4">4 Guests</option><option value="5+">5 or more</option></select></label>
            <label>Your Response<select value={attendance} onChange={e => setAttendance(e.target.value)}><option>Joyfully accepting</option><option>Regretfully declining</option></select></label>
          </div>
          <button className="rsvp-button" type="submit">Send RSVP <span>↗</span></button>
          {submitted && <p className="form-note">Thank you, {guestName}! Your RSVP has been captured in this preview only.</p>}
          <p className="form-note">Preview form only — connect an email recipient or RSVP database before publishing to collect real responses.</p>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-flourish">❦</div>
        <p className="footer-thanks">With love & gratitude</p>
        <h2>We can’t wait to celebrate<br/><i>with you.</i></h2>
        <p className="footer-names">SUBHAM <span>&</span> POOJA</p>
        <div className="footer-line" />
        <p className="footer-brand">CRAFTED WITH LOVE BY <strong>THE HOUSE OF TALES</strong></p>
      </footer>
    </main>
  );
}
