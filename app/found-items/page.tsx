'use client'

import Link from 'next/link'
import { useState } from 'react'

const sampleItems = [
  {
    id: 1,
    name: 'Black Leather Wallet',
    category: 'Accessories',
    location: 'Library Ground Floor',
    date: '2024-11-05',
    description: 'Black leather wallet found near the entrance. Contains some cards.',
    emoji: '👛',
    status: 'found'
  },
  {
    id: 2,
    name: 'iPhone 13 Pro',
    category: 'Electronics',
    location: 'Canteen',
    date: '2024-11-04',
    description: 'Blue iPhone 13 Pro with cracked screen protector.',
    emoji: '📱',
    status: 'found'
  },
  {
    id: 3,
    name: 'NSUT ID Card',
    category: 'IDs',
    location: 'Block-A Corridor',
    date: '2024-11-06',
    description: 'Student ID card found on the second floor.',
    emoji: '🪪',
    status: 'found'
  },
  {
    id: 4,
    name: 'Red Backpack',
    category: 'Bags',
    location: 'Sports Complex',
    date: '2024-11-03',
    description: 'Red Nike backpack with books inside.',
    emoji: '🎒',
    status: 'found'
  },
  {
    id: 5,
    name: 'Silver Keys',
    category: 'Keys',
    location: 'Parking Lot',
    date: '2024-11-07',
    description: 'Key ring with 4 keys and a blue keychain.',
    emoji: '🔑',
    status: 'found'
  },
  {
    id: 6,
    name: 'Engineering Notebook',
    category: 'Books',
    location: 'Lecture Hall 5',
    date: '2024-11-02',
    description: 'Spiral notebook with circuit diagrams.',
    emoji: '📓',
    status: 'found'
  }
]

export default function FoundItems() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'Electronics', 'Accessories', 'Clothing', 'Books', 'IDs', 'Keys', 'Bags', 'Other']

  const filteredItems = sampleItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = activeFilter === 'All' || item.category === activeFilter
    return matchesSearch && matchesFilter
  })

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

      <section style={{ padding: '3rem 0', background: 'var(--white)' }}>
        <div className="container">
          <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>
            Found Items
          </h1>
          <p style={{ textAlign: 'center', color: 'var(--light-text)', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Browse through items found on campus. Recognize something? Click to claim it!
          </p>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search by item name, location, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-bar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="items-grid">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <div key={item.id} className="item-card">
                  <div className="item-image">
                    <span>{item.emoji}</span>
                  </div>
                  <div className="item-content">
                    <div className="item-header">
                      <h3>{item.name}</h3>
                      <span className="item-badge found">Found</span>
                    </div>
                    <div className="item-detail">
                      <span>📍</span>
                      <span>{item.location}</span>
                    </div>
                    <div className="item-detail">
                      <span>📅</span>
                      <span>{item.date}</span>
                    </div>
                    <div className="item-detail">
                      <span>🏷️</span>
                      <span>{item.category}</span>
                    </div>
                    <p className="item-description">{item.description}</p>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                      Claim This Item
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--light-text)' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
                <h3>No items found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            )}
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
