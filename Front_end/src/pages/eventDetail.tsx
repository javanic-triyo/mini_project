import { useEffect, useState } from 'react';
import './EventDetail.css';

export default function EventDetail() {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  // Fetch from backend
  const fetchData = async () => {
    try {
      const response = await fetch('/api/event');
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching event data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const eventInfo = {
    title: "hololive Indonesia 5th Anniversary LIVE Chromatic Future",
    date: "Saturday, 15 May 2026",
    time: "Open Gate 18:00 WIB | Start 19:00 WIB",
    venue: "ICE BSD Hall 6, Tangerang (Comic Frontier 21 - Day 1)",
    status: "Book Now!", 
  };

  const tickets = [
    { id: 'cat1', name: 'Normal Fan', price: 450000, desc: 'Standard seated', soldOut: false },
    { id: 'cat2', name: 'Big Fan', price: 600000, desc: 'Better view', soldOut: false },
    { id: 'vip',   name: 'VIP Seating', price: 990000, desc: 'Premium close view', soldOut: false },
  ];

  // Check if user is logged in
  const isLoggedIn = !!localStorage.getItem('token');

  // Handle Buy Tickets button
  const handleBuyTickets = () => {
    if (!isLoggedIn) {
      window.location.href = '/login';     // Redirect to login page
    } else {
      // Scroll to tickets section
      document.getElementById('tickets-section')?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="event-detail-page">
      {/* Hero */}
      <header className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>{eventInfo.title}</h1>
            <p className="date">{eventInfo.date}</p>
            <p>{eventInfo.time}</p>
            <p className="venue">{eventInfo.venue}</p>
            <div className="status open">{eventInfo.status}</div>
            
            {/* Updated Buy Tickets Button */}
            <button 
              className="btn-buy"
              onClick={handleBuyTickets}
            >
              Buy Tickets
            </button>
          </div>
        </div>
      </header>

      {/* Quick info strip */}
      <section className="quick-info">
        <div className="container">
          <div className="info-row">
            <div><strong>Date</strong><div>{eventInfo.date}</div></div>
            <div><strong>Time</strong><div>{eventInfo.time}</div></div>
            <div><strong>Venue</strong><div>{eventInfo.venue}</div></div>
            <div><strong>Status</strong><div className="status open">{eventInfo.status}</div></div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="container main">
        <section className="description">
          <h2>Event Details</h2>
          <p>
            hololive Indonesia 5th Anniversary LIVE <strong>Chromatic Future</strong><br />
            First full all-member offline concert by hololive Indonesia!
          </p>
          <p>
            Ticket includes 1-Day pass to <strong>Comic Frontier 21 - Day 1</strong>.
          </p>
        </section>

        {/* Tickets Section */}
        <section id="tickets-section" className="tickets">
          <h2>Tickets</h2>
          <div className="ticket-grid">
            {tickets.map(t => (
              <div
                key={t.id}
                className={`ticket-card ${selectedType === t.id ? 'selected' : ''}`}
                onClick={() => setSelectedType(t.id)}
              >
                <h3>{t.name}</h3>
                <div className="price">Rp {t.price.toLocaleString('id-ID')}</div>
                <p>{t.desc}</p>
                
                //button select
                <button 
  className="btn-buy"
  onClick={() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      window.location.href = '/login';     // Go to login page
    } else {
      document.getElementById('tickets-section')?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }}
>
  Buy Tickets
</button>
              </div>
            ))}
          </div>
        </section>

        <section className="rules">
          <h2>Terms & Visitor Guidelines</h2>
          <p>• No professional cameras, drones, tripods</p>
          <p>• No outside food & drinks (except water)</p>
          <p>• Security check will be strict</p>
          <p>• Re-entry may not be allowed</p>
        </section>
      </main>

      <footer className="footer-cta">
        <p>Powered by Ticket2U Purwadhika Mini Project</p>
      </footer>
    </div>
  );
}