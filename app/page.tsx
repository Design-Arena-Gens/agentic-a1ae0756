import Link from 'next/link'

export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <Link href="/" className="logo">
            NSUT <span>Lost & Found</span>
          </Link>
          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/report-lost">Report Lost</Link></li>
            <li><Link href="/found-items">Found Items</Link></li>
          </ul>
        </div>
      </nav>

      <section className="hero">
        <div className="container">
          <h1>Lost & Found Portal - NSUT</h1>
          <p>Report lost items or claim found belongings easily.</p>
          <div className="hero-buttons">
            <Link href="/report-lost" className="btn btn-accent">
              Report Lost Item
            </Link>
            <Link href="/found-items" className="btn btn-outline">
              View Found Items
            </Link>
          </div>
          <div className="hero-illustration">🎒🔍📱</div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Use Our Portal?</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Quick Search</h3>
              <p>Search through all reported items instantly with powerful filters by category, location, and date.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📝</div>
              <h3>Easy Reporting</h3>
              <p>Submit lost or found items in seconds with our simple, user-friendly reporting form.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Verified Claims</h3>
              <p>Secure verification process ensures items reach their rightful owners safely and reliably.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Found or Lost Something?</h2>
          <p>Get started now and help reunite items with their owners!</p>
          <div className="hero-buttons">
            <Link href="/report-lost" className="btn btn-primary">
              Report Lost Item
            </Link>
            <Link href="/found-items" className="btn btn-accent">
              Browse Found Items
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 NSUT Lost & Found Portal. All rights reserved.</p>
          <p>Netaji Subhas University of Technology</p>
        </div>
      </footer>
    </>
  )
}
