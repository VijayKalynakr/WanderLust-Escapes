import React, { useState } from 'react';
import './App.css';

const TOUR_PACKAGES = [
  {
    id: 1,
    title: 'Goa Beach & Sunset Retreat',
    location: 'Goa, India',
    category: 'Beach',
    duration: '4 Days / 3 Nights',
    price: 12500,
    desc: 'Relax by golden beaches, enjoy water sports, and explore vibrant Portuguese heritage.',
    img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Manali Snow & Solang Adventure',
    location: 'Himachal Pradesh',
    category: 'Mountains',
    duration: '5 Days / 4 Nights',
    price: 15800,
    desc: 'Snow-capped peaks, paragliding in Solang Valley, and cozy riverside café stays.',
    img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Royal Jaipur & Udaipur Heritage',
    location: 'Rajasthan',
    category: 'Heritage',
    duration: '5 Days / 4 Nights',
    price: 18200,
    desc: 'Explore majestic forts, Lake Pichola boat rides, and authentic Rajasthani hospitality.',
    img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: 'Rishikesh River Rafting & Camp',
    location: 'Uttarakhand',
    category: 'Adventure',
    duration: '3 Days / 2 Nights',
    price: 8900,
    desc: 'Thrilling Ganga white-water rafting, bonfire nights, and serene Ganga Aarti.',
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: 'Kerala Backwaters & Munnar Hills',
    location: 'Kerala',
    category: 'Beach',
    duration: '6 Days / 5 Nights',
    price: 21500,
    desc: 'Private Alleppey houseboat cruise paired with lush green Munnar tea plantations.',
    img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    title: 'Leh-Ladakh Pangong Expedition',
    location: 'Ladakh',
    category: 'Adventure',
    duration: '7 Days / 6 Nights',
    price: 26900,
    desc: 'High-altitude mountain passes, crystal-blue Pangong Lake, and ancient monasteries.',
    img: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80'
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [bookingPkg, setBookingPkg] = useState(null);
  const [traveler, setTraveler] = useState({ name: '', email: '', date: '', guests: 2 });

  const categories = ['All', 'Beach', 'Mountains', 'Heritage', 'Adventure'];

  const filteredPackages = TOUR_PACKAGES.filter(pkg => {
    const matchesCat = selectedCategory === 'All' || pkg.category === selectedCategory;
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pkg.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    alert(`🎉 Trip to ${bookingPkg.title} booked for ${traveler.name} (${traveler.guests} Guests)!`);
    setBookingPkg(null);
    setTraveler({ name: '', email: '', date: '', guests: 2 });
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">WanderLust <span>Escapes</span></div>
        <div className="nav-right">
          <button className="wishlist-btn">
            ❤️ Saved Trips ({wishlist.length})
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Discover Your Next Dream Destination</h1>
        <p>Curated holiday packages, scenic getaways, and unforgettable travel experiences across India.</p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search destination (e.g. Goa, Manali, Ladakh, Jaipur)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* Packages Section */}
      <main className="container">
        <div className="filter-section">
          <h2>Popular Holiday Packages</h2>
          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="packages-grid">
          {filteredPackages.map(pkg => (
            <div key={pkg.id} className="package-card">
              <img src={pkg.img} alt={pkg.title} className="package-img" />
              <button className="fav-icon" onClick={() => toggleWishlist(pkg.id)}>
                {wishlist.includes(pkg.id) ? '❤️' : '🤍'}
              </button>
              <div className="package-body">
                <div className="pkg-meta">
                  <span>📍 {pkg.location}</span>
                  <span>🕒 {pkg.duration}</span>
                </div>
                <h3 className="pkg-title">{pkg.title}</h3>
                <p className="pkg-desc">{pkg.desc}</p>
                <div className="pkg-footer">
                  <div className="pkg-price">
                    ₹{pkg.price.toLocaleString()} <span>/ person</span>
                  </div>
                  <button className="book-btn" onClick={() => setBookingPkg(pkg)}>
                    Book Trip
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Booking Modal */}
      {bookingPkg && (
        <div className="modal-overlay" onClick={() => setBookingPkg(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Book: {bookingPkg.title}</h3>
              <button onClick={() => setBookingPkg(null)} style={{ border: 'none', background: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✖</button>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '4px' }}>
              {bookingPkg.duration} • ₹{bookingPkg.price.toLocaleString()} per person
            </p>
            <form className="booking-form" onSubmit={handleConfirmBooking}>
              <input
                type="text"
                placeholder="Lead Traveler Name"
                required
                value={traveler.name}
                onChange={(e) => setTraveler({ ...traveler, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={traveler.email}
                onChange={(e) => setTraveler({ ...traveler, email: e.target.value })}
              />
              <input
                type="date"
                required
                value={traveler.date}
                onChange={(e) => setTraveler({ ...traveler, date: e.target.value })}
              />
              <input
                type="number"
                min="1"
                max="15"
                placeholder="Number of Travelers"
                required
                value={traveler.guests}
                onChange={(e) => setTraveler({ ...traveler, guests: e.target.value })}
              />
              <button type="submit" className="book-btn" style={{ padding: '12px', marginTop: '6px' }}>
                Confirm Booking (₹{(bookingPkg.price * traveler.guests).toLocaleString()})
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 WanderLust Escapes • OJT Web Development Portfolio Project</p>
      </footer>
    </div>
  );
}

export default App;